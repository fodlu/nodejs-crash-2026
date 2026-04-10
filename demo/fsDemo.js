// import fs from 'fs';
import { appendFile } from 'fs';
import fs from 'fs/promises';

// readfile() - callback
/* fs.readFile('./text.txt', 'utf8', (err, data)=>{
    if(err) {
        throw err
    } else {
        console.log(data)
    }
}); */

// readfilesync() - sync
// const data = fs.readFileSync('./text.txt', 'utf8');
// console.log(data);

// readfile() - promises or .then()
fs.readFile('./text.txt', 'utf8')
.then((data)=> console.log(data))
.catch((err)=> console.log(err));

// readfile() - async await
const readFile = async () =>{
    try {
        const data = await fs.readFile('./text.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log(error)
    }
}

// writeFile()
const writeFile = async () => {
    try {
        await fs.writeFile('./text.txt', '.Hello, I am writing to this file');
        console.log('File written to')
    } catch (error) {
        console.log(error)
    }
}

// appendFile
const appendFile = async ()=>{
    try {
        await fs.appendFile('./text.txt', '\n This is appended text');
        console.log('file appended to');
    } catch (error) {
        console.log(error);
    }
};

writeFile();
appendFile();
readFile();