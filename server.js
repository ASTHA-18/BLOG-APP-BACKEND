//app (express server )instantiation
const express=require("express");
const app=express();
require("dotenv").config();

const dbconnect=require("./config/db.js");

//error being handled here in case the parsing issue exists when request comes
app.use(express.json());


//fail fast boot sequencing - DB ready hone se pehle port bind nahi karta.
dbconnect().then(()=>{
    app.listen(process.env.PORT,()=>{
        console.error("HI! I AM SERVER BLOG LISTENING ON PORT:",process.env.PORT);
    });
})
.catch((err)=>{
   console.error("DB CONNECTION HAS FAILED",err.message,"\n",err.stack);
   process.exit(1);
});
const healthroute=require("./routes/health.js");
app.use("/health",healthroute);


const readyroute=require("./routes/ready.js");
app.use("/ready",readyroute);


app.get("/",(req,res)=>{
    res.send("HIII THEREEEE THATS MY HOMEPAGE");
})
