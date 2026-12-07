167

Thu Oct 14 2021 19:40:06 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  error handling in node js

FactoryController.prototype.create = function(callback) {
    //The throw is working, and the exception is returned.
    throw new Error('An error occurred'); //outside callback 
    try {
        this.check(function(check_result) {
            callback(check_result);
        });
    } catch (ex) {
        throw new Error(ex.toString());
    }
}

FactoryController.prototype.create = function(callback) {
    try {
        this.check(function(check_result) {
            //The throw is not working on this case to return the exception to the caller(parent)
            throw new Error('An error occurred'); //inside callback 
        });
    } catch (ex) {
        throw new Error(ex.toString());
    }
}
app.get('/', function(req, res, next) {
    Promise.resolve().then(function() {
        throw new Error('BROKEN')
    }).catch(next) // Errors will be passed to Express.
})

