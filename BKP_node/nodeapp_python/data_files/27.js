27

Mon Oct 04 2021 19:23:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  Error: Expected "payload" to be a plain object. at validate  ?

const token = jwt.sign(user.toJSON(), config.secret, {
            expiresIn: 604800 // 1 week });

