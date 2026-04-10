// middleware

const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
}

const createUserHandler = (req, res) => {
    let body = '';
    req.on('data', (chunks)=> {
        body += chunks
    })
    req.on('end', ()=> {
        const newUser = JSON.parse(body);
        user.push(newUser);
        res.statusCode = 201;
        res.write(JSON.stringify(newUser));
        res.end()
    })
}