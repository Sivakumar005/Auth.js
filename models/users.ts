import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    firstname:{type:String,required:true},
    lastname:{type:String, required :true},
    email:{type:String,required:true},
    password:{type:String,select:false},
    role:{type:String,default:"user"},
    authProviderId:{type:String },

})

// Reuse model if it was already compiled (avoids OverwriteModelError in dev/hot reload)
export const User = mongoose.models?.User || mongoose.model("User", userSchema);