import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuth } from "../AuthContext";
import "../index.css";

const UserSignup = () => {
    // ✅ CORRECT - hooks inside component
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const [firstname,setFirstname] = useState("")
    const [lastname,setLastname] = useState("")

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log(email, password,firstname,lastname);
            const res = await api.post("/user/signup", { email, password,firstname,lastname });
            console.log(res.data);
            login(res.data.token, "user");
            navigate("/");
            alert("Signup successful!");
        } catch (err) {
            alert("Sign up Failed");
        }
    };
    const handleBackClick = () => {
        navigate("/");
    };


    // ✅ CORRECT - JSX as component return
    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center p-4 ">
            <div className="text-white text-6xl ">User Signup</div><br />
            <button 
                onClick={handleBackClick}
                className="self-start float-left text-white hover:text-gray-300 transition-colors duration-200 text-lg"
            >
                ← Back to Home
            </button>
            
            <input className="text-black hover:border-2 hover:border-white" placeholder="Firstname" value={firstname} onChange={(e)=> setFirstname(e.target.value)}/>
            
            <input className="text-black hover:border-2 hover:border-white" placeholder="Lastname" value={lastname} onChange={(e)=> setLastname(e.target.value)}/>
            <br />
            

            <input className="text-black hover:border-2 hover:border-white"
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
            />
            <input className="text-black hover:border-2 hover:border-white"
                placeholder="Password" 
                type="password"
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                
            />

            <br />
            <button className="border-2 border-white hover:bg-white hover:text-purple-600" type="submit">Sign Up</button>
       

             </form>
    );
};

export default UserSignup;