const express=require('express');
const multer=require('multer');
const uploadFile=require('./services/storage.service');
const PostModel=require('./models/post.model');

const app=express();
app.use(express.json());
const upload=multer({storage:multer.memoryStorage()});

app.post('/create-post', upload.single('image'), async (req,res)=>{
  console.log(req.body);
    console.log(req.file);

    const result=await uploadFile(req.file.buffer);
    const post=new PostModel({
        image:result.url,
        caption:req.body.caption,
    });
    await post.save();
    
    res.status(200).json({message:'Post created successfully',post});
});

app.get('/posts',async (req,res)=>{
    const posts=await PostModel.find();
    res.status(200).json({message:"fetched succesfully",posts});
})
module.exports=app;
