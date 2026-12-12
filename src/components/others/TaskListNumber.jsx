import React from "react";

const TaskListNumber = () => {
  return (
    <div className="flex mt-10 justify-between gap-5  max-md:flex-wrap lg:flex-nowrap">
      <div className="px-10 py-6 bg-blue-400 rounded-xl grow">
        <h2 className="text-3xl font-semibold">0</h2>
        <h3 className="text-xl font-medium">New TAsk</h3>
      </div>

      <div className="px-10 py-6  bg-green-700 rounded-xl grow">
        <h2 className="text-3xl font-semibold">0</h2>
        <h3 className="text-xl font-medium">New TAsk</h3>
      </div>
      

      <div className="px-10 grow py-6 bg-yellow-400 rounded-xl">
        <h2 className="text-3xl font-semibold">0</h2>
        <h3 className="text-xl font-medium">New TAsk</h3>
      </div>

      <div className="px-10 py-6 grow bg-orange-400 rounded-xl">
        <h2 className="text-3xl font-semibold">0</h2>
        <h3 className="text-xl font-medium">New TAsk</h3>
      </div>
    </div>
  );
};

export default TaskListNumber;
