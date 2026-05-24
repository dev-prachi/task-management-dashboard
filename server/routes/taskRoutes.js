// const router=require("express").Router();

// const Task=require("../models/Task");

// router.post("/",async(req,res)=>{

// const task=
// await Task.create(req.body);

// res.json(task)

// })

// router.get("/",async(req,res)=>{

// const tasks=
// await Task.find()
// .populate("assignedTo");

// res.json(tasks)

// })

// router.put("/:id",async(req,res)=>{

// const updated=
// await Task.findByIdAndUpdate(
// req.params.id,
// req.body,
// {new:true}
// );

// res.json(updated)

// })

// module.exports=router;

const router=require("express").Router();

const {
getTasks,
createTask,
deleteTask,
updateTask
}=require("../controllers/taskController");

router.get("/",getTasks);

router.post("/",createTask);

router.delete("/:id",deleteTask);

router.put("/:id",updateTask);

module.exports=router;