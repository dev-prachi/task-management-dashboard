import API from "../api/api";

function TaskCard({task}){

async function deleteTask(){

try{

await API.delete(
`/tasks/${task._id}`
);

window.location.reload();

}
catch(err){

console.log(err);

}

}

async function moveTask(){

let newStatus;

if(task.status==="todo"){

newStatus="progress";

}
else if(task.status==="progress"){

newStatus="done";

}
else{

return;

}

try{

await API.put(

`/tasks/${task._id}`,

{
status:newStatus
}

);

window.location.reload();

}
catch(err){

console.log(err);

}

}

return(

<div className="
bg-gray-50
p-4
rounded-lg
shadow
mb-4
border
">

<h2 className="font-bold text-xl">

{task.title}

</h2>

<p className="text-gray-500 mt-2">

{task.description}

</p>

<div className="flex gap-2 mt-4">

<button
onClick={moveTask}
className="
bg-green-500
text-white
px-3
py-2
rounded
"
>

Move

</button>
<p
className="
text-sm
text-gray-400
mt-3
"
>

Status:

{task.status}

</p>

<button
onClick={deleteTask}
className="
bg-red-500
text-white
px-3
py-2
rounded
"
>

Delete

</button>

</div>

</div>

)

}

export default TaskCard;