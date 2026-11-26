const express = require('express')
const cors = require('cors')
const { MongoClient } = require('mongodb')

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3000
const MONGODB_URI = process.env.MONGODB_URI
const DB_NAME = process.env.MONGODB_DB_NAME || 'student_management'

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI environment variable.')
  process.exit(1)
}

const client = new MongoClient(MONGODB_URI)

async function startServer() {
  try {
    await client.connect()

    const db = client.db(DB_NAME)
    const students = db.collection('students')

    // MongoDB enforces unique student IDs, including concurrent requests.
    await students.createIndex({ id: 1 }, { unique: true })

    app.post('/find-student', async (req, res) => {
      const name = req.body?.name?.trim()

      if (!name) {
        return res.status(400).json({ error: 'Student name is required.' })
      }

      try {
        const student = await students.findOne({ name })

        if (!student) {
          return res.status(404).json({ error: 'Student not found.' })
        }

        return res.json(student)
      } catch (error) {
        console.error('Error finding student:', error)
        return res.status(500).json({ error: 'Internal server error.' })
      }
    })

    app.post('/add-student', async (req, res) => {
      const { name, id, phone, zip } = req.body || {}

      if (![name, id, phone, zip].every(
        (value) => typeof value === 'string' && value.trim()
      )) {
        return res.status(400).json({
          error: 'All fields (name, id, phone, zip) are required.',
        })
      }

      const newStudent = {
        name: name.trim(),
        id: id.trim(),
        phone: phone.trim(),
        zip: zip.trim(),
      }

      try {
        await students.insertOne(newStudent)
        return res.status(201).json(newStudent)
      } catch (error) {
        if (error.code === 11000) {
          return res.status(409).json({ error: 'Student ID already exists.' })
        }

        console.error('Error adding student:', error)
        return res.status(500).json({ error: 'Internal server error.' })
      }
    })

    app.post('/delete-student', async (req, res) => {
      const name = req.body?.name?.trim()

      if (!name) {
        return res.status(400).json({ error: 'Student name is required.' })
      }

      try {
        const result = await students.findOneAndDelete({ name })

        if (!result) {
          return res.status(404).json({ error: 'Student not found.' })
        }

        return res.json({
          message: 'Student deleted successfully.',
          student: result,
        })
      } catch (error) {
        console.error('Error deleting student:', error)
        return res.status(500).json({ error: 'Internal server error.' })
      }
    })

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Could not connect to MongoDB:', error)
    process.exit(1)
  }
}

startServer()
