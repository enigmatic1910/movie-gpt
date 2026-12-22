import React from 'react'
import Header from '../components/Header'
import Login from './Login'
import {createBrowserRouter, RouterProvider} from 'react-router'

const Body = () => {
  const router = createBrowserRouter([
    {
      path:'/',
      Component : Login
    }
  ])


  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default Body