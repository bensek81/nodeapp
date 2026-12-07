196

Tue Oct 12 2021 10:12:21 GMT+0000 (temps universel coordonné)

 Laravel Rename Column

Schema::table('users', function(Blueprint $table) {
    $table - > renameColumn('from', 'to');
});
public
function up() {
    Schema::table('table', function($table) {
        $table - > dropColumn('column_name');
    });
}
Schema::table('users', function(Blueprint $table) {
    $table - > string('name', 50) - > nullable() - > change();
});
php artisan make: migration add_votes_to_users_table--table = users php artisan make: migration create_users_table--create = users
// To drop a column, use the dropColumn method on the schema builder. // Before dropping columns from a SQLite database, you will need to add // the doctrine/dbal dependency to your composer.json file and run the // composer update command in your terminal to install the library:  Schema::table('users', function (Blueprint $table) {     $table->dropColumn('votes'); });
public
function down() {
    Schema::table('posts', function(Blueprint $table) {
        $table - > renameColumn('user_id', 'author_ID');
    });
}

