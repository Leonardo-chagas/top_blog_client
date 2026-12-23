import { useState, useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import axios from 'axios'
import Home from './components/Home.tsx'
import Login from './components/Login.tsx'
import Signup from './components/Signup.tsx'
import PostSelection from './components/PostSelection.tsx'
import Post from './components/Post.tsx'
import './css/styles.css'
import type { RefreshData } from './types.ts'

function App() {
  const [accessToken, setAccessToken] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if(accessToken == ''){
      axios.get(apiUrl + 'refresh', {
        withCredentials: true
      }).then(
        response => {
          const apiInfo: RefreshData = JSON.parse(response.data);
          //console.log('Success: ', response.data)
          console.log(apiInfo.token);
          addToken(apiInfo.token)
          setUsername(localStorage.getItem('username')!);
        }
      ).catch(error => {
        console.log(error);
      })
    }
  }, []);

  const addToken = (token:string) => {
    setAccessToken(token);
    console.log(token)
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  const addUsername = (username:string) => {
    setUsername(username);
  }

  const removeUser = () => {
    setAccessToken("");
    setUsername("");
  }

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Home username={username} accessToken={accessToken} removeUser={removeUser}/>
    },
    {
      path: 'login',
      element: <Login addToken={addToken} addUsername={addUsername}/>
    },
    {
      path: 'signup',
      element: <Signup addToken={addToken} addUsername={addUsername}/>
    },
    {
      path: 'category/:id',
      element: <PostSelection username={username} accessToken={accessToken} removeUser={removeUser}/>
    },
    {
      path: 'post/:id',
      element: <Post username={username} addToken={() => addToken} accessToken={accessToken} removeUser={removeUser}/>
    },
  ])

  return (
    <div className='min-h-screen bg-linear-to-t from-slate-50 to-purple-300 font-mono'>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
