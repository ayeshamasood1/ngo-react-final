import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // Reset Password Modal states
    const [showResetModal, setShowResetModal] = useState(false);
    const [resetEmail, setResetEmail] = useState('');
    const [resetError, setResetError] = useState('');
    const [resetSuccess, setResetSuccess] = useState('');
    const [resetLoading, setResetLoading] = useState(false);

    const { signIn, signInWithGoogle, resetPassword } = useAuth();
    const navigate = useNavigate();

    const getErrorMessage = (code) => {
        switch (code) {
            case 'auth/invalid-email':
                return 'The email address is invalid.';
            case 'auth/user-disabled':
                return 'This user account has been disabled.';
            case 'auth/user-not-found':
                return 'No account was found with this email.';
            case 'auth/wrong-password':
                return 'Incorrect password. Please try again.';
            case 'auth/invalid-credential':
                return 'Invalid credentials. Please double check your email and password.';
            default:
                return null;
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            setLoading(true);
            const user = await signIn(email, password).then(cred => cred.user);
            
            // Get role directly to route to the correct dashboard immediately
            const userDocRef = doc(db, 'users', user.uid);
            const docSnap = await getDoc(userDocRef);
            const role = docSnap.exists() ? (docSnap.data().role || 'user') : 'user';

            setSuccess('Signed in successfully! Redirecting...');
            setTimeout(() => {
                if (role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/user/dashboard');
                }
            }, 1500);
        } catch (err) {
            console.error(err);
            setError(getErrorMessage(err.code) || err.message || 'Failed to sign in. Please try again.');
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError('');
        setSuccess('');
        try {
            setLoading(true);
            const user = await signInWithGoogle().then(cred => cred.user);
            
            // Sync/get user role directly
            const userDocRef = doc(db, 'users', user.uid);
            const docSnap = await getDoc(userDocRef);
            const role = docSnap.exists() ? (docSnap.data().role || 'user') : 'user';

            setSuccess('Signed in with Google successfully! Redirecting...');
            setTimeout(() => {
                if (role === 'admin') {
                    navigate('/admin/dashboard');
                } else {
                    navigate('/user/dashboard');
                }
            }, 1500);
        } catch (err) {
            console.error(err);
            if (err.code !== 'auth/popup-closed-by-user') {
                setError(err.message || 'Failed to sign in with Google.');
            }
            setLoading(false);
        }
    };

    const handlePasswordReset = async (e) => {
        e.preventDefault();
        setResetError('');
        setResetSuccess('');

        try {
            setResetLoading(true);
            await resetPassword(resetEmail);
            setResetSuccess('Password reset link sent to your email! Please check your inbox.');
            setResetEmail('');
        } catch (err) {
            console.error(err);
            setResetError(err.code === 'auth/user-not-found' ? 'No user found with this email.' : err.message);
        } finally {
            setResetLoading(false);
        }
    };

    return (
        <section className="flex items-center justify-center min-h-[80vh] px-4 py-10">
            <div className="bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 dark:border-gray-700 transition-colors">
                <div className="text-center mb-8">
                    <img src="/img/hand.png.png" className="w-16 mx-auto mb-3" alt="logo" />
                    <h1 className="text-2xl font-bold text-green-700 dark:text-green-400">Welcome Back</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Sign in to your account</p>
                </div>

                {error && (
                    <div className="bg-red-550/10 border border-red-500 text-red-755 dark:text-red-400 p-3 rounded-lg text-sm mb-6 flex items-start space-x-2">
                        <span className="mt-0.5">⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {success && (
                    <div className="bg-green-550/10 border border-green-500 text-green-755 dark:text-green-400 p-3 rounded-lg text-sm mb-6 flex items-start space-x-2">
                        <span className="mt-0.5">✅</span>
                        <span>{success}</span>
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300 text-sm">Email</label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg mb-4 focus:ring-2 focus:ring-green-400 focus:outline-none" 
                        placeholder="you@example.com" 
                        required 
                        disabled={loading}
                    />
                    
                    <div className="flex justify-between items-center mb-2">
                        <label className="font-medium text-gray-700 dark:text-gray-300 text-sm">Password</label>
                        <button 
                            type="button" 
                            onClick={() => {
                                setResetError('');
                                setResetSuccess('');
                                setShowResetModal(true);
                            }}
                            className="text-sm text-green-600 dark:text-green-400 hover:underline"
                        >
                            Forgot Password?
                        </button>
                    </div>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg mb-6 focus:ring-2 focus:ring-green-400 focus:outline-none" 
                        placeholder="••••••••" 
                        required 
                        disabled={loading}
                    />
                    
                    <button 
                        type="submit" 
                        className={`w-full bg-green-600 text-white p-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center space-x-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                                <span>Signing In...</span>
                            </>
                        ) : (
                            <span>Sign In</span>
                        )}
                    </button>
                </form>

                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-250 dark:border-gray-650"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white dark:bg-gray-800 px-2 text-gray-400">Or continue with</span>
                    </div>
                </div>

                <button 
                    onClick={handleGoogleLogin}
                    disabled={loading}
                    className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-750 dark:text-white p-2.5 rounded-lg transition-colors font-medium flex items-center justify-center space-x-2"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                            fill="#EA4335"
                            d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.555 0-6.437-2.882-6.437-6.437 0-3.555 2.882-6.437 6.437-6.437 1.543 0 2.943.543 4.043 1.458l3.11-3.11C19.146 1.83 15.932 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.897 0 10.864-4.225 10.864-11.24 0-.61-.053-1.22-.16-1.955H12.24Z"
                        />
                    </svg>
                    <span>Sign in with Google</span>
                </button>

                <p className="mt-5 text-center text-gray-500 dark:text-gray-400 text-sm">
                    Don't have an account? <Link to="/auth/register" className="text-green-600 dark:text-green-400 hover:underline font-medium">Sign Up</Link>
                </p>
            </div>

            {/* Forgot Password Modal */}
            {showResetModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md p-8 border border-gray-100 dark:border-gray-700 transition-all">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-gray-800 dark:text-white">🔒 Reset Password</h2>
                            <button 
                                onClick={() => setShowResetModal(false)} 
                                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl"
                            >
                                &times;
                            </button>
                        </div>

                        {resetError && (
                            <div className="bg-red-550/10 border border-red-500 text-red-755 dark:text-red-400 p-3 rounded-lg text-sm mb-4">
                                {resetError}
                            </div>
                        )}

                        {resetSuccess && (
                            <div className="bg-green-550/10 border border-green-500 text-green-755 dark:text-green-400 p-3 rounded-lg text-sm mb-4">
                                {resetSuccess}
                            </div>
                        )}

                        <p className="text-sm text-gray-550 dark:text-gray-400 mb-6">
                            Enter the email address associated with your account and we will send you a link to reset your password.
                        </p>

                        <form onSubmit={handlePasswordReset}>
                            <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300 text-sm">Email Address</label>
                            <input 
                                type="email" 
                                value={resetEmail}
                                onChange={(e) => setResetEmail(e.target.value)}
                                className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg mb-6 focus:ring-2 focus:ring-green-400 focus:outline-none" 
                                placeholder="you@example.com" 
                                required 
                                disabled={resetLoading}
                            />
                            
                            <div className="flex space-x-3">
                                <button 
                                    type="submit" 
                                    className={`flex-1 bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center space-x-2 ${resetLoading ? 'opacity-70' : ''}`}
                                    disabled={resetLoading}
                                >
                                    {resetLoading ? (
                                        <>
                                            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
                                            <span>Sending...</span>
                                        </>
                                    ) : (
                                        <span>Send Link</span>
                                    )}
                                </button>
                                <button 
                                    type="button" 
                                    onClick={() => setShowResetModal(false)}
                                    className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                                    disabled={resetLoading}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

export default LoginPage;
