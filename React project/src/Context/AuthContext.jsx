import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({children})=>{

    const [token, setToken] = useState(()=>{
        return localStorage.getItem("token");
    });

    const isAuthenticated = !! token ;

    const login = (newToken)=>{
        localStorage.setItem("token", newToken);
        setToken(newToken);
    };

    const logout = ()=>{
        localStorage.removeItem("token");
        setToken(null);
    };
     const value={
        token,
        isAuthenticated,
        login,
        logout
     };
    return(
        <AuthContext.Provider value={value}>
            {children}

        </AuthContext.Provider>
        
     );
};
