==============================
 adonis limit  
==============================
await Database   .table('users')   .offset(11)   .limit(10)
await Database   .table('users')   .innerJoin('accounts', 'user.id', 'accounts.user_id')
  
==============================
376 at  Tue Oct 12 2021 13:26:40 GMT+0100 (GMT+01:00)
==============================
