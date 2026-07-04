const os = require('os')
// info about currennt user
const user = os.userInfo()

console.log(user)


// methodsturn up ntime insecond

console.log(`uptime is ${os.uptime()}seccond1f`)

const currentOS = {
    name: os.type(),
    release : os.release(),

    totalMem:os.totalmem(),
    freeMem: os.freemem(),
}
console.log(currentOS)