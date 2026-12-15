const mongoose=require('mongoose');
// Create Feedback Schema
const feedbackSchema=new mongoose.Schema({
    text:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        required:true,
        min:1,
        max:10
    }
},{
    timestamps:true
});
// Create Feedback Model
const Feedback=mongoose.model('Feedback',feedbackSchema,'feedbacks');
module.exports=Feedback;