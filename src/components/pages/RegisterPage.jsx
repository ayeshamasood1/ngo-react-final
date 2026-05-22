import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';

const RegisterPage = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const { signUp, signInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const getErrorMessage = (code) => {
        switch (code) {
            case 'auth/email-already-in-use':
                return 'This email address is already in use by another account.';
            case 'auth/invalid-email':
                return 'The email address is invalid.';
            case 'auth/operation-not-allowed':
                return 'Email/password accounts are not enabled.';
            case 'auth/weak-password':
                return 'The password is too weak. Please use at least 6 characters.';
            default:
                return null;
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (password !== confirmPassword) {
            return setError('Passwords do not match.');
        }

        if (password.length < 6) {
            return setError('Password should be at least 6 characters long.');
        }

        try {
            setLoading(true);
            await signUp(email, password, fullName);
            setSuccess('Account created successfully! Redirecting...');
            setTimeout(() => {
                navigate('/user/dashboard');
            }, 1500);
        } catch (err) {
            console.error(err);
            setError(getErrorMessage(err.code) || err.message || 'An error occurred. Please try again.');
            setLoading(false);
        }
    };

    const handleGoogleSignUp = async () => {
        setError('');
        setSuccess('');
        try {
            setLoading(true);
            const user = await signInWithGoogle().then(cred => cred.user);
            
            // Get role directly to route correctly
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

    return (
        <section className="flex items-center justify-center min-h-[80vh] px-4 py-10">
            <div className="bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-xl w-full max-w-md border border-gray-100 dark:border-gray-700 transition-colors">
                <div className="text-center mb-8">
                    <img src="/img/hand.png.png" className="w-16 mx-auto mb-3" alt="logo" />
                    <h1 className="text-2xl font-bold text-green-700 dark:text-green-400">Create Account</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Join our community today</p>
                </div>

                {error && (
                    <div className="bg-red-550/10 border border-red-500 text-red-750 dark:text-red-400 p-3 rounded-lg text-sm mb-6 flex items-start space-x-2">
                        <span className="mt-0.5">⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {success && (
                    <div className="bg-green-550/10 border border-green-500 text-green-750 dark:text-green-400 p-3 rounded-lg text-sm mb-6 flex items-start space-x-2">
                        <span className="mt-0.5">✅</span>
                        <span>{success}</span>
                    </div>
                )}

                <form onSubmit={handleRegister}>
                    <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300 text-sm">Full Name</label>
                    <input 
                        type="text" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg mb-4 focus:ring-2 focus:ring-green-400 focus:outline-none" 
                        placeholder="Your Name" 
                        required 
                        disabled={loading}
                    />
                    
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
                    
                    <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300 text-sm">Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2.5 border dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg mb-4 focus:ring-2 focus:ring-green-400 focus:outline-none" 
                        placeholder="••••••••" 
                        required 
                        disabled={loading}
                    />
                    
                    <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300 text-sm">Confirm Password</label>
                    <input 
                        type="password" 
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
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
                                <span>Creating Account...</span>
                            </>
                        ) : (
                            <span>Sign Up</span>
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
                    onClick={handleGoogleSignUp}
                    disabled={loading}
                    className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-750 dark:text-white p-2.5 rounded-lg transition-colors font-medium flex items-center justify-center space-x-2"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                            fill="#EA4335"
                            d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.555 0-6.437-2.882-6.437-6.437 0-3.555 2.882-6.437 6.437-6.437 1.543 0 2.943.543 4.043 1.458l3.11-3.11C19.146 1.83 15.932 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.897 0 10.864-4.225 10.864-11.24 0-.61-.053-1.22-.16-1.955H12.24Z"
                        />
                    </svg>
                    <span>Sign up with Google</span>
                </button>

                <p className="mt-5 text-center text-gray-500 dark:text-gray-400 text-sm">
                    Already have an account? <Link to="/auth/login" className="text-green-600 dark:text-green-400 hover:underline font-medium">Sign In</Link>
                </p>
            </div>
        </section>
    );
};

export default RegisterPage;

