809

Tue Oct 12 2021 10:54:56 GMT+0100 (GMT+01:00)

 default column value in sql same as another column laravel

Schema:: table(
  'users',
  function(Blueprint $ table) { $ table - > dateTime('last_activity');
}
);
\ DB:: statement('UPDATE users SET last_activity = updated_at');

