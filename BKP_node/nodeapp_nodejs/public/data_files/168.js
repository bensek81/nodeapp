168

Thu Oct 14 2021 19:40:06 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  event emmiter in node js stackoverflow

const events = require('events');

const eventEmitter = new events.EventEmitter();

eventEmitter.on('scream', function() {
    console.log("Screaming");
});

eventEmitter.on('scream', function(name) {
    console.log(name + " is screaming");
});

eventEmitter.emit('scream', 'Bob');

