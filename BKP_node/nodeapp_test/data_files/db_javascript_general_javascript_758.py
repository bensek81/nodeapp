==============================
 collection.ensureIndex is deprecated  
==============================
mongoose.connect(dbURI, {     useNewUrlParser: true,     useUnifiedTopology: true,     useCreateIndex: true,     useFindAndModify: true, })
mongoose.set('useCreateIndex', true);
/*As of this edit, Mongoose is now at v5.4.13. Per their docs, these are the fixes for the deprecation warnings..*/ mongoose.set('useNewUrlParser', true); mongoose.set('useFindAndModify', false); mongoose.set('useCreateIndex', true);
mongoose.connect(   url,   {useCreateIndex: true },   () => {     console.log("MongoDB is connected!");   } );
mongoose.set('useNewUrlParser', true); mongoose.set('useFindAndModify', false); mongoose.set('useCreateIndex', true);
__code-examples__javascript__collection.ensureIndex_is_deprecated__?
mongoose.connect(dbURI, {     useNewUrlParser: true,     useUnifiedTopology: true,     useCreateIndex: true,     useFindAndModify: true, })
mongoose.set('useCreateIndex', true);
/*As of this edit, Mongoose is now at v5.4.13. Per their docs, these are the fixes for the deprecation warnings..*/ mongoose.set('useNewUrlParser', true); mongoose.set('useFindAndModify', false); mongoose.set('useCreateIndex', true);
mongoose.connect(   url,   {useCreateIndex: true },   () => {     console.log("MongoDB is connected!");   } );
mongoose.set('useNewUrlParser', true); mongoose.set('useFindAndModify', false); mongoose.set('useCreateIndex', true);
  
==============================
758 at  Tue Oct 12 2021 13:27:20 GMT+0100 (GMT+01:00)
==============================
