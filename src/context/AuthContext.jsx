import React, { createContext } from 'react'

export const AuthData= createContext();

const AuthContext = (props) => {

  return ( 
    <div>{props.children}</div>

   
   )
}

export default AuthContext