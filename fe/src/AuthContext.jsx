import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
const [token,Settoken]= useState(null)
const [role,Setrole]= useState(null)

useEffect(() => {
    const savedToken=localStorage.getItem('token')
    const savedRole=localStorage.getItem('role')
    if (savedToken) Settoken(savedToken)
    if (savedRole) Setrole(savedRole)

},[])

const login = (newToken,newRole)=>{
    Setrole(newRole)
    Settoken(newToken)
    localStorage.setItem("token",newToken)
    localStorage.setItem("role",newRole)
}
const logout=() => {
    Setrole(null)
    Settoken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('role')
}

return(
    <AuthContext.Provider value={{token,role,login,logout}}>
        {children}
    </AuthContext.Provider> 
)



}
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};