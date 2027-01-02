const mangoose = require('mongoose');


async function connectDB() {

        await mangoose.connect("mongodb+srv://sanu-db-user:TqegFnn35h9v3pAc@sanucluster1.udwwjne.mongodb.net/Projrct1")
    

        console.log('Database connected successfully'); 
    }

    module.exports = connectDB; 