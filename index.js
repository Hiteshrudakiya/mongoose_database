const express=require("express");
const mongoose = require("mongoose");
const studentRoute=require("./routes/studentRoute");
const app=express();
const port=80;
app.use(express.json());

mongoose.connect("mongodb+srv://hitesh_db_user:Hitesh96@hitesh.83g8mm9.mongodb.net/Hitesh", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});


app.use("/student",studentRoute);
app.listen(port,()=>{
  console.log(`server is running http://localhost:${port}`);
});