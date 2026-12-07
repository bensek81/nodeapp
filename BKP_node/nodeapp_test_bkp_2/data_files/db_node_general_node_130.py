==============================
 frameworks  nodejs  custom error nodejs  
==============================
class Testing extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
    this.message = message;
    Error.captureStackTrace(this, this.constructor);
  }
}  
==============================
130 at  Thu Oct 14 2021 20:39:59 GMT+0100 (GMT+01:00)
==============================
