const mysql=require("mysql2")

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"sql_crud"
})


db.connect((err)=>{
    if(err){
        console.log(err)
    }else{
        console.log('sql connected')
    }
})

module.exports=db