// create server
const express = require('express');
const app = express()
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/auth.routes')
const foodRoutes = require('./routes/food.routes')
const foodPartnerRoutes = require('./routes/foodpartner.routes')
const cors = require('cors')

// origin http://localhost:3000: Ye batata hai ke frontend (React app) kaunse domain se request bhej sakta hai
// Yahan hum keh rahe hain: “sirf localhost:3000 se aane wali requests allowed hain.”
// credentials: true: Ye allow karta hai ke cookies, tokens, ya authorization headers request ke sath bheje ja sakein.
// Allow the incoming request's origin (reflect) and support cookies/authentication.
// Using `origin: true` makes CORS reflect the request origin, which is handy during
// development when the frontend dev server port may differ (e.g. Vite uses 5173).
app.use(cors({
    origin: true,
    credentials: true,
}))


app.use(express.json())
app.use(cookieParser())


app.get('/', (req, res) => {
    res.json({
        message: 'hello'
    })
})

app.use('/api/auth', authRoutes)
app.use('/api/food', foodRoutes)
app.use('/api/foodpartner', foodPartnerRoutes)

module.exports = app