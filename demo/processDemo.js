// argv
console.log(process.argv)

// .env
console.log(process.env)

// pid, cwd, title, memoryUsage, uptime, exit
console.log(process.uptime())

process.on('exit', (code)=> {
    console.log(`About to exit with code: ${code}`)
})

process.exit(0)