import { Link } from "react-router";
import { useState } from "react";
import '../css/styles.css'
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import type { CategoryData } from "../types";
import axios, { type AxiosInstance, type AxiosResponse } from "axios";
import createAuthRefresh from "axios-auth-refresh";
import type { RefreshData } from "../types";

type HeaderProps = {
    categories: CategoryData[]
    username: string,
    accessToken: string,
    removeUser: ()=>void
}

function Header({categories, username, accessToken, removeUser}:HeaderProps){
    const [openCategories, setOpenCategories] = useState(false);
    const [openUser, setOpenUser] = useState(false);
    const [token, setToken] = useState(accessToken);
    console.log(accessToken.length);
    const apiUrl = import.meta.env.VITE_API_URL

    const apiClient:AxiosInstance = axios.create({
        baseURL: apiUrl,
        headers: { 'Content-Type': 'application/json' }
    })

    const authRefreshLogic = async (failedRequest: any):Promise<AxiosResponse> => {
        try{
            const response = await axios.get(apiUrl + 'refresh', {
        withCredentials: true
      })
            const apiInfo: RefreshData = JSON.parse(response.data)
            setToken(apiInfo.token);
            failedRequest.response.config.headers.Authorization = `Bearer ${accessToken}`;
            console.log('refreshed token');
            return Promise.resolve(response);
        } catch(error){
            console.log(error);
            return Promise.reject(error);
        }
    }

    createAuthRefresh(apiClient, authRefreshLogic, {
            statusCodes: [401],
        })

    const handleToggleCategories = () => {
        setOpenCategories(!openCategories);
    }

    const handleToggleUser = () => {
        setOpenUser(!openUser);
    }

    async function logout(){
        await apiClient.post('logout', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then(
            response => {
                console.log('success: ', response.data);
                removeUser();
            }
        ).catch(async error => {
            console.log(error)
        })
    }

    return(
        <header className="sticky top-0 z-10 bg-purple-600 text-white">
            <div className="max-w-4xl mx-auto p-4 flex justify-between items-center">
                <section className="space-x-8 flex">
                    <Link to={'/'}>Home</Link>
                    <div className="relative">
                        <button type="button" onClick={handleToggleCategories} className="flex justify-center align-middle hover:cursor-pointer">
                            Categories <span className="flex items-center">{openCategories ? <FaChevronUp/> : <FaChevronDown/>}</span>
                        </button>
                        {openCategories && (
                            <div className=" bg-purple-600 absolute left-1/2 -translate-x-1/2 top-12 rounded-md">
                                <ul className="w-56 h-auto shadow-md rounded-md p-1 border text-white">
                                    {categories.map((category, index) => (
                                    <Link className="relative flex items-center gap-2 px-4 py-2 text-sm rounded-md hover:bg-amber-300" to={`/category/${category.id}`} key={index}>{category.category}</Link>
                                ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </section>
                    { accessToken == '' ?
                    <section className="space-x-8">
                    <Link to={'/login'}>Login</Link>
                    <Link to={'/signup'}>Signup</Link>
                    </section> :
                    <section className="space-x-8">
                    <div className="relative">
                        <button type="button" onClick={handleToggleUser} className="flex justify-center align-middle hover:cursor-pointer">
                            {username}
                        </button>
                        {openUser && (
                            <div className=" bg-purple-600 absolute left-1/2 -translate-x-1/2 top-12 rounded-md">
                                <ul className="w-56 h-auto shadow-md rounded-md p-1 border text-white">
                                    <button type="button" onClick={logout} className="relative flex items-center gap-2 px-4 py-2 w-full text-sm rounded-md hover:bg-amber-300">Logout</button>
                                </ul>
                            </div>
                        )}
                    </div>
                    </section>
                    }
            </div>
        </header>
    );
}

export default Header;