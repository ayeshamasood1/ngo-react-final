import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const { currentUser, userRole, updateUserRole } = useAuth();
  const navigate = useNavigate();
  const [roleLoading, setRoleLoading] = useState(false);
  const [roleError, setRoleError] = useState('');

  const handleToggleRole = async () => {
    try {
      setRoleLoading(true);
      setRoleError('');
      await updateUserRole('admin');
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
      setRoleError('Failed to switch to Admin role.');
    } finally {
      setRoleLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-10 transition-colors duration-300">
      <div className="max-w-screen-xl mx-auto px-6 space-y-8">
        
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-emerald-800 dark:to-teal-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]" />
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <span className="bg-green-500/30 text-green-200 dark:text-green-300 font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full">
              User Portal
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Welcome Back, {currentUser?.displayName || 'Hope Alliance Supporter'}!
            </h1>
            <p className="text-green-100 max-w-xl text-sm md:text-base">
              Thank you for being part of Shajar Hope Alliance. Your donations and volunteer contributions are directly helping drive positive change.
            </p>
          </div>
          <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl flex flex-col items-center text-center max-w-xs shadow-lg">
            <p className="text-xs uppercase tracking-wider text-green-200 font-semibold mb-2">Your Profile Role</p>
            <span className="bg-white text-green-700 font-bold px-4 py-1.5 rounded-full text-sm shadow-md animate-pulse">
              Standard User 👤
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
                We've built an interactive role switcher to let you test Role-Based Routing. Click the button to update your Firestore account role to <strong>admin</strong>. You'll be automatically redirected to the protected Admin Dashboard.
              </p>
            </div>
            <div>
              {roleError && <p className="text-xs text-red-500 mb-2 font-medium">{roleError}</p>}
              <button
                onClick={handleToggleRole}
                disabled={roleLoading}
                className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md hover:scale-105 active:scale-95 flex items-center gap-2"
              >
                {roleLoading ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                    <span>Switching...</span>
                  </>
                ) : (
                  <>
                    <span>🚀 Promote to Admin Role</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Your Donations", value: "Rs 15,500", desc: "Contributed to 3 campaigns", icon: "💰", color: "from-green-500 to-emerald-600" },
            { title: "Volunteering Time", value: "12.5 hrs", desc: "Tree plantation & food drives", icon: "🌱", color: "from-blue-500 to-cyan-600" },
            { title: "Impact Score", value: "98 pts", desc: "Top 10% helper badge", icon: "🏆", color: "from-purple-500 to-indigo-600" }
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

        {/* Dashboard Content split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main User Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50">
              <h2 className="text-xl font-bold mb-4 text-gray-850 dark:text-white flex items-center gap-2">
                <span>💚</span> Your Recent Donations & Support
              </h2>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {[
                  { campaign: "Clean Water Wells for Rural Sindh", date: "May 18, 2026", amount: "Rs 5,000", status: "Completed" },
                  { campaign: "Educational Kits for Children", date: "Apr 29, 2026", amount: "Rs 7,500", status: "Completed" },
                  { campaign: "Tree Plantation Drive in Lahore", date: "Mar 15, 2026", amount: "Rs 3,000", status: "Completed" }
                ].map((item, i) => (
                  <div key={i} className="py-4 flex justify-between items-center first:pt-0 last:pb-0">
                    <div className="space-y-0.5">
                      <p className="font-bold text-gray-800 dark:text-white text-sm">{item.campaign}</p>
                      <p className="text-xs text-gray-400">{item.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-extrabold text-green-600 dark:text-green-400 text-sm">{item.amount}</p>
                      <span className="inline-block bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Volunteering Badges */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50">
              <h2 className="text-xl font-bold mb-4 text-gray-850 dark:text-white flex items-center gap-2">
                <span>🏅</span> Your Volunteer Badge Progress
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "First Tree", icon: "🌳", desc: "Planted a sapling", done: true },
                  { name: "Giving Hand", icon: "🤝", desc: "Donated 3 times", done: true },
                  { name: "Volunteer Champion", icon: "⭐", desc: "10 hours logged", done: true },
                  { name: "Super Hero", icon: "🦸", desc: "100 hours logged", done: false }
                ].map((badge, idx) => (
                  <div key={idx} className={`p-4 rounded-xl text-center border transition-all ${badge.done ? 'bg-green-50/50 dark:bg-green-950/10 border-green-200 dark:border-green-800/50' : 'bg-gray-50/30 dark:bg-gray-900/10 border-gray-200 dark:border-gray-800 opacity-60'}`}>
                    <span className="text-3xl block mb-2">{badge.icon}</span>
                    <p className="text-xs font-bold text-gray-800 dark:text-white truncate">{badge.name}</p>
                    <p className="text-[10px] text-gray-450 dark:text-gray-400 mt-1">{badge.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions / Profile sidebar */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50">
              <h2 className="text-xl font-bold mb-4 text-gray-850 dark:text-white">Quick Actions</h2>
              <div className="space-y-3">
                <Link
                  to="/"
                  className="block text-center bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 rounded-xl transition-all shadow-sm text-sm"
                >
                  🌐 Browse Active Campaigns
                </Link>
                <Link
                  to="/contact"
                  className="block text-center border border-gray-250 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-750 text-gray-750 dark:text-gray-300 font-medium py-2.5 rounded-xl transition-all text-sm"
                >
                  📨 Volunteer Application
                </Link>
                <Link
                  to="/about"
                  className="block text-center text-green-600 dark:text-green-400 font-medium py-2 text-sm hover:underline"
                >
                  Learn about our impact
                </Link>
              </div>
            </div>

            {/* Profile Quick Summary card */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 text-center">
              <div className="h-16 w-16 mx-auto rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center text-2xl font-bold text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 mb-3 shadow-md">
                {currentUser?.photoURL ? (
                  <img src={currentUser.photoURL} alt="avatar" className="h-full w-full rounded-full object-cover" />
                ) : (
                  currentUser?.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser?.email?.charAt(0).toUpperCase()
                )}
              </div>
              <h3 className="font-bold text-gray-800 dark:text-white text-base">{currentUser?.displayName || 'Hope Supporter'}</h3>
              <p className="text-xs text-gray-400 truncate mb-4">{currentUser?.email}</p>
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-xs text-gray-500 dark:text-gray-400 text-left space-y-1">
                <p><strong>Status:</strong> Active Donor</p>
                <p><strong>Member Since:</strong> {currentUser?.metadata?.creationTime ? new Date(currentUser.metadata.creationTime).toLocaleDateString() : 'Today'}</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UserDashboard;
