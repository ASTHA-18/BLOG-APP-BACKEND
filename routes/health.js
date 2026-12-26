const health=require("../controllers/health.js");
//kya main zinda hoon?
const express=require("express");
const router=express.Router();//parenthesis lgana mt bhulna

router.get('/',health);
module.exports=router;