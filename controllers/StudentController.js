const db= require("../utils/db-connection");

const addStudent = (req,res)=>{
    const {name,email,age} = req.body;
    const addQuery = `insert into Students(name,email,age) values(?,?,?)`;
    db.execute(addQuery,[name,email,age],(err)=>{
        if(err){
            res.status(500).send(err.message);
            db.end();
            return;
        }
        res.send("User with name" +name+"is added successfully");
    });
}

const getAllStudents = (req,res)=>{
    
    const getQuery = `select name,email,age from Students`;
    db.execute(getQuery,(err,result)=>{
        if(err){
            res.status(500).send(err.message);
            db.end();
            return;
        }
        res.send(result);

    })

}

const getStudentById = (req,res)=>{
   
    const {id} = req.params;
    const getQuery = `select name,email,age from Students where id=?`;
    db.execute(getQuery,[id],(err,result)=>{
        if(err){
            res.status(500).send(err.message);
            db.end();
            return;
        }
        if(result.length===0){
            res.status(404).send("Student not found");
            return;
        }
        res.status(200).send(result);

    })

}

const updateStudent = (req,res)=>{
    const {id} = req.params;
    const {name,email} = req.body;
    const updateQuery = `update Students set name=?,email=? where id=?`;
    db.execute(updateQuery,[name,email,id],(err,result)=>{
        if(err){
            res.status(500).send(err.message);
            db.end();
            return;
        }
        if(result.affectedRows===0){
            res.status(404).send("Student not found");
            return;
        }
        res.status(200).send("Student updated successfully");

    })
}

const deleteStudent = (req,res)=>{
    const {id} = req.params;
    const deleteQuery = `delete from Students where id=?`;
    db.execute(deleteQuery,[id],(err,result)=>{
        if(err){
            res.status(500).send(err.message);
            db.end();
            return;
        }
        if(result.affectedRows===0){
            res.status(404).send("Student not found");
            return;
        }
        res.status(200).send("Student Deleted successfully");

    })
}

module.exports = {
    addStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
}