const Jwt=require('jsonwebtoken')

const AuthCheck= (req, res, next) => {
    if (req.cookies && req.cookies.userToken) {
        Jwt.verify(req.cookies.userToken, process.env.JWT_SECRECT, (err, data) => {
            req.user = data
            // console.log(req.user);
            next()
        })
    } else {
        next()
    }
}

module.exports={AuthCheck}