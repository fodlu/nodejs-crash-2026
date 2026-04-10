require('dotenv').config()
import express from 'express';
import mongoose from 'mongoose';

const app = express();
mongoose.connect('mongodbVSCodePlaygroundDB');

const StudentSchema = new mongoose.Schema({
    name: String,
    age: String,
    course: String
});

const Student = mongoose.model('Student', StudentSchema);

// sandbox
const std1 = new Student({
    name: 'Abba',
    age: 25,
    course: 'computer science'
})
std1.save()

app.get('/all-students', (req, res)=> {
    Student.find().then(result=> res.send()).catch(err=> console.log(err)
    )
})

app.get('/all-students/:name', (req, res)=>{
    const name = req.params.name;
    Student.findOne(name).then(result=>res.send(result))
})

app.use(express.urlencoded({extended: true}))
app.post('/all-students', (req, res)=> {
    const body = req.body()
    const newStudent = new Student(body);
    newStudent.save().then(result=>res.redirect('/all-student'));
})

app.listen(8000, ()=> console.log('connected to port 8000'));



