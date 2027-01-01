const mongoose=require("mongoose");

// Defines the blueprint (fields, types, validation rules) for the ODM layer.
const userschema=new mongoose.Schema({
name:{
    required:true,
    // required:Rejects missing/undefined/null values on create/save.
    type:String,
    trim:true,
    //Strips leading and trailing whitespace before length/regex checks run.
    minlength:4,
    // Mongoose strips leading/trailing spaces before running minlength, so "    " becomes "" (length 0 → rejected).
    maxlength:50,
    validate: [{
    validator: (value) => !/\d/.test(value),
    message: "Name cannot contain numbers"
    }
    ]
},

email:{
    unique:true,
    //unique: true sits inside the field object as shorthand to instruct MongoDB (not Mongoose's validate() step) to build a unique index on that collection field, so duplicates fail at write time with E11000 (err.code === 11000).real enforcemnet happens in mongoDB unique index
    required:true,
    type:String,
    trim:true,
    lowercase:true,
    //lowercase:Normalizes casing automatically (super common on email before saving
},
passwordHash: {
    type: String,
    select: false, // omitted by default on find(), findById(), and populate()
  }

});
module.exports=mongoose.model("User",userschema);
// Registers "User" in Mongoose's model registry (mongoose.models) and returns the Model.

console.log(mongoose.models);
console.log(mongoose.modelNames);

//A validator is just a gatekeeper that checks a field's value before Mongoose lets it through (usually on .save(), .create(), or .validate()). If the check fails, Mongoose throws a ValidationError.

// unique: true sits inside the field object as shorthand to instruct MongoDB (not Mongoose's validate() step) to build a unique index on that collection field, so duplicates fail at write time with E11000 (err.code === 11000).

// Schema declaration: Mongoose records unique: true as an index definition, not a validate() rule.

// Startup / index creation: Mongoose sends createIndexes so MongoDB builds a unique index on the field.

// Document casting & validation: User.create() / doc.save() casts types and runs schema validators (unique is skipped here).

// Write & index lookup: MongoDB checks the unique index when inserting/updating.

// Collision & error: Duplicates abort the write with E11000 duplicate key error (err.code === 11000), not a Mongoose ValidationError.