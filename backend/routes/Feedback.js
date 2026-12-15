const express=require('express');
const router=express.Router();
const Feedback=require('../models/Feedback');
// Fetch All feedback
router.get('/',async(req,res)=>{
    try{
        const feedback=await Feedback.find();
        res.json(feedback);
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});
// Get-Fetch feedback by ID
router.get('/:id',async(req,res)=>{
    try{
        const feedback=await Feedback.findById(req.params.id);
        if(!feedback){
            return res.status(404).json({
                message:'Feedback not found'
            });
        }
        res.json(feedback);

    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});
// Post-Add new Feedback
router.post('/',async(req,res)=>{
    try{
        const newFeedback=new Feedback({
            text:req.body.text,
            rating:req.body.rating
        });
        const savedFeedback=await newFeedback.save();
        res.status(201).json(savedFeedback);
        }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});
// Put-updating the feedback
router.put('/:id',async(req,res)=>{
    try {
        const updatedFeedback=await Feedback.findByIdAndUpdate(
            req.params.id,
            {
                text:req.body.text,
                rating:req.body.rating
            },{
                new:true,runValidators:true
            }
        );
        if(!updatedFeedback){
            return res.status(404).json({
                message:'Feedback not found'
            });
        }
        res.json(updatedFeedback);
    }
    catch(error){
        res.status(500).json({
            message:error.message
        });
    }
});
// Delete-delete feedback
router.delete('/:id',async(req,res)=>{
    try{
        const deletedFeedback=await Feedback.findByIdAndDelete(req.params.id);
        if(!deletedFeedback){
            return res.status(404).json({
                message:'Feedback not found'
            });
        }
        res.json({
            message:'Feedback deleted successfully',
            deletedFeedback
        });
       }catch(error){
        res.status(500).json({
            message:error.message
        });
       }
});
module.exports=router;