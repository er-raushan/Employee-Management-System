import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";
import { getLocalStrage, setLocalStrage } from "../../utils/LocalStorage";


const CreateTask = () => {

const {userData, setuserData}=useContext(AuthContext)

  const [giveTask, setgiveTask] = useState("");
  const [taskDate, settaskDate] = useState("");
  const [assignTo, setassignTo] = useState("");
  const [category, setcategory] = useState("");
  const [description, setdescription] = useState("");
  const [NewTask, setNewTask] = useState("");
 
  const SubmitCreateTaskHandler = (e) => {
    const data = JSON.parse(localStorage.getItem("employees"));
    e.preventDefault();
    setNewTask({taskTitle:giveTask,taskDescription:description,taskDate:taskDate,category:category,active: false,newTask: true,completed: false,failed: false, });

    if (data.some((nameMatch) => assignTo == nameMatch.name)) {
          data.forEach((emp)=>{
            if(emp.name==assignTo){
              emp.tasks.push(NewTask);
              emp.taskCounts["newTask"]+=1
              console.log(emp);
            }
          })

        localStorage.setItem("employees",JSON.stringify(data))
      console.log(NewTask)
        setuserData(()=>{
          const {Employee, Admin, randomColor}={...userData}
            return {Admin,randomColor,Employee:data}
        })
          console.log(userData.Employee)
      }


    else{
      alert("No Employee of Such Name Found")
    }

    // setgiveTask('')
    // setassignTo('')
    // setdescription('')
    // settaskDate('')
    // setcategory('')
  };

  return (
    <div className=" bg-zinc-900 mt-5 p-10">
      <form
        onSubmit={(e) => {
          SubmitCreateTaskHandler(e);
        }}
        className=" w-full p-5 flex justify-between"
      >
        <div className=" w-1/2 flex flex-col justify-between gap-2">
          <div>
            <h3>Task </h3>
            <input
              className="border-2 rounded mt-1 w-[75%]  placeholder:px-2"
              type="text"
              placeholder="Task to do"
              value={giveTask}
              onChange={(e) => {
                setgiveTask(e.target.value);
              }}
            />
          </div>

          <div>
            <h3>Date</h3>
            <input
              className="border-2 mt-1 rounded  w-[75%] "
              type="date"
              value={taskDate}
              onChange={(e) => {
                settaskDate(e.target.value);
              }}
            />
          </div>

          <div>
            <h3>Assign To</h3>
            <input
              className="border-2 mt-1 rounded w-[75%]  placeholder:px-2"
              type="text"
              placeholder="Assign Task to "
              value={assignTo}
              onChange={(e) => {
                setassignTo(e.target.value);
              }}
            />
          </div>

          <div>
            <h3>Category</h3>
            <input
              type="text"
              placeholder="Describe it "
              className="border-2 rounded w-[75%]  mt-1 placeholder:px-2"
              value={category}
              onChange={(e) => {
                setcategory(e.target.value);
              }}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between w-1/2 pl-20 pr-10 ">
          <div className="grow flex flex-col">
            <h3 className="mb-2">Description</h3>
            <textarea
              className=" rounded border-2 w-full grow mb-4"
              value={description}
              onChange={(e) => {
                setdescription(e.target.value);
              }}
            />
          </div>
          <button className="bg-emerald-800 py-1.5 rounded-lg font-semibold tracking-wider ">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
