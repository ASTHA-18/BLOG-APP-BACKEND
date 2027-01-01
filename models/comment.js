const mongoose=require("mongoose");
const commentschema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:false
    },
    blog:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"blog",
        required:true,
    },
    "comment_content":{
        type:String,
        required:true,
        maxlength:500,
        trim:true,
        validate:[{
            validator:(value)=> !/\s{50,}/.test(value),
            message:"spaces in between a lot"
        }
    ]
    }
},{timestamps:true});
module.exports=mongoose.model("comment",commentschema);