// import TaskCard
// from "./TaskCard";

// function KanbanBoard(){

// const tasks=[

// {
// id:1,
// title:"Frontend UI",
// description:"Build login"
// },

// {
// id:2,
// title:"Backend",
// description:"Create API"
// }

// ]

// return(

// <div
// className="
// grid
// grid-cols-3
// gap-5
// "
// >

// <div>

// <h1>

// Todo

// </h1>

// {tasks.map((task)=>
// (
// <TaskCard
// key={task.id}
// task={task.title}
// />

// ))}

// </div>

// <div>

// <h1>

// Progress

// </h1>

// </div>

// <div>

// <h1>

// Done

// </h1>

// </div>

// </div>

// )

// }

// export default KanbanBoard;
import {useState,useEffect} from "react";
import API from "../api/api";
import TaskCard from "./TaskCard";

function KanbanBoard({reload}){

const [tasks,setTasks]=useState([]);

async function fetchTasks(){

try{

const res=
await API.get(
"/tasks"
);

setTasks(
res.data
);

}
catch(err){

console.log(err);

}

}

useEffect(()=>{

fetchTasks();

},[reload]);


return(

<div className="grid grid-cols-3 gap-6 mt-8">

<div className="bg-white p-4 rounded-xl shadow">

<h1 className="font-bold text-xl mb-4">

Todo

</h1>

{tasks
.filter(task=>task.status==="todo")
.map(task=>(

<TaskCard
key={task._id}
task={task}
/>

))}

</div>


<div className="bg-white p-4 rounded-xl shadow">

<h1 className="font-bold text-xl mb-4">

Progress

</h1>

{tasks
.filter(task=>task.status==="progress")
.map(task=>(

<TaskCard
key={task._id}
task={task}
/>

))}

</div>


<div className="bg-white p-4 rounded-xl shadow">

<h1 className="font-bold text-xl mb-4">

Done

</h1>

{tasks
.filter(task=>task.status==="done")
.map(task=>(

<TaskCard
key={task._id}
task={task}
/>

))}

</div>

</div>

)

}

export default KanbanBoard;