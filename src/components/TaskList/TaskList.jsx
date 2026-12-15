import React from "react";
import AcceptTask from "./AcceptTask";
import CompleteTask from "./CompleteTask";
import NewTask from "./NewTask";
import FailedTask from "./FailedTask";

function randomColor() {
  let bgColor = "#";
  for (let i = 1; i <= 6; i++) {
    bgColor = bgColor + parseInt(Math.random() * 10);
  }
  return bgColor;
}
// console.log(randomColor())

const TaskList = ({ allTask }) => {


  return (
    <div
      id="tasklist"
      className=" h-[55%] mt-10 w-full py-5  flex items-center justify-start gap-2 nowrap overflow-x-auto "
    >

{allTask.map((task,idx)=>{
 if(task.active){return <AcceptTask key={idx} forbgcolor={randomColor} task={task} /> }

 if(task.newTask){return <NewTask key={idx} forbgcolor={randomColor} task={task}  />}
 if(task.completed){return  <CompleteTask key={idx}  forbgcolor={randomColor} task={task}  />}
 if(task.failed){return <FailedTask key={idx}  forbgcolor={randomColor} task={task} /> }
})}
    </div>
  );
};

export default TaskList;
