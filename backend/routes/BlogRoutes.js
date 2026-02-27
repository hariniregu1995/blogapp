const express=require('express');
const router=express.Router();
const blogModel=require('../models/BlogModel');


router.get('/', async (req, res) => {
  const blogs = await blogModel.find();
  res.json(blogs);
});

router.post('/add', async (req, res) => {
  const newBlog = new blogModel(req.body);  
    await newBlog.save();
    res.json(newBlog);
});


module.exports = router;