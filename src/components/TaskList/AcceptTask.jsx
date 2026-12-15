import React from "react";


const AcceptTask = ({forbgcolor,task}) => {
 

  return (
    <div
      style={{ backgroundColor: forbgcolor() }}
      className="h-full w-75 shrink-0 rounded-xl p-5 flex flex-col justify-between "
    >
      <div className="flex justify-between">
        <h3 className="bg-red-600 px-2 rounded-lg">{task.category}</h3>
        <h4 className="text-white text-sm">{task.taskDate}</h4>
      </div>
      <div className="grow">
      <h2 className="text-2xl mt-6 font-semibold">{task.taskTitle}</h2>
      <p className="mt-2 text-sm">{task.taskDescription}</p>
</div>
      <div className="flex justify-between w-full">
        <button className="bg-yellow-600 py-1 px-2 rounded text-sm">Mark as Completed</button>

        <button className="bg-red-600 py-1 px-2 rounded text-sm">Mark as Failed</button>


      </div>
    </div>
    
  );
};

export default AcceptTask;
