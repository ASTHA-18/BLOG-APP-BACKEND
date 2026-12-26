const mongoose=require("mongoose");
require("dotenv").config();
//db.js has a work to connect and if fail or pass provide info to the server.js
const dbconnect=async function (){
await mongoose.connect(process.env.DATABASE_URL);
console.log("DB CONNECTED")

}
module.exports=dbconnect;