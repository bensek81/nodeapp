183

Thu Oct 14 2021 19:40:10 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  forget mot de passe api nodejs mongodb example

const mongoose = require('mongoose');


const resettokenSchema = new mongoose.Schema({
    _userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    resettoken: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now,
        expires: 43200
    },
});


module.exports = mongoose.model('passwordResetToken', resettokenSchema);

