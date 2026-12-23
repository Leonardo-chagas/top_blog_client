import { useEffect, useState } from "react";
import axios from "axios";
import Header from "./Header";
import type { CategoryData } from "../types";
import '../css/styles.css'

type HomeProps = {
    username: string,
    accessToken: string,
    removeUser: ()=>void
}

function Home({username, accessToken, removeUser}:HomeProps){
    const [categories, setCategories] = useState<CategoryData[]>([]);
    const apiUrl = import.meta.env.VITE_API_URL

    useEffect(() => {
        axios.get(apiUrl + 'categories').then(
            response => {
                const apiInfo = response.data;
                const parsedData = JSON.parse(apiInfo)
                let data : CategoryData[] = []
                
                //Object.values(apiInfo).forEach((category) => {
                 //   data.push({id: category.id, category: category.category})
                //})
                parsedData.forEach((category:CategoryData) => {
                    data.push({id: category.id, category: category.category})
                })

                console.log(data)
                setCategories(data);
            }
        ).catch(error => {
            console.log(error);
        })
    }, [])

    return(
        <div className="">
            <Header categories={categories} username={username} accessToken={accessToken} removeUser={removeUser}/>
            <main className=" font-bold text-2xl bg-slate-50 rounded-md mx-20 py-2 min-h-screen">
                <h2>Aplicação de blog</h2>
                <p>Bem vindo a aplicação de blog</p>
            </main>
        </div>
    );
}

export default Home;