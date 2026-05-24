import {useState} from "react";
import API from "../api/api";

function AddTaskModal({setReload}){

const [open,setOpen]=useState(false);

const [title,setTitle]=useState("");

const [description,setDescription]=useState("");


async function submit(){

    try{

    await API.post(

    "/tasks",

    {

    title,
    description,
    status:"todo"

    }

    );

    setReload(
    prev=>!prev
    );

    setOpen(false);

    setTitle("");

    setDescription("");

    }
    catch(err){

    console.log(err);

    }

    }

    return(

    <>

    <button

    onClick={()=>

    setOpen(true)

    }

    className="bg-black text-white px-6 py-4 rounded-2xl mb-8">

    + Add Task

    </button>


    {

    open && (

    <div
    className="fixed inset-0 bg-black/40 flexitems-center justify-center">

    <div
    className=" bg-white p-6 rounded-xl w-96">

    <h2
    className="text-2xl font-bold mb-4">

    Add Task

    </h2>


    <input

    value={title}

    onChange={(e)=>

    setTitle(
    e.target.value
    )

    }

    placeholder="Task title"

    className="borderw-full p-3 mb-4"/>


    <textarea

    value={description}

    onChange={(e)=>

    setDescription(e.target.value)

    }

    placeholder="Description"

    className="borderw-full p-3 mb-4"/>


    <div className="flex gap-3">

    <button

    onClick={submit}

    className=" bg-green-500 text-white px-4py-2 rounded ">

    Save

    </button>


    <button onClick={()=>setOpen(false)}

    className="bg-gray-500 text-white px-4 py-2 rounded ">

    Cancel

    </button>

    </div>

    </div>

    </div>

    )

    }

</>

 )

}

export default AddTaskModal;