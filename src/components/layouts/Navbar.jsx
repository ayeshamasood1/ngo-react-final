import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../../utils/themeUtils';
import { useAuth } from '../../context/AuthContext';
import ProfileModal from './ProfileModal';

const Navbar = () => {
    const { toggleTheme, themeConfig } = useTheme();
    const { currentUser, userRole, signOutUser } = useAuth();
    const navigate = useNavigate();

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [profileModalOpen, setProfileModalOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSignOut = async () => {
        try {
            await signOutUser();
            setDropdownOpen(false);
            navigate('/');
        } catch (error) {
            console.error('Failed to sign out:', error);
        }
    };

    return (
        <nav className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md sticky top-0 z-50 transition-colors duration-300">
            <div className="max-w-screen-xl mx-auto flex items-center justify-between p-4">
                <Link to="/" className="flex items-center space-x-2">
                    <img src="/img/hand.png.png" className="w-12" alt="Shajar Hope Alliance Logo" />
                    <span className="text-xl font-bold text-green-700 dark:text-green-400">Shajar Hope Alliance</span>
                </Link>
                <ul className="hidden md:flex space-x-6 font-medium">
                    <li>
                        <NavLink 
                            to="/" 
                            className={({ isActive }) => 
                                isActive 
                                    ? "text-green-600 dark:text-green-400 font-bold" 
                                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                            }
                        >
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/about" 
                            className={({ isActive }) => 
                                isActive 
                                    ? "text-green-600 dark:text-green-400 font-bold"
                                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                            }
                        >
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/contact" 
                            className={({ isActive }) => 
                                isActive 
                                    ? "text-green-600 dark:text-green-400 font-bold"
                                    : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                            }
                        >
                            Contact
                        </NavLink>
                    </li>
                    {currentUser && (
                        <li>
                            <NavLink 
                                to={userRole === 'admin' ? "/admin/dashboard" : "/user/dashboard"} 
                                className={({ isActive }) => 
                                    isActive 
                                        ? "text-green-600 dark:text-green-400 font-bold" 
                                        : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                                }
                            >
                                Dashboard
                            </NavLink>
                        </li>
                    )}
                    {currentUser && (
                        <li>
                            <NavLink 
                                to="/manage" 
                                className={({ isActive }) => 
                                    isActive 
                                        ? "text-green-600 dark:text-green-400 font-bold"
                                        : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                                }
                            >
                                Manage
                            </NavLink>
                        </li>
                    )}
                    {currentUser && (
                        <li>
                            <NavLink 
                                to="/chat" 
                                className={({ isActive }) => 
                                    isActive 
                                        ? "text-green-600 dark:text-green-400 font-bold" 
                                        : "text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                                }
                            >
                                Chat
                            </NavLink>
                        </li>
                    )}
                </ul>
                <div className="flex items-center space-x-3">
                    <button 
                        onClick={toggleTheme} 
                        className="text-xl p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors mr-1" 
                        title={themeConfig.label}
                    >
                        {themeConfig.icon}
                    </button>

                    {currentUser ? (
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className="flex items-center space-x-2 focus:outline-none"
                            >
                                <div className="h-9 w-9 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center text-sm font-bold text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800">
                                    {currentUser.photoURL ? (
                                        <img 
                                            src={currentUser.photoURL} 
                                            alt="avatar" 
                                            className="h-full w-full rounded-full object-cover" 
                                        />
                                    ) : (
                                        currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser.email.charAt(0).toUpperCase()
                                    )}
                                </div>
                                <span className="hidden md:inline text-sm font-medium text-gray-700 dark:text-gray-300 max-w-[120px] truncate">
                                    {currentUser.displayName || 'User'}
                                </span>
                                <svg className={`w-4 h-4 text-gray-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {dropdownOpen && (
                                <div className="absolute right-0 mt-2.5 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50 transition-all origin-top-right">
                                    <div className="px-4 py-2 border-b border-gray-150 dark:border-gray-700">
                                        <p className="text-xs text-gray-400">Signed in as</p>
                                        <p className="text-sm font-bold text-gray-800 dark:text-white truncate">
                                            {currentUser.displayName || 'No Name'}
                                        </p>
                                        <p className="text-xs text-gray-550 truncate mb-1">{currentUser.email}</p>
                                        <span className={`inline-block text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider ${userRole === 'admin' ? 'bg-red-50 dark:bg-red-950/20 text-red-655 dark:text-red-400 border border-red-100 dark:border-red-900/30' : 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-900/30'}`}>
                                            {userRole || 'User'}
                                        </span>
                                    </div>
                                    
                                    <Link 
                                        to={userRole === 'admin' ? "/admin/dashboard" : "/user/dashboard"} 
                                        onClick={() => setDropdownOpen(false)}
                                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-350 hover:bg-green-50 dark:hover:bg-green-950/20 hover:text-green-700 dark:hover:text-green-400 transition-colors"
                                    >
                                        <span className="mr-2.5">📊</span> Dashboard
                                    </Link>

                                    <Link 
                                        to="/manage" 
                                        onClick={() => setDropdownOpen(false)}
                                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-350 hover:bg-green-50 dark:hover:bg-green-950/20 hover:text-green-700 dark:hover:text-green-400 transition-colors"
                                    >
                                        <span className="mr-2.5">📋</span> Manage Campaigns
                                    </Link>

                                    <Link 
                                        to="/chat" 
                                        onClick={() => setDropdownOpen(false)}
                                        className="flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-350 hover:bg-green-50 dark:hover:bg-green-950/20 hover:text-green-700 dark:hover:text-green-400 transition-colors"
                                    >
                                        <span className="mr-2.5">💬</span> NGO Messenger
                                    </Link>
                                    
                                    <button
                                        onClick={() => {
                                            setDropdownOpen(false);
                                            setProfileModalOpen(true);
                                        }}
                                        className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-350 hover:bg-green-50 dark:hover:bg-green-950/20 hover:text-green-700 dark:hover:text-green-400 transition-colors"
                                    >
                                        <span className="mr-2.5">⚙️</span> Account Settings
                                    </button>
                                    
                                    <div className="border-t border-gray-150 dark:border-gray-700 my-1"></div>
                                    
                                    <button
                                        onClick={handleSignOut}
                                        className="w-full text-left flex items-center px-4 py-2 text-sm text-red-650 hover:bg-red-50 dark:hover:bg-red-950/15 transition-colors"
                                    >
                                        <span className="mr-2.5">🚪</span> Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/auth/login" className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors font-medium text-sm">Sign In</Link>
                            <Link to="/auth/register" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>

            <ProfileModal 
                isOpen={profileModalOpen} 
                onClose={() => setProfileModalOpen(false)} 
            />
        </nav>
    );
};

export default Navbar;
