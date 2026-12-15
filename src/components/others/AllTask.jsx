import React from "react";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";
import EmployeeShownatAdmin from "./EmployeeShownatAdmin";

const AllTask = () => {
  const {userData} = useContext(AuthContext);

  return (
    <div
     
      className="bg-[#1c1c1c] p-5 rounded mt-5 w-full"
    >


    <div className=" bg-red-400 mb-3 w-full flex justify-between rounded font-semibold">
      <h5 className=" w-1/5  text-xl px-3 py-1">Employee Name</h5>
      <h5 className=" w-1/5 whitespace-nowrap text-center text-xl  py-1">Active</h5>
      <h5 className=" w-1/5 whitespace-nowrap text-center text-xl  py-1">NewTask</h5>
      <h5 className=" w-1/5 whitespace-nowrap text-center text-xl  py-1">Completed</h5>
      <h5 className=" w-1/5 whitespace-nowrap text-center text-xl  py-1">Failed</h5>
    </div>


<div  id="AllTask" className="h-50 overflow-auto w-full">
      {userData.Employee.map((e, idx) => {
        return (
          <EmployeeShownatAdmin key={idx} e={e} bgcolor={userData.randomColor} />
        );
      })}
</div>

    </div>
  );
};

export default AllTask;
