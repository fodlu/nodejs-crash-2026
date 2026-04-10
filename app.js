import express from 'express';
import mongoose from 'mongoose';
import blogRoute from './routes/blogRoutes.js'
import errorHandler from './middleware/errorHandlers.js';
dotenv.config()

const app = express();

// connect to mongodb
// const dbURI = 'mongodb+srv://Fodlullah:test1234@node-tut.hcdibau.mongodb.net/';
// const dbURI = 'mongodb+srv://fodlullah:test1234@node-tut.hcdibau.mongodb.net/?appName=node-tut';

mongoose.connect(process.env.dbURI)
.then((res)=> {
    app.listen(process.env.PORT);
})
.catch(err=> console.log(err));

app.set('view engine', 'ejs');

app.use(errorHandler)
app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));

/* app.get('/add-blog', (req, res)=> {
    const blog = new Blog({
        title: 'new blog',
        snippet: 'about new blog',
        body: 'more about my new blog'
    });

    blog.save()
    .then((result)=> res.send(result))
    .catch(err=>console.log(err))
})

app.get('/all-blogs', ((req, res)=> {
    Blog.find()
    .then((result)=> res.send(result))
    .catch(err=> console.log(err));
}))

app.get('/single-blog', ((req, res)=> {
    Blog.findById(id)
    .then(result=>res.send(result))
    .catch(err=> console.log(err));
})) */
// routes

app.get('/', (req, res)=> {
    res.redirect('/blogs')
})

app.get('/about', (req, res)=> {
    res.render('about', {title: 'About'});
})

app.use('/blogs', blogRoute);

app.use((req, res)=>{
    res.status(404).render('404', {title: 'Error'})
})
