1737

Tue Oct 12 2021 10:56:31 GMT+0100 (GMT+01:00)

 laravel to sql

DB:: enableQueryLog();
/ / Enable query log / / Your Eloquent query executed by using get() dd(DB:: getQueryLog());
/ / Show results of log DB:: table('users') - > toSql() use Illuminate \ Support \ Facades \ DB;
$ users = DB::
select
('select * from users');
foreach ($ users as $ user) { echo $ user - > name;
}
/**  * Combines SQL and its bindings  *  * @param \Eloquent $query  * @return string  */
public static function getEloquentSqlWithBindings($ query) { return vsprintf(
  str_replace('?', '%s', $ query - > toSql()),
  collect($ query - > getBindings()) - > map(
    function ($ binding) { $ binding = addslashes($ binding);
return is_numeric($ binding) ? $ binding: "'{$binding}'";
}
) - > toArray()
);
} < ! DOCTYPE html > < html > < head > < / head > < body > This should < / body > < br > < br > < br > < br > < form method = "post" > < button type = "button" > submit < / button > < / form > < / html >

