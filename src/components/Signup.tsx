import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import type { TokenData } from "../types";

type SignupProps = {
    addToken: (token:string)=>void,
    addUsername: (username:string)=>void
}

function Signup({addToken, addUsername}:SignupProps){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const apiUrl = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const onUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUsername(e.currentTarget.value);
    }

    const onPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.currentTarget.value);
    }

    const onConfirmChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setConfirm(e.currentTarget.value);
    }

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        await axios.post(apiUrl + 'users', {
            username: username,
            password: password
        }).then(
            response => {
                console.log('Success: ', response.data)
            }
        ).catch(error => {
            console.log(error)
        })

        axios.post<TokenData>(apiUrl + 'login', {
            username: username,
            password: password
        }).then(
            response => {
                const apiInfo = response.data;
                console.log('Success: ', response.data)
                addToken(apiInfo.token);
                addUsername(username);
                localStorage.setItem("username", username);
                localStorage.setItem("userId", apiInfo.userId);
                navigate('/');
            }
        ).catch(error => {
            console.log(error)
        })
    }
    
    return(
        <main className="flex items-center min-h-screen justify-center font-mono bg-linear-to-t from-gray-100 to-purple-400">
            <form onSubmit={handleSubmit} className="bg-purple-600 flex flex-col text-white rounded-md p-4 gap-2 outline-1 outline-black shadow-lg shadow-purple-600/50
            min-h-64">

                <h3 className="pb-10 text-3xl">Sign Up</h3>
                <Link className="text-amber-300 underline decoration-solid hover:text-amber-200 text-small text-start" to={'/login'}>Already have an account?</Link>

                <div className="flex place-items-start">
                    <Link to={'/'}>Go back</Link>
                </div>

                <div className="flex flex-col items-start">
                <label htmlFor="username">Username</label>
                <input type="text" name="username" id="username" value={username} onChange={onUsernameChange} className="bg-white rounded-sm text-black px-1"></input>

                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" value={password} onChange={onPasswordChange} className="bg-white rounded-sm text-black px-1"></input>

                <label htmlFor="confirm">Confirm Password</label>
                <input type="password" name="confirm" id="confirm" value={confirm} onChange={onConfirmChange} className="bg-white rounded-sm text-black px-1"></input>
                </div>

                <button type="submit" className="bg-white text-black rounded-md hover:bg-amber-300 hover:cursor-pointer shadow-lg shadow-white/50 hover:shadow-amber-300/50">Signup</button>
            </form>
        </main>
    );
}

export default Signup;