import React from 'react'
import { Navigate, Outlet } from 'react-router'
import useAuth from '../hooks/useAuth'

export default function AuthMiddleware() {

    const { isAuthenticated } = useAuth()

    if(!isAuthenticated){
        return <Navigate to='/login'/>
    }
    else {
        return <Outlet/>
    }
}
