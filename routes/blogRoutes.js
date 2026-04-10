import express from 'express';
const router = express.Router();
import {blog_index, blog_details, blog_create_get, blog_create_post, blog_delete} from '../controllers/blogController.js'
import validateBlog from '../middleware/validateBlog.js';

router.get('/', blog_index);

router.post('/', validateBlog, blog_create_post);

router.get('/create', blog_create_get);

router.get('/:id', blog_details);

router.delete('/:id', blog_delete);

export default router;