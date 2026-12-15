import React from "react";

const EmployeeShownatAdmin = ({e,bgcolor}) => {






    // console.log(bgcolor)
  return (
    <div className="border mb-2 py-1 flex justify-between  rounded w-full
    
    
    ">
      <h5 className="  w-1/5 whitespace-nowrap px-3  text-l">{e.name}</h5>
      <h5 style={{color:"yellow"}} className="  w-1/5 whitespace-nowrap text-center  text-l">{e.taskCounts.active}</h5>
      <h5 style={{color:"blue"}} className=" w-1/5 whitespace-nowrap text-center text-l">{e.taskCounts.newTask}</h5>
      <h5 style={{color:"green"}} className=" w-1/5 whitespace-nowrap text-center text-l">{e.taskCounts.completed}</h5>
      <h5 style={{color:"red"}} className=" w-1/5 whitespace-nowrap text-center text-l">{e.taskCounts.failed}</h5>
    </div>
  );
};

export default EmployeeShownatAdmin;
