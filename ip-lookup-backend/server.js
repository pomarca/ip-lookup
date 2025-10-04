require('dotenv').config()
const app = require('./src/app')

const port = process.env.PORT || 5000

app
  .listen(port, '0.0.0.0', () => {
    console.log(`Server is listening on port ${port}`)
  })
  .on('error', (err) => {
    console.error('Failed to start server:', err)
    process.exit(1)
  })
