import { Router } from 'express'

export function createStudentsRouter(db) {
  const router = Router()
  const students = db.collection('students')

  router.post('/add-student', async (req, res) => {
    const { name, id, phone, zip } = req.body ?? {}

    if (![name, id, phone, zip].every(
      (value) => typeof value === 'string' && value.trim()
    )) {
      return res.status(400).json({
        error: 'Name, student ID, phone number, and ZIP code are required.',
      })
    }

    const student = {
      name: name.trim(),
      id: id.trim(),
      phone: phone.trim(),
      zip: zip.trim(),
    }

    try {
      await students.insertOne(student)
      return res.status(201).json(student)
    } catch (err) {
      if (err?.code === 11000) {
        return res.status(409).json({ error: 'Student ID already exists.' })
      }

      console.error('Add student failed:', err)
      return res.status(500).json({ error: 'Could not add student.' })
    }
  })

  router.post('/find-student', async (req, res) => {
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
    } catch (err) {
      console.error('Find student failed:', err)
      return res.status(500).json({ error: 'Could not search for student.' })
    }
  })

  router.post('/delete-student', async (req, res) => {
    const name = req.body?.name?.trim()

    if (!name) {
      return res.status(400).json({ error: 'Student name is required.' })
    }

    try {
      const result = await students.deleteOne({ name })

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'Student not found.' })
      }

      return res.json({ message: 'Student deleted.' })
    } catch (err) {
      console.error('Delete student failed:', err)
      return res.status(500).json({ error: 'Could not delete student.' })
    }
  })

  return router
}
