1258

Mon Oct 04 2021 19:26:33 GMT+0100 (GMT+01:00)

  code-examples  javascript  joi.validate is not a function  ?

// Try this. Syntax is changed for new version of joi const schema = Joi.object({ name: Joi.string() .min(6) .required(), email: Joi.string() .min(6) .required() .email(), password: Joi.string() .min(6) .required() });  const validation = schema.validate(req.body); res.send(validation);

