const express = require('express')

const app =  express();

const multer = require('multer');

const uploadFile = require('./services/storage.service');

const upload = multer({storage: multer.memoryStorage()});

const PostModel = require('./models/post.model.js');


/* app.post('/create-post', upload.single('image'), async (req, res) => {
    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile.uploadFile(req.file.buffer);

    const post = await PostModel.create({
        image: result.url,
        caption: req.body.caption,
    });

    return res.status(201).json({
        message: 'Post created successfully',
        post: post,
    });
});
*/

app.post('/create-post', upload.single('image'), async (req, res) => {
    console.log(req.body);
    console.log(req.file);

    const result = await uploadFile.uploadFile(req.file.buffer);

    const post = await PostModel.create({
        image: result.url,
        caption: req.body.caption,
    });

    return res.status(201).json({
        message: 'Post created successfully',
        post: post,
    });
});

module.exports = app;




module.exports = app;


