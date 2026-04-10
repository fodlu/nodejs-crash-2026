const validateBlog = (req, res, next) => {
    const {body, title} = req.body;

    if(!title?.trim() || !body?.trim()) {
        res.status(400).json({message: 'body and title are required'})
    };

    next();
}

export default validateBlog;