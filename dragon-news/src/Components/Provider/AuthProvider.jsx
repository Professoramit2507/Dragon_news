import React, { useState, createContext, useEffect } from "react";
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { app } from "../../Firebase/firebase.config";

const auth = getAuth(app);

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);


  console.log(user)

  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const login = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password)
  }

  const logOut = () =>
  {
    return signOut(auth)
  }

  useEffect(()=> {
     const unsubscribe = onAuthStateChanged(auth,(currentUser) => {
        setUser(currentUser)
  });
  return () => {
    unsubscribe()
  }
  },[])
 


  const AuthData = {
     user, 
     setUser ,
     createUser,
     login,
     logOut,
    };

  return (
    <AuthContext.Provider value={AuthData}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
