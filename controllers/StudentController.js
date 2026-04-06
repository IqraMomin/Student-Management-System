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

module.exports = {addStudent}