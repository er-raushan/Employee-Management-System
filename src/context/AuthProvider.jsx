import React, { createContext, useEffect, useState } from 'react'
import { getLocalStrage,setLocalStrage } from '../utils/LocalStorage';

export const AuthContext=createContext();

function randomColor() {
  let bgColor = "#";
  for (let i = 1; i <= 6; i++) {
    bgColor = bgColor + parseInt(Math.random() * 10);
  }
  return bgColor;
}
const AuthProvider = ({children}) => {

  const [userData, setuserData] = useState(null)

    useEffect(()=>{
        setLocalStrage();
        const {Employee,Admin}={...getLocalStrage()}
         setuserData({Employee,Admin,randomColor});
    },[])

  return (
    <>

    <AuthContext.Provider value={{userData,setuserData}} >
            {children}
    </AuthContext.Provider>
    
    
    </>
  )
}

export default AuthProvider