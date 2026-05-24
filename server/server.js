const express=require("express");
const cors=require("cors");
require("dotenv").config();
const mongoose=require("mongoose");

const authRoutes=require("./routes/authRoutes");
const taskRoutes=require("./routes/taskRoutes");

const app=express();

app.use(cors({
    origin:true,
    credentials:true
}));

mongoose.connect(process.env.MONGO_URL)
.then(()=>{console.log("MongoDB connected")})
.catch(err=>{console.log(err)})

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/tasks",taskRoutes);



app.get("/",(req,res)=>{
res.send("Server running");
})

app.listen(5000,()=>{
console.log("Server started")
})

// const taskRoutes=
// require(
// "./routes/taskRoutes"
// );

app.use("/api/tasks",taskRoutes);






