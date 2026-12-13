import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { getLocalStrage, setLocalStrage } from "./utils/LocalStorage";
import { AuthContext } from "./context/AuthProvider";



const App = () => {

const authData=useContext(AuthContext);

const [User, setUser] = useState(null);
const [loggedInUser, setloggedInUser] = useState(null)

useEffect(() => {
    setLocalStrage();
  },[])

  // loggedInUser.role=='admin'
  // || loggedInUser.role=='employee'


  const handleLogin = (email, password) => {
    
    if (authData.Admin.some((e)=>email==e.email && password==e.password)) {
      setUser("admin");
      // localStorage.setItem("loggedinUser",JSON.stringify({role:'admin'}))

    } 
    else if (authData.Employee.some((e)=>email==e.email && password==e.password)) {
      const emp=authData.Employee.find((e)=>email==e.email && password==e.password)
          if(emp){
          setUser("employee");
          setloggedInUser(emp);
          // localStorage.setItem("loggedinUser",JSON.stringify({role:'employee'}))
          }
    } else {
      alert("Invalid Credentials");
    }
  };


  return (
    <>
      {!User ? <Login handleLogin={handleLogin} /> : ''}
      {User =="admin"? ( <AdminDashboard />) : User == "employee" ? ( <EmployeeDashboard data={loggedInUser} />) :''}

    </>
  );
};

export default App;
