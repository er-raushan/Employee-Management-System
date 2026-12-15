import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
const {userData}=useContext(AuthContext);
// console.log(authData)



let [User, setUser] = useState(null);
const [loggedInUser, setloggedInUser] = useState(null)
const [adminData, setadminData] = useState('');

useEffect(() => {
    const UserLogin=localStorage.getItem("UserLogin");
    if(UserLogin !==' '){
      const {role,emp}={...JSON.parse(UserLogin)}
      setUser(role)
      if (role === "employee") {
      setloggedInUser(emp);}
      if(role==='admin'){
        setadminData(emp);
      }
    }
    
  },[])


  const handleLogin = (email, password) => {
    
    if (userData.Admin.some((e)=>email===e.email && password===e.password)) {
      const empp=userData.Admin.find((e)=>email===e.email && password===e.password)
      if(empp){
      setUser("admin");
      setadminData(empp);
      localStorage.setItem("UserLogin",JSON.stringify({role:"admin",emp:empp}));
    }
    } 
    else if (userData.Employee.some((e)=>email==e.email && password==e.password)) {
      const emp=userData.Employee.find((e)=>email==e.email && password==e.password)
        
          if(emp){
          localStorage.setItem("UserLogin",JSON.stringify({role:"employee",emp:emp}));
          setUser("employee");
          setloggedInUser(emp);
          
          }
    } else {
      alert("Invalid Credentials");
    }
  };


  return (
    <>
      {!User ? <Login handleLogin={handleLogin} /> : ''}
      {User =="admin"? ( <AdminDashboard changeUser={setUser} data={adminData}/>) : User == "employee" ? ( <EmployeeDashboard changeUser={setUser} data={loggedInUser} />) :''}

    </>
  );
};

export default App;
