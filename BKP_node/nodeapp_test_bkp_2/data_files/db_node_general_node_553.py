==============================
 frameworks  nodejs  node js mongoose text index  
==============================
mongoose.set('useCreateIndex', true)
// ...
schema.index({ title: 'text' })var schema = new Schema({
  name: String,
  email: String,
  profile: {
    something: String,
    somethingElse: String
  }
});
schema.index({name: 'text', 'profile.something': 'text'});  
==============================
553 at  Thu Oct 14 2021 20:41:14 GMT+0100 (GMT+01:00)
==============================
