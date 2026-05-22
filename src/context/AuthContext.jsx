import { createContext, useContext, useEffect, useState } from "react";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  signOut, 
  sendPasswordResetEmail, 
  deleteUser, 
  updateProfile, 
  onAuthStateChanged,
  EmailAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, googleProvider, db } from "../firebase";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sign Up
  const signUp = async (email, password, displayName) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update display name in Firebase Auth
      if (displayName) {
        await updateProfile(user, { displayName });
      }
      
      // Explicitly store user in Firestore immediately with role "user"
      const userRef = doc(db, "users", user.uid);
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email || "",
        displayName: displayName || user.displayName || "",
        photoURL: user.photoURL || "",
        role: "user",
        createdAt: serverTimestamp(),
        lastSeen: serverTimestamp()
      });
      
      return user;
    } catch (error) {
      throw error;
    }
  };

  // Sign In
  const signIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Google Sign-In
  const signInWithGoogle = () => {
    return signInWithPopup(auth, googleProvider);
  };

  // Sign Out
  const signOutUser = () => {
    return signOut(auth);
  };

  // Reset Password
  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  // Re-authenticate User (Email/Password)
  const reauthenticate = async (password) => {
    if (!auth.currentUser) throw new Error("No user is currently logged in.");
    const credential = EmailAuthProvider.credential(auth.currentUser.email, password);
    return reauthenticateWithCredential(auth.currentUser, credential);
  };

  // Re-authenticate User (Google)
  const reauthenticateGoogle = async () => {
    if (!auth.currentUser) throw new Error("No user is currently logged in.");
    return reauthenticateWithPopup(auth.currentUser, googleProvider);
  };

  // Delete User Account
  const deleteUserAccount = async () => {
    if (!auth.currentUser) throw new Error("No user is currently logged in.");
    return deleteUser(auth.currentUser);
  };

  // Update User Role in Firestore (primarily for testing and administration)
  const updateUserRole = async (newRole) => {
    if (!currentUser) throw new Error("No user is currently logged in.");
    try {
      const userRef = doc(db, "users", currentUser.uid);
      await setDoc(userRef, { role: newRole }, { merge: true });
      setUserRole(newRole);
    } catch (error) {
      console.error("Failed to update user role:", error);
      throw error;
    }
  };

  // Monitor auth state changes and sync with Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(userRef);
          
          if (!docSnap.exists()) {
            // New user (like Google login first time) -> Create document
            await setDoc(userRef, {
              uid: user.uid,
              email: user.email || "",
              displayName: user.displayName || "",
              photoURL: user.photoURL || "",
              role: "user",
              createdAt: serverTimestamp(),
              lastSeen: serverTimestamp()
            });
            setUserRole("user");
          } else {
            // Existing user -> update lastSeen & fetch their current role
            await setDoc(userRef, {
              lastSeen: serverTimestamp()
            }, { merge: true });
            
            const data = docSnap.data();
            setUserRole(data.role || "user");
          }
        } catch (error) {
          console.error("Error syncing user / loading role from Firestore:", error);
          setUserRole("user"); // safe fallback
        }
      } else {
        setUserRole(null);
      }
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    userRole,
    loading,
    signUp,
    signIn,
    signInWithGoogle,
    signOutUser,
    resetPassword,
    reauthenticate,
    reauthenticateGoogle,
    deleteUserAccount,
    updateUserRole
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
