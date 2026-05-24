exports.login=async(req,res)=>{

const {email,password}=req.body;

const user=await User.findOne({email});

if(!user){

return res.status(400)
.json({msg:"Not found"})
}

const isMatch=
await bcrypt.compare(
password,
user.password
);

if(!isMatch){

return res.status(400)
.json({
msg:"Wrong password"
})

}

const token=
jwt.sign(
{id:user._id},
process.env.JWT_SECRET
);

res.json({
token,
user
})

}