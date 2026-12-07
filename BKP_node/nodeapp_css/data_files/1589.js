1589

Mon Oct 04 2021 19:27:24 GMT+0100 (GMT+01:00)

  code-examples  javascript  mongoose nullable  ?

var userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    preferences: {
        type: {
            preference1: String,
            preference2: String
        },
        default: null
    }
});

