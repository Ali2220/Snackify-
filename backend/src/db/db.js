const mongoose = require('mongoose')
const logger = require('../utils/logger')

function connectDB(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        logger.success('MongoDB Connected');
        
    })
    .catch((err) => {
        logger.error(`Error connecting MongoDb ${err}`);
        
    })
}

module.exports = connectDB