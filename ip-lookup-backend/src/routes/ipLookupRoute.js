const express = require('express')
const axios = require('axios')
require('dotenv').config()

const router = express.Router()

const BASE_URL = 'https://ipinfo.io'
const TOKEN = process.env.IPINFO_API_TOKEN

// lookup requesting user's IP
router.get('/', async (req, res) => {
  // get user ip. Use forwarded header if behind proxy, else fall back to socket address
  const clientIp =
    req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress

  try {
    const response = await axios.get(`${BASE_URL}/${clientIp}`, {
      params: { token: TOKEN },
    })
    res.json(response.data)
  } catch (err) {
    res
      .status(err.response?.status || 500)
      .json({ error: err.response?.data || err.message })
  }
})

// lookup a specific IP
router.get('/:ip', async (req, res) => {
  const ip = req.params.ip

  // Simple validation (IPv4 + IPv6)
  const ipRegex =
    /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$|^(([0-9a-fA-F]{0,4}:){1,7}[0-9a-fA-F]{0,4})$/

  if (!ipRegex.test(ip)) {
    return res.status(400).json({ error: 'Invalid IP address format' })
  }

  try {
    const response = await axios.get(`${BASE_URL}/${ip}`, {
      params: { token: TOKEN },
    })
    res.json(response.data)
  } catch (err) {
    res
      .status(err.response?.status || 500)
      .json({ error: err.response?.data || err.message })
  }
})

module.exports = router
