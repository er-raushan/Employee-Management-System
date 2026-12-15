import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {


  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
        
         <Header name={props.data.name} changeUser={props.changeUser}/>
          <TaskListNumber data={props.data} />
         <TaskList allTask={props.data.tasks} /> 
        
        </div>
  )
}

export default EmployeeDashboard