import React from "react";

const TaskListNumber = ({data}) => {
 
  return (
    <div className="flex mt-10 justify-between gap-5 nowrap">
      <div className="px-10 flex flex-col gap-3 items-center py-6 bg-yellow-400 rounded-xl grow">
        <h2 className="text-3xl font-semibold">{data.taskCounts.active}</h2>
        
        <h3 className="text-xl font-medium">Accepted Task</h3>
      </div>

      <div className="px-10 py-6 flex flex-col gap-3 items-center bg-blue-700 rounded-xl grow">
        <h2 className="text-3xl font-semibold">{data.taskCounts.newTask}</h2>
        <h3 className="text-xl font-medium whitespace-nowrap">New Task</h3>
      </div>
      

      <div className="px-10 grow py-6 flex flex-col gap-3 items-center bg-green-700 rounded-xl">
        <h2 className="text-3xl font-semibold">{data.taskCounts.completed}</h2>
        <h3 className="text-xl font-medium">Completed Task</h3>
      </div>

      <div className="px-10 py-6 grow flex flex-col gap-3 items-center bg-red-800 rounded-xl">
        <h2 className="text-3xl font-semibold">{data.taskCounts.failed}</h2>
        <h3 className="text-xl font-medium">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumber;
