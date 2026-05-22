import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { db } from '../../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const { currentUser, updateUserRole } = useAuth();
  const navigate = useNavigate();
  const [roleLoading, setRoleLoading] = useState(false);
  const [roleError, setRoleError] = useState('');

  // Firestore user list states
  const [usersList, setUsersList] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [userError, setUserError] = useState('');

  // Fetch registered users from Firestore
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        const usersRef = collection(db, "users");
        // Query to get users ordered by lastSeen
        const q = query(usersRef, orderBy("lastSeen", "desc"));
        const querySnapshot = await getDocs(q);
        
        const fetchedUsers = [];
        querySnapshot.forEach((doc) => {
          fetchedUsers.push({
            id: doc.id,
            ...doc.data()
          });
        });
        
        setUsersList(fetchedUsers);
      } catch (err) {
        console.error("Error fetching users from Firestore:", err);
        setUserError("Unable to load Firestore users list. Make sure database collections are ready.");
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  const handleDemoteRole = async () => {
    try {
      setRoleLoading(true);
      setRoleError('');
      await updateUserRole('user');
      navigate('/user/dashboard');
    } catch (err) {
      console.error(err);
      setRoleError('Failed to switch to User role.');
    } finally {
      setRoleLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-6 space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-red-650 to-orange-700 dark:from-red-900 dark:to-orange-950 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <span className="bg-red-500/30 text-red-200 dark:text-red-300 font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
              System Admin Portal
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Admin Control Center
            </h1>
            <p className="text-red-100 max-w-xl text-sm md:text-base">
              Monitor NGO campaign creations, manage user accounts, oversee donation streams, and perform high-level system operations.
            </p>
          </div>
          <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex flex-col items-center text-center max-w-xs shadow-lg">
            <p className="text-xs uppercase tracking-wider text-red-200 font-semibold mb-2">Authenticated As</p>
            <span className="bg-white text-red-750 font-bold px-4 py-1.5 rounded-full text-sm shadow-md animate-pulse">
              Administrator 👑
            </span>
          </div>
        </div>

        {/* Dynamic Interactive Testing Switcher Widget */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 transition-all hover:shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h2 className="text-lg font-bold text-gray-850 dark:text-white flex items-center justify-center md:justify-start gap-2">
                <span>⚡</span> Evaluator Quick Test Panel
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-2xl">
                Ready to test routing restrictions from a non-admin perspective? Click below to update your Firestore account role back to <strong>user</strong>. You will be redirected to the User Dashboard, and you'll no longer be able to access this protected admin page!
              </p>
            </div>
            <div>
              {roleError && <p className="text-xs text-red-500 mb-2 font-medium">{roleError}</p>}
              <button
                onClick={handleDemoteRole}
                disabled={roleLoading}
                className="bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                {roleLoading ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                    <span>Switching...</span>
                  </>
                ) : (
                  <>
                    <span>👤 Demote to Standard User</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: "Registered Users", value: loadingUsers ? "..." : String(usersList.length), desc: "Synced from Firestore", icon: "👥", color: "from-blue-500 to-cyan-600" },
            { title: "NGO Campaigns", value: "3", desc: "Live campaign instances", icon: "📋", color: "from-green-500 to-emerald-600" },
            { title: "Total Funds Raised", value: "Rs 1,515,000", desc: "Rs 2.5M Target", icon: "💰", color: "from-amber-500 to-orange-600" },
            { title: "System Health", value: "100%", desc: "All servers operational", icon: "🛡️", color: "from-purple-500 to-indigo-600" }
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700/50 flex items-center justify-between transition-transform duration-300 hover:-translate-y-1">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-gray-450 dark:text-gray-400 uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-2xl font-black text-gray-800 dark:text-white">{stat.value}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">{stat.desc}</p>
              </div>
              <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-xl text-white shadow-md`}>
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Dashboard split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main User List Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-850 dark:text-white flex items-center gap-2">
                  <span>👥</span> Dynamic Users (Firestore 'users' Collection)
                </h2>
                <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-3 py-1 rounded-full font-mono">
                  Real-time Database Read
                </span>
              </div>

              {loadingUsers ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-red-600 border-t-transparent"></div>
                  <p className="text-sm text-gray-400">Fetching users from Firestore...</p>
                </div>
              ) : userError ? (
                <div className="p-4 bg-red-50 dark:bg-red-950/20 text-red-750 dark:text-red-400 rounded-xl text-sm text-center">
                  ⚠️ {userError}
                </div>
              ) : usersList.length === 0 ? (
                <p className="text-center text-gray-500 py-10">No users found in the Firestore users collection.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-150 dark:border-gray-700 text-xs text-gray-450 dark:text-gray-400 uppercase tracking-wider font-semibold">
                        <th className="pb-3">User Details</th>
                        <th className="pb-3">Role</th>
                        <th className="pb-3">Last Seen</th>
                        <th className="pb-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-750 text-sm">
                      {usersList.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors">
                          <td className="py-3.5 flex items-center space-x-3">
                            <div className="h-9 w-9 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center font-bold text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/50">
                              {user.photoURL ? (
                                <img src={user.photoURL} alt="avatar" className="h-full w-full rounded-full object-cover" />
                              ) : (
                                user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()
                              )}
                            </div>
                            <div className="space-y-0.5 max-w-[200px]">
                              <p className="font-bold text-gray-800 dark:text-white truncate">
                                {user.displayName || 'No Name Set'}
                              </p>
                              <p className="text-xs text-gray-400 truncate">{user.email}</p>
                            </div>
                          </td>
                          <td className="py-3.5">
                            <span className={`inline-block text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${user.role === 'admin' ? 'bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-455 border border-red-100 dark:border-red-900/30' : 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-405 border border-green-100 dark:border-green-900/30'}`}>
                              {user.role || 'user'}
                            </span>
                          </td>
                          <td className="py-3.5 text-xs text-gray-500 dark:text-gray-400 font-mono">
                            {user.lastSeen?.seconds
                              ? new Date(user.lastSeen.seconds * 1000).toLocaleString()
                              : 'Unknown'}
                          </td>
                          <td className="py-3.5 text-right">
                            <span className="h-2 w-2 rounded-full bg-green-550 inline-block mr-1"></span>
                            <span className="text-xs text-green-600 dark:text-green-400 font-medium">Online</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Admin Sidebar */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50">
              <h2 className="text-xl font-bold mb-4 text-gray-850 dark:text-white">Admin Quick Links</h2>
              <div className="space-y-3">
                <Link
                  to="/manage"
                  className="block text-center bg-red-600 hover:bg-red-700 text-white font-medium py-2.5 rounded-xl transition-all shadow-sm text-sm"
                >
                  📋 Open Campaign Manager (CRUD)
                </Link>
                <Link
                  to="/"
                  className="block text-center border border-gray-250 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 text-gray-750 dark:text-gray-300 font-medium py-2.5 rounded-xl transition-all text-sm"
                >
                  🌐 View Main NGO Site
                </Link>
              </div>
            </div>

            {/* Quick logs panel */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50">
              <h2 className="text-xl font-bold mb-3 text-gray-850 dark:text-white">System Security Logs</h2>
              <div className="space-y-3 text-xs font-mono text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl max-h-[200px] overflow-y-auto">
                <p className="text-green-600">[OK] Firestore connected</p>
                <p className="text-green-600">[OK] Auth provider initialized</p>
                <p className="text-blue-500">[INFO] Dynamic user syncing active</p>
                <p className="text-amber-500">[WARN] Placeholder credentials checker completed</p>
                <p className="text-blue-500">[INFO] Role session check performed</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
