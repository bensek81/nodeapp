84

Tue Oct 12 2021 12:26:08 GMT+0000 (temps universel coordonné)

 Error: Expected "payload" to be a plain object. at validate

const token = jwt.sign(user.toJSON(), config.secret, {
            expiresIn: 604800 // 1 week });

