1736

Tue Oct 12 2021 10:56:31 GMT+0100 (GMT+01:00)

 laravel sql query

DB:: table('users') - > toSql() $ users = DB:: table('users') - >
where
('votes', '>', 100) - > orWhere(
    function($ query) { $ query - >
    where
('name', 'Abigail') - >
    where
('votes', '>', 50);
}
) - > get();
DB:: statement('DROP TABLE users');
DB:: statement('ALTER TABLE projects AUTO_INCREMENT=123');
$ users = DB:: table('users') - > whereIn('id', [ 1, 2, 3 ]) - > get();
use Illuminate \ Support \ Facades \ DB;
$ users = DB::
select
('select * from users');
foreach ($ users as $ user) { echo $ user - > name;
} DB:: connection() - > getDatabaseName() / / laravel

