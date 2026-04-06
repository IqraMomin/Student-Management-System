const mysql = require('mysql2');
const connection = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Cutesel79*",
    database:"student_management_system"
});

connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Connection Created");
});

const createQuery = `create table IF NOT EXISTS Students(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    age INT
)`

connection.execute(createQuery,(err)=>{
    if(err){
        console.log(err);
        connection.end();
        return;
    }
    console.log("Table Created");
})

module.exports = connection;