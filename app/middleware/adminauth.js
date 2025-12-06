const Jwt=require('jsonwebtoken')

const AuthCheck= (req, res, next) => {
    if (req.cookies && req.cookies.adminToken) {
        Jwt.verify(req.cookies.adminToken, process.env.JWT_SECRECT, (err, data) => {
            req.admin = data
            // console.log(req.user);
            next()
        })
    } else {
        next()
    }
}

module.exports={AuthCheck}