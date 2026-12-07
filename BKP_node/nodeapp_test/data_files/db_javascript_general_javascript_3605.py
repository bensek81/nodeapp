==============================
 mongoose virtual populate not working  
==============================
// virtual pupulate AuthorSchema.virtual('posts', {   ref: 'BlogPost',   localField: '_id',   foreignField: 'author' })  // add this in your schema if vritual is not work, this method working for me AuthorSchema.set('toObject', { virtuals: true }) AuthorSchema.set('toJSON', { virtuals: true })
  
==============================
3605 at  Tue Oct 12 2021 13:32:17 GMT+0100 (GMT+01:00)
==============================
