==============================
 joi.validate is not a function  
==============================
// Try this. Syntax is changed for new version of joi const schema = Joi.object({ name: Joi.string() .min(6) .required(), email: Joi.string() .min(6) .required() .email(), password: Joi.string() .min(6) .required() });  const validation = schema.validate(req.body); res.send(validation);
  
==============================
2780 at  Tue Oct 12 2021 13:30:51 GMT+0100 (GMT+01:00)
==============================
