202

Tue Oct 12 2021 10:53:53 GMT+0100 (GMT+01:00)

 SQLSTATE[HY000]: General error: 3780 Referencing column 'role id' and referenced column 'id' in foreign key constraint 'user role id foreign' are incompatible.

As the name says the referenced foreign key
and the id in the table are not of same type.Example: / / user_id foreign key referenced table $ table - > bigInteger('user_id') - > unsigned() - > index();
$ table - > foreign('user_id') - > references('id') - > on('users') - > onDelete('cascade');
/ / Then inside users table $ table - > bigIncrements('id') - > unsigned() - > index();
$ table - > bigInteger('user_id') - > unsigned() - > index();
$ table - > foreign('user_id') - > references('id') - > on('users') - > onDelete('cascade');

