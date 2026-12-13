import React from "react";
import Header from "../others/Header";

const AdminDashboard = () => {
  return (
    <div className="h-screen w-full">
      <Header />

      <div className=" bg-zinc-900 mt-5 p-10">
        <form className=" w-full p-5 flex justify-between">
          <div className=" w-1/2 flex flex-col justify-between gap-2">
            <div>
              <h3>Task Items</h3>
              <input
                className="border-2 rounded mt-1 w-[75%]  placeholder:px-2"
                type="text"
                placeholder="Make ui design"
              />
            </div>

            <div>
              <h3>Date</h3>
              <input
                className="border-2 mt-1 rounded  w-[75%] "
                type="date"
               
              />
            </div>

            <div>
              <h3>Assign To</h3>
              <input
                className="border-2 mt-1 rounded w-[75%]  placeholder:px-2"
                type="text"
                placeholder="Assign Task to "
              />
            </div>

            <div>
              <h3>Category</h3>
              <input
                type="text"
                placeholder="Describe it "
                className="border-2 rounded w-[75%]  mt-1 placeholder:px-2"
              />
            </div>
          </div>


          <div className="flex flex-col justify-between w-1/2 pl-20 pr-10 ">
            <div className="grow flex flex-col">
              <h3 className="mb-2">Description</h3>
              <input type="text" className=" rounded border-2 w-full grow mb-4"/>
            </div>
            <button className="bg-emerald-800 py-1.5 rounded-lg font-semibold tracking-wider ">
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
