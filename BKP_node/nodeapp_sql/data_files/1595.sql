1595

Tue Oct 12 2021 10:56:18 GMT+0100 (GMT+01:00)

 import sql file from laravel

use Illuminate \ Support \ Facades \ DB;
DB:: unprepared(file_get_contents('PATH_TO_SQL'));

