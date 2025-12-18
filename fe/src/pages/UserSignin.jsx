import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { useAuth } from "../AuthContext";
import "../index.css";

const UserSignin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log(email, password);
            const res = await api.post("/user/signin", { email, password });
            console.log(res.data);
            login(res.data.token, "user");
            navigate("/");
            alert("Signin successful!");
        } catch (err) {
            alert("Sign in Failed - Incorrect credentials");
        }
    };
    const handleBackClick = () => {
        navigate("/");
    };


    return (
        <form onSubmit={handleSubmit} className="flex flex-col items-center justify-center p-4 ">
            <div className="text-white text-6xl mt-4">User Signin</div><br />
            <button 
                onClick={handleBackClick}
                className="self-start float-left text-white hover:text-gray-300 transition-colors duration-200 text-lg"
            >
                ← Back to Home
            </button>
            
            <input className="text-black hover:border-2 "
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <input className="text-black hover:border-2 "
                placeholder="Password" 
                type="password"
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
            />

            <br />
            <button className="border-2 border-white hover:bg-white hover:text-purple-600" type="submit" >Sign In</button>
        </form>
    );
};

export default UserSignin;