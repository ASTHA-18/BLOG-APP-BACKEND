const mongoose =require("mongoose");//for checking readystate for now
const message = {
  0: "disconnected",
  1: "connected",
  2: "connecting",
  3: "disconnecting"
};

function sendto(i,res){
    return res.status(503).json({
            "success":false,
            "message":message[i] ?? "Unknown message"
        })
}

const ready=function(req,res){
    const state =mongoose.connection.readyState;
    if(state===1){
       return res.status(200).json({
            "success":true,
            "message":"connection is established mongoose said"
        })
    }
      else {
        return sendto(state, res);
    }}
    
module.exports=ready;
//context for this is :when we start these we shall maintain these lines in a more better way where we are reducing the duplicacy and the 
//dead code is removed
