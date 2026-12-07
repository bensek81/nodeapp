==============================
 yup custom message to type error  
==============================
const schema = Yup.object().shape({ 	valid_since: Yup.date().typeError('Incorrect date'), });
  
==============================
4774 at  Tue Oct 12 2021 13:34:16 GMT+0100 (GMT+01:00)
==============================
