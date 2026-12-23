import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import Header from "./Header";
import axios from "axios";
import type { PostData, CategoryData } from "../types";

type PostSelectionProps = {
    username: string,
    accessToken: string,
    removeUser: ()=>void
}

function PostSelection({username, accessToken, removeUser}:PostSelectionProps){
    const [posts, setPosts] = useState<PostData[]>([]);
    const [postsToShow, setPostsToShow] = useState<PostData[]>([]);
    const [categories, setCategories] = useState<CategoryData[]>([]);
    const {id} = useParams();
    const navigate = useNavigate();
    const apiUrl = import.meta.env.VITE_API_URL;

    const postsPerPage = 2
    const pages = Math.ceil(posts.length/postsPerPage);
    const result = []

    const switchPage = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        const page = parseInt(e.currentTarget.value);
        setPostsToShow(posts.slice(page*postsPerPage, page*postsPerPage + postsPerPage))
    }

    for(let i = 0; i < pages; i++){
        result.push(
            <button onClick={switchPage} value={i} className="rounded-md border px-1 hover:cursor-pointer hover:bg-amber-300 text-black ">{i+1}</button>
        )
    }

    useEffect(() => {
        Promise.all([
        axios.get(apiUrl + 'posts/' + id).then(
            response => {
                const apiInfo = response.data;
                const parsedData = JSON.parse(apiInfo);
                let data : PostData[] = []

                parsedData.forEach((post:PostData) => {
                    data.push({id: post.id, title: post.title, text: post.text});
                })
                setPosts(data);
                setPostsToShow(data.slice(0, postsPerPage))
            }
        ).catch(error => {
            console.log(error)
        }),
        axios.get(apiUrl + 'categories').then(
            response => {
                const apiInfo = response.data;
                const parsedData = JSON.parse(apiInfo)
                let data : CategoryData[] = []
                
                parsedData.forEach((category:CategoryData) => {
                    data.push({id: category.id, category: category.category})
                })

                console.log(data)
                setCategories(data);
            }
        ).catch(error => {
            console.log(error);
        })
        ])
    }, [id])

    const selectPost = (id:string) => {
        navigate('/post/' + id);
    }

    return(
        <main>
            <Header categories={categories} username={username} accessToken={accessToken} removeUser={removeUser}/>
            <div className="flex flex-col gap-2 bg-slate-50 rounded-md mx-20 py-2 min-h-screen">
                <div className="flex justify-start gap-1 mx-2">{result}</div>
                {
                postsToShow.map((post, index) => (
                    <div onClick={() => selectPost(post.id.toString())} className="mx-20 outline-1 outline-black rounded-md hover:cursor-pointer hover:bg-amber-300">
                        <h2 key={index} className="text-start">{post.title}</h2>
                        <p key={index} className="text-start">{post.text}</p>
                    </div>
                ))
                }
            </div>
        </main>
    );
}

export default PostSelection;