const mongoose=require("mongoose")
const studentSchema = new mongoose.Schema({
    id: Number,
    name: String,
    program: String,
  
});

console.log("MongoDB connected successfully");
module.exports = mongoose.model('Student', studentSchema);
