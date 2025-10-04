const Student = require('../model/studentmodel');
exports.index = (req, res) => {
    Student.find()
    .then((alldata)=>{
        console.log("all data",alldata)
        res.send({Message:"data retrive ",data:alldata})

    })
    .catch((error)=>{
        console.log("error",error)
    });
};

exports.show = (req, res) => {
    Student.findById(req.params.id)
    .then((Student)=>{
        console.log("selected id student",Student)
        res.send({message:"student retrive",data:Student});
    })
     .catch((error)=>{
        console.log("error",error)
    });
};

exports.store = (req, res) => {
    const newStudent = new Student({
        id: req.body.id,
        name: req.body.name,
        program: req.body.program
    });

    newStudent
        .save()
        .then(() => {
            console.log("New student added");
            res.send({ message: "Data stored", data: newStudent });
        })
        .catch((error) => {
            console.log("Error:", error);
            res.status(500).send({ message: "Failed to store data", error });
        });
};

exports.delete = (req, res) => {
    Student.findByIdAndDelete(req.params.id)
    .then(()=>{
        console.log("student deleted")
        res.send({messege:"student deleted"})
    })
     .catch((error)=>{
        console.log("error",error)
    });
};

// Optional update method
exports.update = (req, res) => {
    Student.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then((updatedStudent) => {
          
            console.log("Student updated:", updatedStudent);
            res.send({ data: updatedStudent });
        })
        .catch((error) => {
            console.error("Update error:", error);
            res.status(500).send({ message: "Internal server error" });
        });
};