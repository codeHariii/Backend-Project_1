const dotenv = require('dotenv');
dotenv.config();
const appp = require('./src/app');

const connectDB = require('./src/db/db');   
connectDB();













appp.listen(3000, () => {
    console.log('Server is running on port 3000');
});