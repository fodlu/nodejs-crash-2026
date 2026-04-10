import path from 'path';
import url from 'url'

const filePath = './dir1/dir2/text.txt';

// basename() is for the last name on the path
console.log(path.basename(filePath));

// dirname gives you the dirctory path 
console.log(path.dirname(filePath))

// extname for the extension name 
console.log(path.extname(filePath))

// parse gives us the whole objects related to the path 
console.log(path.parse(filePath))

const __filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
// console.log(__dirname, __filename)

// join
const filePath2 = path.join(__dirname, 'dir1', 'dir2', 'text.txt');
console.log(filePath2)

// resolve
const filePath3 = path.resolve(__dirname, 'dir1', 'dir2', 'text.txt');
console.log(filePath3)