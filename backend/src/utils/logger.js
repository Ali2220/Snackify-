const color = require('colors')

const logger = {
    success: (msg) => console.log(`${msg}`.green),
    info: (msg) => console.log(`${msg}`.blue),
    warn: (msg) => console.log(`${msg}`.yellow),
    error: (msg) => console.log(`${msg}`.red),
}

module.exports = logger