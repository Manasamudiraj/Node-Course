const os = require('os')

// os platform
console.log(os.platform())

//CPU Arch
console.log(os.arch())

//CPU core info
console.log(os.cpus());

//Free memory
console.log(os.freemem());

//Total memory
console.log(os.totalmem());

//uptime
console.log(os.uptime())

//homedir
console.log(os.homedir())