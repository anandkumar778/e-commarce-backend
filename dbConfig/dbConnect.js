const mongoose=require('mongoose')
const DbConnect=async()=>{
    const con= await mongoose.connect(process.env.DATA_BASE);
    if(con){
        console.log('Database is connected!!!');  
    }
    }

    module.exports=DbConnect