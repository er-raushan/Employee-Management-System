import React, { createContext, useEffect, useState } from 'react'
import { getLocalStrage } from '../utils/LocalStorage';


export const AuthContext=createContext();


const AuthProvider = ({children}) => {

    const [userData, setuserData] = useState(null)
    useEffect(()=>{
         const {Employee,Admin}={...getLocalStrage()}
         setuserData({Employee,Admin});
    },[])

    



  return (
    <>

    <AuthContext.Provider value={userData}>
            {children}
    </AuthContext.Provider>
    
    
    </>
  )
}

export default AuthProvider