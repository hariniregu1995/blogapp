const express=require('express');
const connectDB=require('./db');
const cors=require('cors');
require('dotenv').config();
const PORT=process.env.PORT||3000;
const blogRoutes=require('./routes/BlogRoutes');
const blogModel=require('./models/BlogModel');
const app=express();

app.use(cors());
app.use(express.json());
connectDB();
app.use('/api', blogRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
