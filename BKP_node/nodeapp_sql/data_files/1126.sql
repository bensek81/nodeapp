1126

Tue Oct 12 2021 10:55:29 GMT+0100 (GMT+01:00)

 get table column names sql laravel

use Illuminate \ Support \ Facades \ Schema;
use Illuminate \ Support \ Facades \ DB;
public function getTableColumns($ table) { return DB:: getSchemaBuilder() - > getColumnListing($ table);
/ /
OR return Schema:: getColumnListing($ table);
} Schema:: getColumnListing($ table);

