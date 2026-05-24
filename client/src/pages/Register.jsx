import {useState} from "react";
import API from "../api/api";

function Register(){

const[name,setName]=
useState("");

const[email,setEmail]=
useState("");

const[password,setPassword]=
useState("");

const submit=
async()=>{
console.log("Register Clicked");
try{
await API.post(
"/auth/register",
{
name,
email,
password
}
);

alert(
"Registered"
)

}
catch(err){
    console.log(err);
}
}
return(

<div className="p-10">

<h1 className="text-3xl">

Register

</h1>

<input
placeholder="name"
className="border p-2 block"
onChange={(e)=>
setName(e.target.value)
}
/>

<input
placeholder="email"
className="border p-2 block mt-2"
onChange={(e)=>
setEmail(e.target.value)
}
/>

<input
type="password"
placeholder="password"
className="border p-2 block mt-2"
onChange={(e)=>
setPassword(e.target.value)
}
/>

<button
className="bg-blue-600 text-white p-2 mt-4"
onClick={submit}
>

Register

</button>

</div>

)

}

export default Register