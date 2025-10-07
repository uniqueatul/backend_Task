const mongoose = require('mongoose');

const connectDB = async() => {
    try{
        await mongoose.connect('mongodb://localhost:27017/CRUD_OPERATION');

        console.log('mongoDB connected');

    }

    catch(error){
        console.error('Error connecting to mongoDB', error);
        process.exit(1);

    }
};

module.exports = connectDB;
