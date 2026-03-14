const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.json());
app.use(cors());

app.use(express.static(path.join(__dirname, "public")));

mongoose.connect("mongodb://127.0.0.1:27017/toolLibrary")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const toolSchema = new mongoose.Schema({
    name:String,
    description:String,
    owner:String
});

const Tool = mongoose.model("Tool",toolSchema);


// Add Tool
app.post("/addTool",async(req,res)=>{

    const tool = new Tool(req.body);
    await tool.save();

    res.send("Tool Added");

});


// Get Tools
app.get("/getTools",async(req,res)=>{

    const tools = await Tool.find();
    res.json(tools);

});


// Delete Tool
app.delete("/deleteTool/:id",async(req,res)=>{

    await Tool.findByIdAndDelete(req.params.id);
    res.send("Tool Deleted");

});


// Update Tool
app.put("/updateTool/:id",async(req,res)=>{

    await Tool.findByIdAndUpdate(req.params.id,req.body);
    res.send("Tool Updated");

});


app.listen(3000,()=>{

    console.log("Server running on http://localhost:3000");

});