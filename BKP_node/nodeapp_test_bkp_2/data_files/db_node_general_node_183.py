==============================
 frameworks  nodejs  forget mot de passe api nodejs mongodb example  
==============================
const mongoose = require('mongoose');


const resettokenSchema = new mongoose.Schema({
_userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
resettoken: { type: String, required: true },
createdAt: { type: Date, required: true, default: Date.now, expires: 43200 },
});


module.exports = mongoose.model('passwordResetToken', resettokenSchema);  
==============================
183 at  Thu Oct 14 2021 20:40:10 GMT+0100 (GMT+01:00)
==============================
