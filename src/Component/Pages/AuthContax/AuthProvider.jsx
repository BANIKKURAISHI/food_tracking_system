import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { AuthContax } from "./AuthContax";
import { auth } from "../Firebase/firebase.init";
import { useEffect, useState } from "react";
const provider = new GoogleAuthProvider();
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const registerUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signinUser = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  const signInGoogle = () => {
    setLoading(true);
    return signInWithPopup(auth, provider);
  };

  const updateUser=(profile)=>{
 return updateProfile(auth.currentUser,profile)
  }
  
const forgetPassword=(email)=>{
    return sendPasswordResetEmail(auth, email)
}

  const logOut=()=>{
    setLoading(true);
    return signOut(auth)
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false)
    });

    return ()=>{
        unsubscribe()
    }
  }, []);

  const authInfo = {
    registerUser,
    signinUser,
    signInGoogle,
    user,
    loading,
    logOut,
    updateUser,
    forgetPassword
  };
  return <AuthContax value={authInfo}>{children}</AuthContax>;
};

export default AuthProvider;
