const Task=
require("../models/Task");

exports.getTasks=
async(req,res)=>{

try{

const tasks=
await Task.find();

res.json(tasks);

}

catch(err){

res.status(500)
.json(err);

}

};


exports.createTask=
async(req,res)=>{

try{

const task=
await Task.create(
req.body
);

res.status(201)
.json(task);

}

catch(err){

res.status(500)
.json(err);

}

};

exports.deleteTask=async(req,res)=>{

try{

await Task.findByIdAndDelete(
req.params.id
);

res.json({
message:"Deleted"
});

}
catch(err){

res.status(500)
.json(err);

}

};


exports.updateTask=async(req,res)=>{

try{

const task=
await Task.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);

res.json(task);

}
catch(err){

res.status(500)
.json(err)

}

};