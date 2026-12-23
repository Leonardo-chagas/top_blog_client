import { useParams } from "react-router";
import { useEffect, useState } from "react";
import Header from "./Header";
import Comments from "./Comments";
import axios, { type AxiosInstance, type AxiosResponse } from "axios";
import createAuthRefresh from "axios-auth-refresh";
import type { CategoryData, PostData, CommentData, TokenData, RefreshData } from "../types";

type PostProps = {
    username: string,
    addToken: (token:string)=>void,
    accessToken: string,
    removeUser: ()=>void
}

function Post({username, addToken, accessToken, removeUser}:PostProps){
    const [categories, setCategories] = useState<CategoryData[]>([]);
    const [post, setPost] = useState<PostData>();
    const [comments, setComments] = useState<CommentData[]>([]);
    const [showForm, setShowForm] = useState(true);
    const [text, setText] = useState('');
    const {id} = useParams();
    const apiUrl = import.meta.env.VITE_API_URL
    const user = username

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
            addToken(apiInfo.token)
            accessToken = apiInfo.token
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

    useEffect(() => {
        Promise.all([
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
        }),
        axios.get(apiUrl + 'posts/view/' + id).then(
            response => {
                const apiInfo = response.data;
                const parsedData : PostData = JSON.parse(apiInfo)
                setPost(parsedData);
            }
        ).catch(error => {
            console.log(error);
        }),
        axios.get(apiUrl + 'comments/' + id).then(
            response => {
                const apiInfo = response.data;
                const parsedData = JSON.parse(apiInfo)
                let data : CommentData[] = []

                parsedData.forEach((comment:CommentData) => {
                    data.push({id: comment.id, text: comment.text, username: comment.username});
                })
                setComments(data);
            }
        )
        ])
    }, [id])

    const onTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setText(e.currentTarget.value);
    }

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        await apiClient.post("comments/" + id?.toString() + '/' + localStorage.getItem('userId'), {
            text: text,
            username: localStorage.getItem('username')
        }, {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        }).then(
            response => {
                console.log('success: ', response.data);
                setText('');
            }
        ).catch(async error => {
            console.log(error);
            //if(axios.isAxiosError(error)){
            //    const config = error.config;
            //    if(error.response?.status == 401 && error.response?.data == 'Unauthorized'){
            //        await axios.get<TokenData>(apiUrl + 'refresh').then(
            //        response => {
            //        const apiInfo = response.data;
            //        console.log('Success: ', response.data)
            //        addToken(apiInfo.token)
            //        accessToken = apiInfo.token;

            //        config!.headers.Authorization = `Bearer ${accessToken}`;
                    
            //        }
            //    ).catch(error => {
            //        console.log(error);
            //    })
             //   }
        })
    }

    return(
        <div>
            <Header categories={categories} username={username} accessToken={accessToken} removeUser={removeUser}/>
            <div className="flex flex-col gap-2 bg-slate-50 rounded-md mx-20 py-2 min-h-screen">
                <h1>{post?.title}</h1>
                <p>{post?.text}</p>
            
            {showForm ? 
            <form onSubmit={handleSubmit} className="flex flex-col bg-purple-500 p-3 justify-center items-center gap-2">
                <textarea value={text} onChange={onTextChange} className="bg-white max-w-2xl rounded-md"></textarea>
                <button type="submit" className="bg-slate-50 px-2 rounded-md hover:bg-amber-300 hover:cursor-pointer text-black">Post Comment</button>
            </form> :
            <button onClick={() => setShowForm(true)}>Comment</button>}
            <Comments comments={comments}/>
            </div>
        </div>
    );
}

export default Post;