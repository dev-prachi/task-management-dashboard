import {useState} from "react";
import API from "../api/api";
import {useNavigate} from "react-router-dom";

function Login(){

const navigate=
useNavigate();

const[email,setEmail]=
useState("");

const[password,setPassword]=
useState("");

const submit=
async()=>{

try{

const res=
await API.post(
"/auth/login",
{
email,
password
}
)

localStorage.setItem(
"token",
res.data.token
)

navigate(
"/dashboard"
)

}

catch(err){

console.log("LOGIN ERROR:",
err.response?.data ||err)

}

}

return(

<div className="bg-gray-200 min-h-screen p-10">

<h1 className="text-4xl font-bold">

Login

</h1>

<input
className="border p-2 block"
placeholder="email"
onChange={(e)=>
setEmail(e.target.value)
}
/>

<input
type="password"
className="border p-2 block mt-3"
placeholder="password"
onChange={(e)=>
setPassword(e.target.value)
}
/>

<button
onClick={submit}
className="bg-black text-white p-2 mt-4"
>

Login

</button>

</div>

)

}

export default Login