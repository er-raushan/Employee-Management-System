import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({data}) => {
  console.log(data)

  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
        
         <Header name={data.name}/>
          <TaskListNumber  />
         <TaskList allTask={data.tasks} /> 
        
        </div>
  )
}

export default EmployeeDashboard