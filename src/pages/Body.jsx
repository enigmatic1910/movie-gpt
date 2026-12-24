import React, { useEffect } from 'react'
import Header from '../components/Header'
import Login from './Login'
import {createBrowserRouter, RouterProvider} from 'react-router'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../utils/firebase'
import { useDispatch } from 'react-redux'
import { addUser, removeUser } from '../utils/userSlice'
import Home from './Home'

const Body = () => {

  const dispatch = useDispatch();

  const router = createBrowserRouter([
    {
      path:'/',
      Component : Login
    },
    {
      path:"/home",
      Component: Home
    }
  ])

useEffect(()=>{
  onAuthStateChanged(auth, (user) => {
  if (user) {
    dispatch(addUser({uid : user.uid, email : user.email, displayName:user.displayName}))
    // ...
  } else {
    // User is signed out
    // ...
    dispatch(removeUser())
  }
});
},[])

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default Body