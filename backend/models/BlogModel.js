const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    name:String,
    description:String,
    author:String
});

module.exports = mongoose.model('blogs', blogSchema);