require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('node:path')
const { MongoClient } = require('mongodb')

const app = express()
app.use(cors())
app.use(express.json())
const frontendDist = path.resolve(__dirname, '../frontend/dist')
app.use(express.static(frontendDist))

const PORT = process.env.PORT || 3000
const MONGODB_URI = process.env.MONGODB_URI
const DB_NAME = process.env.MONGODB_DB_NAME || 'student_management'

if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI environment variable.')
  process.exit(1)
}

const client = new MongoClient(MONGODB_URI)

async function ensureCollection(db, name, validator) {
  const exists = await db
    .listCollections({ name }, { nameOnly: true })
    .hasNext()

  if (!exists) {
    await db.createCollection(name, {
      validator,
      validationLevel: 'strict',
      validationAction: 'error',
    })
    return
  }

  await db.command({
    collMod: name,
    validator,
    validationLevel: 'strict',
    validationAction: 'error',
  })
}

async function startServer() {
  try {
    await client.connect()

    const db = client.db(DB_NAME)

    const studentValidator = {
      $jsonSchema: {
        bsonType: 'object',
        required: ['name', 'id', 'phone', 'zip'],
        properties: {
          name: { bsonType: 'string', minLength: 1 },
          id: { bsonType: 'string', minLength: 1 },
          phone: { bsonType: 'string', minLength: 1 },
          zip: { bsonType: 'string', minLength: 1 },
        },
      },
    }

    const courseValidator = {
      $jsonSchema: {
        bsonType: 'object',
        required: ['courseId', 'courseName'],
        properties: {
          courseId: { bsonType: 'string', minLength: 1 },
          courseName: { bsonType: 'string', minLength: 1 },
        },
      },
    }

    const enrollmentValidator = {
      $jsonSchema: {
        bsonType: 'object',
        required: ['studentId', 'courseId'],
        properties: {
          studentId: { bsonType: 'string', minLength: 1 },
          courseId: { bsonType: 'string', minLength: 1 },
        },
      },
    }

    await ensureCollection(db, 'students', studentValidator)
    await ensureCollection(db, 'courses', courseValidator)
    await ensureCollection(db, 'enrollments', enrollmentValidator)

    const students = db.collection('students')
    const courses = db.collection('courses')
    const enrollments = db.collection('enrollments')

    // Enforce unique IDs and prevent duplicate student-course enrollments.
    await students.createIndex({ id: 1 }, { unique: true })
    await courses.createIndex({ courseId: 1 }, { unique: true })
    await enrollments.createIndex(
      { studentId: 1, courseId: 1 },
      { unique: true },
    )

    // Student routes

    app.get('/students', async (_req, res) => {
      try {
        const allStudents = await students
          .find({}, { projection: { _id: 0 } })
          .sort({ name: 1 })
          .toArray()

        return res.json(allStudents)
      } catch (error) {
        console.error('Error listing students:', error)
        return res.status(500).json({ error: 'Could not load students.' })
      }
    })

    app.post('/find-student', async (req, res) => {
      const name = req.body?.name?.trim()

      if (!name) {
        return res.status(400).json({ error: 'Student name is required.' })
      }

      try {
        const student = await students.findOne(
          { name },
          { projection: { _id: 0 } },
        )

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
        (value) => typeof value === 'string' && value.trim(),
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
        const student = await students.findOne({ name })

        if (!student) {
          return res.status(404).json({ error: 'Student not found.' })
        }

        await enrollments.deleteMany({ studentId: student.id })
        await students.deleteOne({ _id: student._id })

        return res.json({
          message: 'Student deleted successfully.',
          student,
        })
      } catch (error) {
        console.error('Error deleting student:', error)
        return res.status(500).json({ error: 'Internal server error.' })
      }
    })

    // Course routes

    app.post('/add-course', async (req, res) => {
      const { courseId, courseName } = req.body || {}

      if (
        typeof courseId !== 'string' || !courseId.trim() ||
        typeof courseName !== 'string' || !courseName.trim()
      ) {
        return res.status(400).json({
          error: 'Course ID and course name are required.',
        })
      }

      const newCourse = {
        courseId: courseId.trim(),
        courseName: courseName.trim(),
      }

      try {
        await courses.insertOne(newCourse)
        return res.status(201).json(newCourse)
      } catch (error) {
        if (error.code === 11000) {
          return res.status(409).json({ error: 'Course ID already exists.' })
        }

        console.error('Error adding course:', error)
        return res.status(500).json({ error: 'Internal server error.' })
      }
    })

    app.get('/courses', async (_req, res) => {
      try {
        const allCourses = await courses
          .find({}, { projection: { _id: 0 } })
          .sort({ courseId: 1 })
          .toArray()

        return res.json(allCourses)
      } catch (error) {
        console.error('Error listing courses:', error)
        return res.status(500).json({ error: 'Could not load courses.' })
      }
    })

    app.delete('/courses/:courseId', async (req, res) => {
      const courseId = req.params.courseId?.trim()

      if (!courseId) {
        return res.status(400).json({ error: 'Course ID is required.' })
      }

      try {
        const course = await courses.findOne({ courseId })

        if (!course) {
          return res.status(404).json({ error: 'Course not found.' })
        }

        await enrollments.deleteMany({ courseId })
        await courses.deleteOne({ _id: course._id })

        return res.json({
          message: 'Course deleted successfully.',
          course,
        })
      } catch (error) {
        console.error('Error deleting course:', error)
        return res.status(500).json({ error: 'Could not delete course.' })
      }
    })

    // Enrollment routes

    app.post('/enrollments', async (req, res) => {
      const { studentId, courseId } = req.body || {}

      if (
        typeof studentId !== 'string' || !studentId.trim() ||
        typeof courseId !== 'string' || !courseId.trim()
      ) {
        return res.status(400).json({
          error: 'Student and course are required.',
        })
      }

      const enrollment = {
        studentId: studentId.trim(),
        courseId: courseId.trim(),
      }

      try {
        const [student, course] = await Promise.all([
          students.findOne({ id: enrollment.studentId }),
          courses.findOne({ courseId: enrollment.courseId }),
        ])

        if (!student) {
          return res.status(404).json({ error: 'Student not found.' })
        }

        if (!course) {
          return res.status(404).json({ error: 'Course not found.' })
        }

        await enrollments.insertOne(enrollment)

        return res.status(201).json({
          message: 'Student enrolled successfully.',
        })
      } catch (error) {
        if (error.code === 11000) {
          return res.status(409).json({
            error: 'This student is already enrolled in this course.',
          })
        }

        console.error('Error creating enrollment:', error)
        return res.status(500).json({
          error: 'Could not create enrollment.',
        })
      }
    })

    app.get('/courses/:courseId/students', async (req, res) => {
      const courseId = req.params.courseId?.trim()

      if (!courseId) {
        return res.status(400).json({ error: 'Course ID is required.' })
      }

      try {
        const course = await courses.findOne({ courseId })

        if (!course) {
          return res.status(404).json({ error: 'Course not found.' })
        }

        const enrolledStudents = await enrollments.aggregate([
          { $match: { courseId } },
          {
            $lookup: {
              from: 'students',
              localField: 'studentId',
              foreignField: 'id',
              as: 'student',
            },
          },
          { $unwind: '$student' },
          { $replaceRoot: { newRoot: '$student' } },
          { $project: { _id: 0 } },
          { $sort: { name: 1 } },
        ]).toArray()

        return res.json(enrolledStudents)
      } catch (error) {
        console.error('Error listing enrolled students:', error)
        return res.status(500).json({
          error: 'Could not load students for this course.',
        })
      }
    })

    app.get(/^\/app(?:\/.*)?$/, (_req, res) => {
      res.sendFile(path.join(frontendDist, 'index.html'))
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