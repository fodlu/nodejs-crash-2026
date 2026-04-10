import Blog from '../models/blog.js';

const blog_index = function(req, res) {
    Blog.find().sort({createdAt: -1})
    .then(result=> {
        res.render('blogs/index', {title: 'Home', blogs: result});
    })
    .catch(err=>{
        console.log(err);
    })
};

const blog_details = function(req, res) {
    const id = req.params.id;
    Blog.findById(id)
    .then(result => {
        res.render('blogs/details', {blog: result, title: 'Blog Details'})
    })
    .catch(err=> res.status(404).render('404', {title: 'Blog not found'})
    )
};

const blog_create_get = function(req, res) {
    res.render('blogs/create', {title: 'Create a new blog'});
};

const blog_create_post = function(req, res) {
    // const {title, snippet, body} = req.body();
        const blog = new Blog(req.body);
        blog.save()
        .then((result)=> {
            res.redirect('/blogs')
        })
        .catch(err=> console.log(err));
};

const blog_delete = function(req, res) {
    const id = req.params.id;

    Blog.findByIdAndDelete(id)
    .then(result=> {
        res.json({redirect: '/blogs'})
    })
    .catch(err=> console.log(err)
    )
};

export {
    blog_index, 
    blog_details, 
    blog_create_get, 
    blog_create_post, 
    blog_delete
};

