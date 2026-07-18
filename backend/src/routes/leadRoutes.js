const express = require("express");
const router = express.Router();

const Lead = require("../models/Lead");

// CREATE LEAD
router.post("/", async (req,res)=>{

try{

const lead = await Lead.create({

name:req.body.name,

phone:req.body.phone,

email:req.body.email,

property:req.body.property,

status:req.body.status || "New",

notes:req.body.notes,

followUp:req.body.followUp,

assignedTo:req.body.assignedTo,

agencyCode:req.body.agencyCode

});

res.json(lead);

}catch(error){

res.status(500).json({
message:error.message
});

}

});



// GET LEADS

router.get("/", async(req,res)=>{

try{

const { agencyCode } = req.query;

let leads;

if(agencyCode){

leads = await Lead.find({
agencyCode:agencyCode
});

}else{

leads = await Lead.find();

}

res.json(leads);

}catch(error){

res.status(500).json({
message:error.message
});

}

});



// GET SINGLE LEAD

router.get("/:id", async(req,res)=>{

try{

const lead = await Lead.findById(
req.params.id
);

if(!lead){

return res.status(404).json({
message:"Lead not found"
});

}

res.json(lead);

}catch(error){

res.status(500).json({
message:error.message
});

}

});



// UPDATE LEAD

router.put("/:id", async(req,res)=>{

try{

const lead =
await Lead.findByIdAndUpdate(

req.params.id,

req.body,

{
new:true
}

);

res.json(lead);

}catch(error){

res.status(500).json({
message:error.message
});

}

});



// DELETE LEAD

router.delete("/:id",async(req,res)=>{

try{

await Lead.findByIdAndDelete(
req.params.id
);

res.json({
message:"Lead Deleted"
});

}catch(error){

res.status(500).json({
message:error.message
});

}

});

module.exports = router;