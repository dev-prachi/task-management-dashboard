// import Navbar
// from "../components/Navbar"

// import Sidebar
// from "../components/Sidebar"

// import KanbanBoard
// from "../components/KanbanBoard"

// function Dashboard(){

// return(

// <div>

// <Navbar/>

// <div className="flex">

// <Sidebar/>

// <div className="p-5 flex-1">

// <div
// className="
// grid
// grid-cols-3
// gap-4
// mb-8
// "
// >

// <div className="bg-white p-5 shadow">

// Total Tasks

// </div>

// <div className="bg-white p-5 shadow">

// Completed

// </div>

// <div className="bg-white p-5 shadow">

// Pending

// </div>

// </div>

// <KanbanBoard/>

// </div>

// </div>

// </div>

// )

// }

// export default Dashboard
import { useState } from "react";

import Sidebar from "../components/Sidebar";
import StatsCards from "../components/StatsCards";
import KanbanBoard from "../components/KanbanBoard";
import AddTaskModal from "../components/AddTaskModal";

function Dashboard(){

const [reload,setReload]=useState(false);

return(

<div className="flex h-screen bg-gray-100">

<Sidebar/>

<div className="flex-1 p-8">

<StatsCards/>

<AddTaskModal
setReload={setReload}
/>

<KanbanBoard
reload={reload}
/>

</div>

</div>

)

}

export default Dashboard;