==============================
 (node:3168) DeprecationWarning: collection.ensureIndex is deprecated. Use createIndexes instead. (Use `node --trace-deprecation ...` to show where the warning was created)  
==============================
mongoose.set('useCreateIndex', true);
mongoose   .connect(process.env.DB_CONNECTION, {     useNewUrlParser: true,     useUnifiedTopology: true,     dbName: "business",     useCreateIndex: true   })
  
==============================
20 at  Tue Oct 12 2021 13:26:01 GMT+0100 (GMT+01:00)
==============================
