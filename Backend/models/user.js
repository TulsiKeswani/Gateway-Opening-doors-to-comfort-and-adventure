import mongoose from "mongoose";    
const {Schema} = mongoose;

const userSchema = new Schema({
    name : {
        type : String,
        required :  [true,"name is A required Field"],
        minLength : 2,
        maxLength : 80,
        trim : true
    },

    password:{
        type : String,
        required : [true,"Password is A required Field"],
        minlength: [8,"password must be 8 characters"],   // minimum 6 characters
        maxlength: 128
    },
    
    email: {
        type: String,
        required: true,           // mandatory
        unique: [true, "User already registered with this email"],             // duplicate email allowed nahi
        lowercase: true,          // store lowercase for consistency
        trim: true,               // extra spaces remove
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'] // simple regex validation
    },

    phoneNumber:{
        type: String,
        minlength : 10,
        maxlength: 15,
        trim: true,
        match: [/^\d{10}$/, 'Please enter a valid 10-digit phone number']
    },
    
    image : [{
        url : String,
        filename : String
    }],

    address:{
        street:{
            type : String,
            maxlength : 100
        },

        city : {
            type : String,
            maxlength : 100
        },

        country:{
            type: String,
            required:true
        }
    }
})

const User = mongoose.model("User",userSchema);

export default User;