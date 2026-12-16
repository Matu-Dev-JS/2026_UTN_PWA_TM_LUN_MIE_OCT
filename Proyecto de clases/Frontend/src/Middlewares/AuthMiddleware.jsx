import React from 'react'
import { Navigate, Outlet } from 'react-router'

export default function AuthMiddleware() {

    const access_token = localStorage.getItem('access_token')
    if(!access_token){
        return <Navigate to='/login'/>
    }
    else {
        return <Outlet/>
    }
}
