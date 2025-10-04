require('dotenv').config()
const cors = require('cors')

const path = require('path')
const express = require('express')
const ipLookup = require('./routes/ipLookupRoute')

const app = express()
app.use(
  cors({
    origin: true,
    credentials: true,
  })
)
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// Health check route
app.get('/health', (req, res) => res.status(200).send('OK'))

// API routes
app.use('/api/ipLookup', ipLookup)

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something went wrong!')
})

module.exports = app
