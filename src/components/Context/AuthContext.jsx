import React, { createContext, useEffect } from 'react'
import { useState } from 'react'
import { jwtDecode } from "jwt-decode";

export const authContext = createContext()
export default function AuthContextProvider({children}) {
    const [userId, setuserId] = useState(null)
    
    const [userToken, setuserToken] = useState( function() {
        return localStorage.getItem('tkn')
    })

    function setAuthUserToken( tkn ){
        setuserToken(tkn)
    }
    function clearUserToken(){
        setuserToken(null)
    }
    function decodeUserToken(){
        const decodedToken = jwtDecode(userToken)
        setuserId(decodedToken.user)
    }

    useEffect( ()=>{
        if(userToken){
            decodeUserToken()
        }
    } , [userToken ])

  return (
    <>
    
    <authContext.Provider value={ {userToken , setAuthUserToken , clearUserToken , decodeUserToken , userId} }>
        {children}
    </authContext.Provider>
    
    </>
  )
}
