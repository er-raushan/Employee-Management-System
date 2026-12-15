import React, { use, useContext } from "react";
import Header from "../others/Header";
import CreateTask from "../others/CreateTask";
import AllTask from "../others/AllTask";




const AdminDashboard = (props) => {


  return (
    <div className="h-screen w-full">
      <Header name={props.data.name} changeUser={props.changeUser}/>
      <CreateTask />
      <AllTask  />
      

     
    </div>
  );
};

export default AdminDashboard;
