// server start.
require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')
const logger = require('./src/utils/logger')

connectDB()

app.listen(3000, () => {
    logger.info('Server is running on port 3000');
    
})