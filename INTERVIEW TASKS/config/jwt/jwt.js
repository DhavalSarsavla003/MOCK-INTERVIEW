const jwt = require('jsonwebtoken')
const generateToken=(token)=>{
    jwt.sign(token,'dhaval');
}
module.exports = {generateToken};