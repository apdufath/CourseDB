const express = require('express')
const port = 8000
const app = express()

app.use(express.json())

let students = [
  { id: 1, name: 'Ali', age: 20, grade: 'A' }
]


app.get('/', (req, res) => {
  console.log('welcome')
  res.send('welcome')
})


app.get('/students', (req, res) => {
  if (students.length === 0) {
    console.log('good bye')
    return res.status(200).json({ message: 'good bye', students: [] })
  }

  console.log(students)
  return res.status(200).json(students)
})


app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const student = students.find((s) => s.id === id)

  if (!student) {
    return res.status(404).json({ message: 'Student not found' })
  }

  res.status(200).json(student)
})


app.post('/students', (req, res) => {
  const { name, age, grade } = req.body

  if (!name || !age || !grade) {
    return res.status(400).json({ message: 'name, age and grade are required' })
  }

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    age,
    grade
  }

  students.push(newStudent)
  console.log('Student added:', newStudent)
  res.status(201).json(newStudent)
})


app.patch('/students/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const student = students.find((s) => s.id === id)

  if (!student) {
    return res.status(404).json({ message: 'Student not found' })
  }

  const { name, age, grade } = req.body

  if (name !== undefined) student.name = name
  if (age !== undefined) student.age = age
  if (grade !== undefined) student.grade = grade

  console.log('Student updated:', student)
  res.status(200).json(student)
})


app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = students.findIndex((s) => s.id === id)

  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' })
  }

  const deleted = students.splice(index, 1)[0]
  console.log('Student deleted:', deleted)
  res.status(200).json({ message: 'Student deleted', student: deleted })
})

app.listen(port, () => {
  console.log(`Server running:${port}`)
})