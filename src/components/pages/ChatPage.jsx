import { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase";
import { 
    collection, 
    addDoc, 
    query, 
    where, 
    onSnapshot, 
    serverTimestamp 
} from "firebase/firestore";
import { getInitial, cleanInput } from "../../utils/stringUtils";

const ChatPage = () => {
    const { currentUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [activeChatUser, setActiveChatUser] = useState(null);
    const [loadingUsers, setLoadingUsers] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    const [showSidebarMobile, setShowSidebarMobile] = useState(true);
    
    const messagesEndRef = useRef(null);

    // ── Generate Avatar Colors Deterministically ─────────────────
    const getAvatarColor = (uid) => {
        const colors = [
            "bg-rose-500", "bg-sky-500", "bg-emerald-500", "bg-amber-500", 
            "bg-violet-500", "bg-fuchsia-500", "bg-indigo-500", "bg-teal-500"
        ];
        if (!uid) return colors[0];
        let sum = 0;
        for (let i = 0; i < uid.length; i++) {
            sum += uid.charCodeAt(i);
        }
        return colors[sum % colors.length];
    };

    // ── Format online / active status dynamically ────────────────
    const formatLastSeen = (timestamp) => {
        if (!timestamp) return "Offline";
        let date;
        if (typeof timestamp.toDate === 'function') {
            date = timestamp.toDate();
        } else {
            date = new Date(timestamp);
        }
        const diffMs = new Date() - date;
        const diffMins = Math.floor(diffMs / 60000);
        if (diffMins < 3) return "🟢 Online";
        if (diffMins < 60) return `Active ${diffMins}m ago`;
        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `Active ${diffHours}h ago`;
        return `Active ${date.toLocaleDateString()}`;
    };

    // ── Load Registered Users from Firestore ────────────────────
    useEffect(() => {
        if (!currentUser) return;

        const usersRef = collection(db, "users");
        const unsubscribe = onSnapshot(usersRef, (snapshot) => {
            const list = snapshot.docs
                .map(doc => doc.data())
                .filter(u => u.uid !== currentUser.uid); // exclude active user
            setUsers(list);
            setLoadingUsers(false);
        }, (error) => {
            console.error("Error loading users:", error);
            setLoadingUsers(false);
        });

        return () => unsubscribe();
    }, [currentUser]);

    // ── Load Message History dynamically on active user change ──
    useEffect(() => {
        if (!currentUser || !activeChatUser) {
            setMessages([]);
            return;
        }

        setLoadingMessages(true);
        const chatId = [currentUser.uid, activeChatUser.uid].sort().join("_");
        const messagesRef = collection(db, "messages");
        
        // Single field query (avoids composite index requirement!)
        const q = query(messagesRef, where("chatId", "==", chatId));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const list = snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    ...data,
                    // Use local date as fallback while writing is pending
                    timestamp: data.timestamp ? data.timestamp.toDate() : new Date()
                };
            });
            
            // Sort client-side chronologically
            list.sort((a, b) => a.timestamp - b.timestamp);
            
            setMessages(list);
            setLoadingMessages(false);
        }, (error) => {
            console.error("Error loading messages:", error);
            setLoadingMessages(false);
        });

        return () => unsubscribe();
    }, [currentUser, activeChatUser]);

    // ── Auto-scroll to the bottom of the chat list ──────────────
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    // ── Select Chat Partner ─────────────────────────────────────
    const selectUser = (user) => {
        setActiveChatUser(user);
        setShowSidebarMobile(false);
    };

    // ── Send Message ────────────────────────────────────────────
    const handleSendMessage = async (e) => {
        e.preventDefault();
        const text = cleanInput(newMessage);
        if (!text || !currentUser || !activeChatUser) return;

        const messageData = {
            senderId: currentUser.uid,
            receiverId: activeChatUser.uid,
            text: text,
            chatId: [currentUser.uid, activeChatUser.uid].sort().join("_"),
            timestamp: serverTimestamp()
        };

        setNewMessage(""); // clear instantly for premium snappiness

        try {
            await addDoc(collection(db, "messages"), messageData);
        } catch (error) {
            console.error("Error sending message:", error);
        }
    };

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-[calc(100vh-64px)] py-6 px-4 md:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto h-[80vh] min-h-[550px] bg-white/70 dark:bg-gray-900/60 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 shadow-2xl rounded-3xl overflow-hidden flex transition-all duration-300">
                
                {/* ── SIDEBAR: USERS LIST ── */}
                <div className={`w-full md:w-1/3 border-r border-gray-200/50 dark:border-gray-800/50 flex flex-col h-full bg-white/40 dark:bg-gray-900/40 backdrop-blur-md transition-all duration-300 ${!showSidebarMobile && 'hidden md:flex'}`}>
                    <div className="p-5 border-b border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50">
                        <h2 className="text-xl font-bold text-gray-800 dark:text-white tracking-tight flex items-center gap-2">
                            <span>💬</span> NGO Messenger
                        </h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Connect with registered activists and partners</p>
                    </div>

                    <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar">
                        {loadingUsers ? (
                            <div className="text-center py-10 space-y-3">
                                <div className="w-8 h-8 border-3 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Syncing active users...</p>
                            </div>
                        ) : users.length === 0 ? (
                            <p className="text-center text-sm text-gray-400 py-10">No other users registered yet.</p>
                        ) : (
                            users.map((u) => {
                                const isSelected = activeChatUser?.uid === u.uid;
                                return (
                                    <div
                                        key={u.uid}
                                        onClick={() => selectUser(u)}
                                        className={`flex items-center gap-3 p-3.5 rounded-2xl cursor-pointer transition-all duration-200 border ${
                                            isSelected 
                                                ? "bg-green-600 text-white border-green-500 shadow-md shadow-green-500/10 hover:bg-green-600 scale-[1.01]" 
                                                : "bg-white/40 dark:bg-gray-800/25 border-transparent hover:bg-gray-100 dark:hover:bg-gray-850/50 hover:border-gray-200/50 dark:hover:border-gray-800/30"
                                        }`}
                                    >
                                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-white shadow-inner relative flex-shrink-0 ${getAvatarColor(u.uid)}`}>
                                            {getInitial(u.displayName || u.email)}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-baseline mb-0.5">
                                                <h3 className={`font-bold text-sm truncate ${isSelected ? "text-white" : "text-gray-800 dark:text-white"}`}>
                                                    {u.displayName || "NGO Member"}
                                                </h3>
                                            </div>
                                            <p className={`text-xs truncate ${isSelected ? "text-green-100" : "text-gray-400 dark:text-gray-500"}`}>
                                                {u.email}
                                            </p>
                                            <p className={`text-[10px] mt-1 font-semibold flex items-center gap-1 ${isSelected ? "text-green-200" : "text-green-600 dark:text-green-400"}`}>
                                                {formatLastSeen(u.lastSeen)}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>

                {/* ── CHAT PANEL ── */}
                <div className={`flex-1 flex flex-col h-full bg-white/20 dark:bg-gray-900/10 ${showSidebarMobile && 'hidden md:flex'}`}>
                    {activeChatUser ? (
                        <>
                            {/* Chat Pane Header */}
                            <div className="p-4 md:p-5 border-b border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => setShowSidebarMobile(true)} 
                                        className="md:hidden p-2 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-250 dark:hover:bg-gray-700 transition-colors mr-1"
                                    >
                                        ⬅️
                                    </button>
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-inner ${getAvatarColor(activeChatUser.uid)}`}>
                                        {getInitial(activeChatUser.displayName || activeChatUser.email)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 dark:text-white text-sm md:text-base">
                                            {activeChatUser.displayName || "Activist"}
                                        </h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {activeChatUser.email}
                                        </p>
                                    </div>
                                </div>
                                <span className="text-[10px] bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 px-2.5 py-1 rounded-full font-bold tracking-wider">
                                    🔒 SECURE CHAT
                                </span>
                            </div>

                            {/* Chat Pane Message History */}
                            <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-4 bg-gray-50/30 dark:bg-gray-950/20 custom-scrollbar">
                                {loadingMessages ? (
                                    <div className="h-full flex items-center justify-center">
                                        <div className="w-7 h-7 border-3 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                ) : messages.length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2">
                                        <span className="text-3xl">👋</span>
                                        <h4 className="font-bold text-gray-700 dark:text-gray-300 text-sm">Say hello to {activeChatUser.displayName}!</h4>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs">Start a collaborative, secure message exchange. All active campaigns can be verified.</p>
                                    </div>
                                ) : (
                                    messages.map((m) => {
                                        const isMe = m.senderId === currentUser.uid;
                                        return (
                                            <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-200`}>
                                                <div className={`max-w-[75%] p-3.5 rounded-2xl shadow-sm text-sm ${
                                                    isMe 
                                                        ? "bg-green-600 text-white rounded-tr-none rounded-l-2xl shadow-green-500/5" 
                                                        : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-150 dark:border-gray-700/50 rounded-tl-none rounded-r-2xl"
                                                }`}>
                                                    <p className="leading-relaxed whitespace-pre-wrap select-text">{m.text}</p>
                                                    <span className={`block text-[9px] mt-1.5 text-right font-medium font-mono ${
                                                        isMe ? "text-green-200" : "text-gray-400 dark:text-gray-500"
                                                    }`}>
                                                        {m.timestamp ? new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ""}
                                                    </span>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Chat Pane Input Box */}
                            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 backdrop-blur-md flex gap-2">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder={`Send message to ${activeChatUser.displayName || 'activist'}...`}
                                    className="flex-1 bg-white dark:bg-gray-800 text-gray-850 dark:text-white border border-gray-300 dark:border-gray-700 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-green-400 focus:outline-none transition-all placeholder-gray-400 dark:placeholder-gray-500"
                                    required
                                />
                                <button 
                                    type="submit" 
                                    className="bg-green-600 hover:bg-green-700 active:scale-95 transition-all text-white px-5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-green-500/10"
                                >
                                    <span>Send</span>
                                    <span>🚀</span>
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gray-50/10 dark:bg-gray-950/10">
                            <div className="w-16 h-16 bg-green-100 dark:bg-green-950/30 rounded-2xl flex items-center justify-center text-3xl text-green-600 dark:text-green-400 shadow-inner mb-4 animate-bounce">
                                💬
                            </div>
                            <h3 className="text-xl font-bold text-gray-850 dark:text-white tracking-tight">Real-Time NGO Messenger</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-sm">
                                Select a registered partner or activist from the sidebar deck to establish a secure, real-time message interface.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
