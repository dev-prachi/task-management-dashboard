import {useEffect,useState} from "react";
import API from "../api/api";

function StatsCards(){

const [tasks,setTasks]=useState([]);

useEffect(()=>{

fetchData()

},[])

async function fetchData(){

const res=
await API.get(
"/tasks"
);

setTasks(
res.data
);

}

return(

<div className="grid grid-cols-3 gap-6">

<div className="bg-white p-6 rounded-xl shadow">

<h2>Total Tasks</h2>

<p className="text-3xl font-bold">

{tasks.length}

</p>

</div>

<div className="bg-white p-6 rounded-xl shadow">

<h2>Completed</h2>

<p className="text-3xl font-bold">

{
tasks.filter(
t=>t.status==="done"
).length
}

</p>

</div>

<div className="bg-white p-6 rounded-xl shadow">

<h2>Pending</h2>

<p className="text-3xl font-bold">

{
tasks.filter(
t=>t.status==="todo"
).length
}

</p>

</div>

</div>

)

}

export default StatsCards;