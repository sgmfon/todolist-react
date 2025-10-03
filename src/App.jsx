import{useState, useEffect, use} from 'react'
import './App.css'

function App(){

    const [tasks, setTasks]=useState(()=>{const savedTasks = localStorage.getItem('tasks') 
        return savedTasks ? JSON.parse(savedTasks):[]})/*this helps me store tasks*/
    const [taskInput,setTaskInput]=useState('')/*while this adds new task when typing*/
    const [filter, setFilter] = useState('all')
    const totalTasks=tasks.length
    const completedTasks=tasks.filter(task=>task.completed).length

    useEffect(()=>{localStorage.setItem('tasks',JSON.stringify(tasks))},[tasks])

    const handleAddTask=()=> {     /*This line simply says to add new task*/
        if (taskInput.trim()!==''){   /*is the task input empty, that means the text box ? if no then add task*/
            const newTask= {
                id:Date.now(),
                text:taskInput,
                completed:false
            }
            setTasks([...tasks,newTask]) /*add tasks to array of tasks already exciting*/
            setTaskInput('')/*make the input blank again*/
        }
    }

    const handleDeleteTask= (taskId) => {
        const updatedTasks = tasks.filter(
            task=>task.id !== taskId)
            setTasks(updatedTasks)
    }
   const handleToggleComplete = (taskId) =>{
    const updatedTasks = tasks.map(task => {
        if (task.id === taskId){
            return{...task, completed:!task.completed}
        }
        return task
    })
    setTasks(updatedTasks)
   }
   const getFilteredTasks=()=>{
    if(filter==='all'){
        return tasks
    }
    if (filter==='active'){
        return tasks.filter(task=>!task.completed)
    }
    if(filter==='completed'){
        return tasks.filter(task=>task.completed)
    }
   }

    return(
        <div className='app'>
            <h1>Task Manager</h1>
            <div className='task-counter'>
                <span>Total:{totalTasks}</span>
                <span>Completed:{completedTasks}</span>

            </div>

            <div className='task-input-section'>
                <input type="text"
                placeholder='Enter a new task...'
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)} /*this tells the display of the text input to change*/
                onKeyDown={(e)=> e.key==='Enter' && handleAddTask()} /*add tasks to array of tasks already exciting*/
                />
                <button onClick={handleAddTask}>Add task</button>
            </div>

            <div className='filter-buttons'>
                <button className={filter === 'all'? 'filter-btn active':'filter-btn'}
                onClick={()=>setFilter('all')}
                >
                 All
                </button>
                <button
                className={filter==='active'?'filter-btn active':'filter-btn'}
                onClick={()=>setFilter('active')}
                >Active</button>
                <button className={filter==='completed'?'filter-btn active':'filter-btn'}
                onClick={()=>setFilter('completed')}
                >
                Completed
                </button>

            </div>
           
          <div className='task-list'>
            {
                getFilteredTasks().length === 0 ? (<p>your tasks will appear here</p>):(getFilteredTasks().map(task=>(<div key={task.id}
                    className ='task-item'>
                    <input type="checkbox"
                    checked = {task.completed}
                    onChange ={()=>handleToggleComplete(task.id)}
                     />
                    <span style={{textDecoration:task.completed?'line-through':'none'}}
                    >{task.text} </span>
                    <button className='delete-btn'
                    onClick={()=>handleDeleteTask(task.id)}>
                        🗑️

                    </button>
                    </div>
                )))
            }
          </div>
               
            
        </div>
    )
}

export default App