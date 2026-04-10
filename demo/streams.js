import fs from 'fs';

const readStream = fs.createReadStream('./blog.txt', {encoding: 'utf8'});
const writeStream = fs.createWriteStream('./blog1.txt')


// readStream.on('data', (chunk)=>{
//     console.log('...NEW CHUNKS...')
//     console.log(chunk)
//     writeStream.write('\n NEW CHUNK \n')
//     writeStream.write(chunk)
// });

// piping
// readStream.pipe(writeStream)