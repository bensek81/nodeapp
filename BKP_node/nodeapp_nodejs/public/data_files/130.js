130

Thu Oct 14 2021 19:39:59 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  custom error nodejs

class Testing extends Error {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
        this.message = message;
        Error.captureStackTrace(this, this.constructor);
    }
}

