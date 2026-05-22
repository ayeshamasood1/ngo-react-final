import { useState, useEffect } from 'react';
import { initialCampaigns } from '../../data/campaignData';
import { 
    formatId, 
    truncateText, 
    generateStars, 
    formatCurrency, 
    cleanInput 
} from '../../utils/stringUtils';
import { 
    sortCampaigns, 
    getTotalCollected, 
    areAllFunded, 
    isAnyFunded 
} from '../../utils/filterUtils';
import { 
    collection, 
    doc, 
    setDoc, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    onSnapshot 
} from "firebase/firestore";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";

// ── Campaign Card Component ─────────────────────────────────────────────
const CampaignCard = ({ c, currentUser, userRole, onEdit, onDelete, onClone }) => {
    const progress = Math.min(Math.round((c.collected / c.goal) * 100), 100);
    const keys = Object.keys(c).filter(k => k !== 'id'); // ignore Firestore id for keys count
    
    // Check if the user is authorized to perform CRUD
    const isAuthorized = userRole === 'admin' || c.createdBy === currentUser?.uid;

    return (
        <div className="bg-gray-50 dark:bg-gray-700/50 p-5 rounded-xl border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full backdrop-blur-sm">
            <div>
                <div className="flex justify-between items-start mb-2">
                    <span className="bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300 text-xs px-2.5 py-1 rounded-full font-semibold tracking-wide">{c.category}</span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-mono font-bold">#{formatId(c.id)}</span>
                </div>
                <h3 className="font-bold text-gray-800 dark:text-white text-lg leading-tight mt-1">{c.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                    <span>📍</span> {c.location}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-3">{truncateText(c.description, 70)}</p>
                
                <div className="text-yellow-500 text-sm mt-3 flex items-center gap-1.5">
                    <span>{generateStars(c.rating)}</span>
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-bold">({c.rating})</span>
                </div>
                
                <div className="mt-4">
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${progress >= 100 ? "bg-green-500" : "bg-blue-500"}`}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-xs mt-1.5 text-gray-500 dark:text-gray-400 font-medium">
                        <span>Rs {formatCurrency(c.collected)}</span>
                        <span>Rs {formatCurrency(c.goal)}</span>
                    </div>
                </div>

                <div className="mt-4 text-[11px] text-gray-400 dark:text-gray-500 flex justify-between items-center bg-gray-100 dark:bg-gray-800 p-2 rounded-lg">
                    <span className="truncate max-w-[120px]">👤 {c.ownerName || "Unknown"}</span>
                    <span>📅 {c.dateAdded}</span>
                </div>
            </div>

            <div>
                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-3 font-mono">
                    Props: {keys.length} | Has Rating: {String(c.hasOwnProperty("rating"))}
                </p>
                <div className="mt-3">
                    {isAuthorized ? (
                        <div className="flex gap-2">
                            <button onClick={() => onEdit(c)} className="flex-1 bg-green-600 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-green-700 active:scale-95 transition-all flex items-center justify-center gap-1">
                                ✏️ Edit
                            </button>
                            <button onClick={() => onDelete(c.id)} className="flex-1 bg-red-500 text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-red-600 active:scale-95 transition-all flex items-center justify-center gap-1">
                                🗑️ Delete
                            </button>
                            <button onClick={() => onClone(c.id)} className="bg-blue-500 text-white px-3.5 py-2 rounded-lg text-xs font-semibold hover:bg-blue-600 active:scale-95 transition-all flex items-center justify-center" title="Clone Campaign">
                                📋
                            </button>
                        </div>
                    ) : (
                        <div className="w-full text-center bg-gray-200/50 dark:bg-gray-800/40 text-gray-500 dark:text-gray-400 py-2.5 rounded-lg text-xs font-semibold tracking-wide border border-gray-300/30 dark:border-gray-700/30 flex items-center justify-center gap-1.5">
                            🔒 View Only
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// ── Edit Modal Component ────────────────────────────────────────────────
const EditModal = ({ campaign, onClose, onSave }) => {
    const [form, setForm] = useState({ ...campaign });
    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ 
            ...form, 
            title: cleanInput(form.title),
            location: cleanInput(form.location),
            category: cleanInput(form.category),
            goal: Number(form.goal), 
            collected: Number(form.collected), 
            rating: Number(form.rating) 
        });
    };

    const inputClass = "w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white p-2.5 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none transition-all";

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">✏️ Edit Campaign</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-3xl leading-none">&times;</button>
                </div>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">CAMPAIGN TITLE</label>
                        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className={inputClass} required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">LOCATION</label>
                            <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">CATEGORY</label>
                            <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className={inputClass} required />
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">GOAL (RS)</label>
                            <input name="goal" type="number" value={form.goal} onChange={handleChange} placeholder="Goal" className={inputClass} required />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">COLLECTED (RS)</label>
                            <input name="collected" type="number" value={form.collected} onChange={handleChange} placeholder="Collected" className={inputClass} />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">RATING (0-5)</label>
                            <input name="rating" type="number" step="0.1" min="0" max="5" value={form.rating} onChange={handleChange} placeholder="Rating" className={inputClass} />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">DESCRIPTION</label>
                        <textarea name="description" rows="3" value={form.description} onChange={handleChange} placeholder="Description" className={inputClass} />
                    </div>
                    <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                        <button type="submit" className="flex-1 bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 active:scale-95 transition-all font-semibold">Save Changes</button>
                        <button type="button" onClick={onClose} className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 active:scale-95 transition-all font-semibold">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// ── Main Manage Page ──────────────────────────────────────────
const ManagePage = () => {
    const { currentUser, userRole } = useAuth();
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addForm, setAddForm] = useState({ title: "", location: "", category: "", goal: "", collected: "0", rating: "", description: "" });
    const [editTarget, setEditTarget] = useState(null);
    const [adminOutput, setAdminOutput] = useState("System output will appear here.");

    // ── Firestore Sync & Auto-Seeding ───────────────────────────
    useEffect(() => {
        let active = true;
        const campaignsRef = collection(db, "campaigns");
        
        const unsubscribe = onSnapshot(campaignsRef, async (snapshot) => {
            if (!active) return;
            
            if (snapshot.empty) {
                console.log("No campaigns found. Seeding initialCampaigns to Firestore...");
                setLoading(true);
                try {
                    // Seed deterministic IDs to avoid race-condition duplicates
                    for (const c of initialCampaigns) {
                        await setDoc(doc(db, "campaigns", String(c.id)), {
                            title: c.title,
                            location: c.location,
                            category: c.category,
                            goal: Number(c.goal),
                            collected: Number(c.collected),
                            rating: Number(c.rating),
                            description: c.description,
                            dateAdded: c.dateAdded,
                            createdBy: "system",
                            ownerName: "System"
                        });
                    }
                } catch (error) {
                    console.error("Error seeding initial campaigns:", error);
                }
            } else {
                const list = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setCampaigns(list);
                setLoading(false);
            }
        });

        return () => {
            active = false;
            unsubscribe();
        };
    }, []);

    const inputClass = "border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white p-2.5 rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none transition-all";

    // ── CRUD Event Handlers ─────────────────────────────────────
    const handleAdd = async (e) => {
        e.preventDefault();
        if (!currentUser) {
            alert("Must be logged in to create campaigns.");
            return;
        }

        const newCampaign = {
            title: cleanInput(addForm.title),
            location: cleanInput(addForm.location),
            category: cleanInput(addForm.category),
            goal: Number(addForm.goal),
            collected: Number(addForm.collected) || 0,
            rating: Number(addForm.rating) || 0,
            description: cleanInput(addForm.description || "No description."),
            dateAdded: new Date().toISOString().split('T')[0],
            createdBy: currentUser.uid,
            ownerName: currentUser.displayName || currentUser.email || "Registered User"
        };

        try {
            await addDoc(collection(db, "campaigns"), newCampaign);
            setAddForm({ title: "", location: "", category: "", goal: "", collected: "0", rating: "", description: "" });
            setAdminOutput(`➕ Successfully created campaign: "${newCampaign.title}"`);
        } catch (error) {
            console.error("Error creating campaign:", error);
            alert("Failed to add campaign: " + error.message);
        }
    };

    const handleSaveEdit = async (updated) => {
        if (!currentUser) return;
        
        // Authorization re-verification
        const isAuthorized = userRole === 'admin' || updated.createdBy === currentUser.uid;
        if (!isAuthorized) {
            alert("Unauthorized: You do not own this campaign.");
            return;
        }

        try {
            const docRef = doc(db, "campaigns", updated.id);
            const { id, ...dataToSave } = updated; // strip UI id parameter before writing
            await updateDoc(docRef, dataToSave);
            setEditTarget(null);
            setAdminOutput(`✏️ Successfully updated campaign: "${updated.title}"`);
        } catch (error) {
            console.error("Error updating campaign:", error);
            alert("Failed to edit campaign: " + error.message);
        }
    };

    const handleDelete = async (id) => {
        if (!currentUser) return;
        const target = campaigns.find(c => c.id === id);
        if (!target) return;

        // Authorization check
        const isAuthorized = userRole === 'admin' || target.createdBy === currentUser.uid;
        if (!isAuthorized) {
            alert("Unauthorized: You do not own this campaign.");
            return;
        }

        if (!window.confirm(`Are you sure you want to delete "${target.title}"?`)) return;

        try {
            await deleteDoc(doc(db, "campaigns", id));
            setAdminOutput(`🗑️ Successfully deleted campaign: "${target.title}"`);
        } catch (error) {
            console.error("Error deleting campaign:", error);
            alert("Failed to delete campaign: " + error.message);
        }
    };

    const handleDeleteAll = async () => {
        if (!currentUser) return;

        // Standard user: can only delete their own. Admin: can delete everything.
        const deletable = campaigns.filter(c => userRole === 'admin' || c.createdBy === currentUser.uid);
        
        if (deletable.length === 0) {
            alert("No campaigns found that you are authorized to delete.");
            return;
        }

        const msg = userRole === 'admin' 
            ? "⚠️ Admin Warning: Delete ALL campaigns from Firestore?" 
            : `Are you sure you want to delete all ${deletable.length} of your campaigns?`;

        if (!window.confirm(msg)) return;

        try {
            for (const c of deletable) {
                await deleteDoc(doc(db, "campaigns", c.id));
            }
            setAdminOutput(`🗑️ Deleted ${deletable.length} campaigns.`);
        } catch (error) {
            console.error("Error deleting all campaigns:", error);
            alert("Failed to delete campaigns: " + error.message);
        }
    };

    const handleClone = async (id) => {
        if (!currentUser) return;
        const target = campaigns.find(c => c.id === id);
        if (!target) return;

        const isAuthorized = userRole === 'admin' || target.createdBy === currentUser.uid;
        if (!isAuthorized) {
            alert("Unauthorized: You do not own this campaign.");
            return;
        }

        const clone = {
            title: target.title + " (Copy)",
            location: target.location,
            category: target.category,
            goal: target.goal,
            collected: target.collected,
            rating: target.rating,
            description: target.description,
            dateAdded: new Date().toISOString().split('T')[0],
            createdBy: currentUser.uid, // new clone owner is the cloner!
            ownerName: currentUser.displayName || currentUser.email || "Registered User"
        };

        try {
            await addDoc(collection(db, "campaigns"), clone);
            setAdminOutput(`📋 Cloned campaign successfully: "${clone.title}"`);
        } catch (error) {
            console.error("Error cloning campaign:", error);
            alert("Failed to clone campaign: " + error.message);
        }
    };

    // ── Diagnostic / Helper Operations ────────────────────────
    const showSortByGoal = () => {
        setCampaigns(sortCampaigns(campaigns, 'goal', 'asc'));
        setAdminOutput("📊 campaigns sorted by Goal in ascending order (local view updated).");
    };

    const showTotalFunds = () => {
        const total = getTotalCollected(campaigns);
        setAdminOutput(
            <p className="font-bold text-green-700 dark:text-green-400">💰 Dynamic Total Funds: Rs {formatCurrency(total)}</p>
        );
    };

    const showStatus = () => {
        const allFunded = areAllFunded(campaigns);
        const anyFunded = isAnyFunded(campaigns);
        setAdminOutput(
            <p className="font-medium">
                All Funded: {allFunded ? "✅" : "❌"} | At Least One Funded: {anyFunded ? "✅" : "❌"}
            </p>
        );
    };

    const showObjectDemo = () => {
        if (!campaigns.length) { setAdminOutput(<p className="text-red-500">No campaigns available.</p>); return; }
        const c = campaigns[0];
        const frozen = Object.freeze({ ...c });
        setAdminOutput(
            <div className="space-y-1.5 text-xs font-mono leading-relaxed">
                <p className="font-bold text-gray-800 dark:text-white mb-1">Object Methods Demonstration (First Document):</p>
                <p><strong>Object.keys():</strong> {Object.keys(c).filter(k => k !== 'id').join(", ")}</p>
                <p><strong>Object.values():</strong> {Object.values(c).map(v => typeof v === "string" ? truncateText(v, 20) : String(v)).join(", ")}</p>
                <p><strong>Object.entries():</strong> {Object.entries(c).length} properties</p>
                <p><strong>Object.freeze():</strong> Created a frozen copy successfully ✅ {Object.isFrozen(frozen) ? "Frozen" : "Not Frozen"}</p>
                <p><strong>hasOwnProperty('rating'):</strong> {String(c.hasOwnProperty("rating"))}</p>
            </div>
        );
    };

    return (
        <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
            {/* PAGE HEADER */}
            <section className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-gray-800 dark:to-gray-900 py-14 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/[0.05] pointer-events-none"></div>
                <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Campaign Workspace</h1>
                <p className="mt-3 text-green-100 dark:text-gray-400 text-lg max-w-2xl mx-auto px-4">
                    Secure campaign operations matching your role privileges ({userRole === 'admin' ? "👑 Admin" : "👤 Standard User"})
                </p>
            </section>

            <section className="max-w-screen-xl mx-auto px-6 py-10 space-y-8 animate-in fade-in-50 duration-500">
                {/* ADD FORM */}
                <div className="bg-white dark:bg-gray-800 p-6 shadow-xl rounded-2xl border border-gray-100 dark:border-gray-700/80">
                    <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
                        <span>➕</span> Create a Campaign
                    </h2>
                    <form onSubmit={handleAdd}>
                        <div className="grid md:grid-cols-3 gap-4">
                            {[
                                { name: "title",     placeholder: "Campaign Title",          type: "text" },
                                { name: "location",  placeholder: "Location (e.g. Lahore)",  type: "text" },
                                { name: "category",  placeholder: "Category (e.g. Health)",  type: "text" },
                                { name: "goal",      placeholder: "Goal Amount (Rs)",        type: "number" },
                                { name: "collected", placeholder: "Collected Amount (Rs)",   type: "number" },
                                { name: "rating",    placeholder: "Rating (0–5)",            type: "number", step: "0.1", min: "0", max: "5" },
                            ].map(({ name, placeholder, type, ...rest }) => (
                                <div key={name} className="flex flex-col">
                                    <input
                                        name={name}
                                        type={type}
                                        placeholder={placeholder}
                                        value={addForm[name]}
                                        onChange={(e) => setAddForm({ ...addForm, [name]: e.target.value })}
                                        className={inputClass}
                                        required={["title", "location", "category", "goal"].includes(name)}
                                        {...rest}
                                    />
                                </div>
                            ))}
                        </div>
                        <textarea
                            name="description"
                            placeholder="Enter detailed campaign goals, impact targets, and context..."
                            rows="2"
                            value={addForm.description}
                            onChange={(e) => setAddForm({ ...addForm, description: e.target.value })}
                            className={`${inputClass} w-full mt-4`}
                            required
                        />
                        <button type="submit" className="bg-green-600 text-white px-6 py-3 rounded-lg mt-4 hover:bg-green-700 active:scale-95 transition-all font-semibold flex items-center gap-2">
                            <span>🚀</span> Launch Campaign
                        </button>
                    </form>
                </div>

                {/* CAMPAIGN GRID */}
                <div className="bg-white dark:bg-gray-800 p-6 shadow-xl rounded-2xl border border-gray-100 dark:border-gray-700/80">
                    <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
                        <span>📋</span> active campaign catalog
                    </h2>
                    {loading ? (
                        <div className="text-center py-16 space-y-4">
                            <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                            <p className="text-gray-500 dark:text-gray-400 animate-pulse font-medium">Syncing Firestore Data...</p>
                        </div>
                    ) : campaigns.length === 0 ? (
                        <p className="text-center text-gray-500 dark:text-gray-400 py-14 text-lg">No campaigns registered. Add one using the launch deck above!</p>
                    ) : (
                        <div className="grid md:grid-cols-3 gap-6">
                            {campaigns.map((c) => (
                                <CampaignCard
                                    key={c.id}
                                    c={c}
                                    currentUser={currentUser}
                                    userRole={userRole}
                                    onEdit={(c) => setEditTarget(c)}
                                    onDelete={handleDelete}
                                    onClone={handleClone}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* ADMIN ACTIONS */}
                <div className="bg-white dark:bg-gray-800 p-6 shadow-xl rounded-2xl border border-gray-100 dark:border-gray-700/80">
                    <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
                        <span>⚙️</span> {userRole === 'admin' ? "Diagnostics & Administrative Deck" : "Diagnostics & Campaign Deck"}
                    </h2>
                    <div className="flex flex-wrap gap-2.5">
                        <button onClick={showSortByGoal} className="bg-green-600/90 text-white px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-green-700 active:scale-95 transition-all flex items-center gap-1.5 shadow-sm">📊 Sort by Goal</button>
                        <button onClick={showTotalFunds} className="bg-green-600/90 text-white px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-green-700 active:scale-95 transition-all flex items-center gap-1.5 shadow-sm">💰 Total Funds</button>
                        <button onClick={showStatus} className="bg-green-600/90 text-white px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-green-700 active:scale-95 transition-all flex items-center gap-1.5 shadow-sm">📈 Check Status</button>
                        <button onClick={showObjectDemo} className="bg-green-600/90 text-white px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-green-700 active:scale-95 transition-all flex items-center gap-1.5 shadow-sm">🔧 Object Methods</button>
                        <button onClick={handleDeleteAll} className="bg-red-500 text-white px-4 py-2.5 rounded-lg text-xs font-bold hover:bg-red-650 active:scale-95 transition-all flex items-center gap-1.5 shadow-sm ml-auto">
                            🗑️ {userRole === 'admin' ? "Clear All Data" : "Clear My Campaigns"}
                        </button>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-5 mt-4 rounded-xl text-sm text-gray-700 dark:text-gray-300 transition-colors shadow-inner">
                        {adminOutput}
                    </div>
                </div>
            </section>

            {/* EDIT MODAL */}
            {editTarget && (
                <EditModal
                    campaign={editTarget}
                    onClose={() => setEditTarget(null)}
                    onSave={handleSaveEdit}
                />
            )}
        </div>
    );
};

export default ManagePage;
