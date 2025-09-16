import mongoose from 'mongooose';

const UserSchema = new mongoose.Schema({
    fullName : {
        type: String,
        required : true,
    },
    userName: {
        type : String,
        required : true,
        unique : true,
    },
    email : {
        type: String,
        required: true,
        unique: true,
    },
    password : {
        type : String,
        required : true,
        minlength : 8,
    },
    profilePic : {
        type : String,
        default : "",
    },
});