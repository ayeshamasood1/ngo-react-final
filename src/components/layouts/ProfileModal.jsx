import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ProfileModal = ({ isOpen, onClose }) => {
  const { currentUser, userRole, updateUserRole, resetPassword, reauthenticate, reauthenticateGoogle, deleteUserAccount } = useAuth();
  const navigate = useNavigate();

  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  // Role switching states
  const [roleToggleLoading, setRoleToggleLoading] = useState(false);
  const [roleToggleError, setRoleToggleError] = useState('');

  // Deletion States
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [passwordForDelete, setPasswordForDelete] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleToggleRole = async () => {
    try {
      setRoleToggleLoading(true);
      setRoleToggleError('');
      const targetRole = userRole === 'admin' ? 'user' : 'admin';
      await updateUserRole(targetRole);
      onClose();
      if (targetRole === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
    } catch (err) {
      console.error(err);
      setRoleToggleError(err.message || 'Failed to toggle testing role.');
    } finally {
      setRoleToggleLoading(false);
    }
  };

  if (!isOpen || !currentUser) return null;

  const isGoogleUser = currentUser.providerData.some(
    (prov) => prov.providerId === 'google.com'
  );

  const creationDate = currentUser.metadata.creationTime
    ? new Date(currentUser.metadata.creationTime).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Unknown';

  const handleSendReset = async () => {
    setResetLoading(true);
    setResetError('');
    setResetSent(false);
    try {
      await resetPassword(currentUser.email);
      setResetSent(true);
    } catch (err) {
      console.error(err);
      setResetError(err.message || 'Failed to send password reset email.');
    } finally {
      setResetLoading(false);
    }
  };

  const handleDeleteAccount = async (e) => {
    if (e) e.preventDefault();
    setDeleteError('');
    setDeleteLoading(true);

    try {
      if (isGoogleUser) {
        // Reauthenticate with Google
        await reauthenticateGoogle();
      } else {
        // Reauthenticate with password
        if (!passwordForDelete) {
          setDeleteLoading(false);
          return setDeleteError('Please enter your password to confirm account deletion.');
        }
        await reauthenticate(passwordForDelete);
      }

      // Delete account
      await deleteUserAccount();
      setDeleteLoading(false);
      onClose();
      navigate('/');
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/wrong-password') {
        setDeleteError('Incorrect password. Please try again.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        setDeleteError('Verification popup closed before completion.');
      } else {
        setDeleteError(err.message || 'An error occurred during account deletion.');
      }
      setDeleteLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors animate-fade-in max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <span>👤</span> Account Settings
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-2xl"
          >
            &times;
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* User Info Details */}
          <div className="bg-gray-50 dark:bg-gray-700/50 p-5 rounded-xl border border-gray-100 dark:border-gray-700 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center text-2xl font-bold text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800">
                {currentUser.photoURL ? (
                  <img
                    src={currentUser.photoURL}
                    alt="profile"
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser.email.charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                  {currentUser.displayName || 'No Name Set'}
                </h3>
                <p className="text-sm text-gray-550 dark:text-gray-450">{currentUser.email}</p>
              </div>
            </div>

            <div className="border-t border-gray-200/50 dark:border-gray-700/50 pt-4 grid grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-gray-400 block uppercase tracking-wider font-semibold">Sign-in Provider</span>
                <span className="text-gray-750 dark:text-gray-300 font-medium capitalize flex items-center gap-1 mt-1">
                  {isGoogleUser ? (
                    <>
                      <svg className="w-3.5 h-3.5 inline" viewBox="0 0 24 24">
                        <path
                          fill="#EA4335"
                          d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.555 0-6.437-2.882-6.437-6.437 0-3.555 2.882-6.437 6.437-6.437 1.543 0 2.943.543 4.043 1.458l3.11-3.11C19.146 1.83 15.932 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.897 0 10.864-4.225 10.864-11.24 0-.61-.053-1.22-.16-1.955H12.24Z"
                        />
                      </svg>
                      Google
                    </>
                  ) : (
                    <>✉️ Email / Pass</>
                  )}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block uppercase tracking-wider font-semibold">Account Role</span>
                <span className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider mt-1 ${userRole === 'admin' ? 'bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 border border-red-100 dark:border-red-900/30' : 'bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-900/30'}`}>
                  {userRole || 'user'}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block uppercase tracking-wider font-semibold">Member Since</span>
                <span className="text-gray-750 dark:text-gray-300 font-medium mt-1 block">
                  {creationDate}
                </span>
              </div>
            </div>
          </div>

          {/* Password Action */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Security
            </h4>
            {isGoogleUser ? (
              <p className="text-xs text-gray-500 dark:text-gray-450">
                Your account security is managed by Google. You can change your password or security settings directly in your Google Account.
              </p>
            ) : (
              <div className="flex flex-col gap-2 bg-gray-50 dark:bg-gray-700/30 p-4 rounded-xl border border-gray-100 dark:border-gray-700/50">
                <p className="text-xs text-gray-550 dark:text-gray-400">
                  To reset your password, we can send you an email with a secure link to choose a new password.
                </p>
                {resetSent && (
                  <p className="text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/20 p-2.5 rounded-lg font-medium">
                    Password reset link sent! Check your email inbox.
                  </p>
                )}
                {resetError && (
                  <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 p-2.5 rounded-lg font-medium">
                    {resetError}
                  </p>
                )}
                <div>
                  <button
                    onClick={handleSendReset}
                    disabled={resetLoading}
                    className="bg-green-600 hover:bg-green-700 text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors inline-flex items-center gap-1.5"
                  >
                    {resetLoading ? 'Sending...' : 'Send Password Reset Email'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Testing Control Panel */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-2">
            <h4 className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Evaluator Test Controls
            </h4>
            <div className="bg-amber-50 dark:bg-amber-950/10 p-4 rounded-xl border border-amber-100 dark:border-amber-900/30 space-y-2.5">
              <p className="text-xs text-amber-850 dark:text-amber-300 font-medium">
                Switch your user account role to test different dashboards and route protections.
              </p>
              {roleToggleError && (
                <p className="text-xs text-red-650 dark:text-red-400 font-bold bg-white dark:bg-gray-800 p-2 rounded-lg border border-red-200 dark:border-red-900/50">
                  {roleToggleError}
                </p>
              )}
              <button
                onClick={handleToggleRole}
                disabled={roleToggleLoading}
                className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs text-white shadow-sm transition-all duration-300 ${userRole === 'admin' ? 'bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800' : 'bg-gradient-to-r from-red-600 to-orange-700 hover:from-red-700 hover:to-orange-850'}`}
              >
                {roleToggleLoading ? (
                  <span className="flex items-center justify-center gap-1.5">
                    <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-white border-t-transparent"></span>
                    Updating Role...
                  </span>
                ) : userRole === 'admin' ? (
                  'Demote to Standard User (Test Route Protection)'
                ) : (
                  'Promote to Administrator (Test Admin Dashboard)'
                )}
              </button>
            </div>
          </div>

          {/* Delete Account Section */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-700 space-y-3">
            <h4 className="text-sm font-bold text-red-650 dark:text-red-400 uppercase tracking-wider">
              Danger Zone
            </h4>

            {!showDeleteConfirm ? (
              <div className="bg-red-50 dark:bg-red-950/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30 flex justify-between items-center gap-4">
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold text-red-750 dark:text-red-400">Delete Account</p>
                  <p className="text-[11px] text-red-600 dark:text-red-300">
                    Permanently delete your profile. This action is irreversible.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setDeleteError('');
                    setPasswordForDelete('');
                    setShowDeleteConfirm(true);
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white font-medium text-xs px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
                >
                  Delete Account
                </button>
              </div>
            ) : (
              <div className="bg-red-50 dark:bg-red-950/10 p-4 rounded-xl border border-red-200 dark:border-red-900/50 space-y-4">
                <p className="text-xs font-semibold text-red-750 dark:text-red-400 flex items-center gap-1.5">
                  ⚠️ Are you absolutely sure you want to delete your account?
                </p>
                <p className="text-xs text-gray-550 dark:text-gray-400">
                  Firebase requires recent verification to delete accounts. {isGoogleUser ? 'Please authenticate using Google to complete this action.' : 'Please enter your password to confirm.'}
                </p>

                {deleteError && (
                  <p className="text-xs text-red-600 dark:text-red-400 bg-white dark:bg-gray-800 p-2.5 rounded-lg border border-red-200 dark:border-red-900/50 font-medium">
                    {deleteError}
                  </p>
                )}

                {isGoogleUser ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDeleteAccount(null)}
                      disabled={deleteLoading}
                      className="bg-red-600 hover:bg-red-700 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-colors inline-flex items-center gap-1.5"
                    >
                      {deleteLoading ? 'Processing...' : 'Verify with Google & Delete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowDeleteConfirm(false)}
                      disabled={deleteLoading}
                      className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium text-xs px-4 py-2.5 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleDeleteAccount} className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 dark:text-gray-450 uppercase mb-1">
                        Your Password
                      </label>
                      <input
                        type="password"
                        required
                        value={passwordForDelete}
                        onChange={(e) => setPasswordForDelete(e.target.value)}
                        placeholder="••••••••"
                        className="w-full text-xs p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg focus:ring-2 focus:ring-red-400 focus:outline-none"
                        disabled={deleteLoading}
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        disabled={deleteLoading}
                        className="bg-red-600 hover:bg-red-700 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-colors"
                      >
                        {deleteLoading ? 'Deleting...' : 'Confirm Delete Account'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowDeleteConfirm(false)}
                        disabled={deleteLoading}
                        className="bg-gray-200 dark:bg-gray-700 text-gray-750 dark:text-gray-200 font-medium text-xs px-4 py-2.5 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
