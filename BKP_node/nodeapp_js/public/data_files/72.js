72

Tue Oct 12 2021 12:26:07 GMT+0000 (temps universel coordonné)

 DeprecationWarning: current URL string parser is deprecated, and will be removed in a future version. To use the new parser, pass option { useNewUrlParser: true } to MongoClient.connect.

mongoose.connect("mongodb://localhost:27017/YourDB", {
    useNewUrlParser: true
});
mongoose.connect("mongodb://localhost:27017/YourDB", {
    useNewUrlParser: true
});
mongoose.connect(DB, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useUnifiedTopology: true,
    useFindAndModify: false,
})
MongoClient.connect("mongodb://localhost:27017/YourDB", {
    useNewUrlParser: true
})
const mongoose = require('mongoose');
mongoose.connect(connection_string, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
    useFindAndModify: false,
}).then((con) => {
    console.log("connected to db");
});

