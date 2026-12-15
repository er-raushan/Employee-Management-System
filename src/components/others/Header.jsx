import React from 'react'




const Header = (props) => {

const logOutUser=()=>{
  localStorage.setItem("UserLogin",' ');
  // window.location.reload()
  props.changeUser('')

}

  return (
    <div className='flex justify-between items-end px-3 mt-2'>
        <h1 className='text-2xl font-medium '>Hello, <br />
        <span className='text-3xl font-semibold '>{props.name} 👌</span>  
        </h1>
        <button className='bg-red-500 border-none outline-none text-white px-5 h-10 mt-2 rounded-sm text-lg font-medium' onClick={logOutUser}>Log Out</button>


    </div>
  )
}

export default Header