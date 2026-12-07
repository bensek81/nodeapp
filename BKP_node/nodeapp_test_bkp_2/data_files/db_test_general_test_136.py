==============================
 (node:3168) DeprecationWarning: collection.ensureIndex is deprecated. Use createIndexes instead. (Use `node --trace-deprecation ...` to show where the warning was created)  
==============================
mongoose.set('useCreateIndex', true);
mongoose   .connect(process.env.DB_CONNECTION, {     useNewUrlParser: true,     useUnifiedTopology: true,     dbName: "business",     useCreateIndex: true   })
  
==============================
136 at  Mon Oct 11 2021 12:22:10 GMT+0100 (GMT+01:00)
==============================
