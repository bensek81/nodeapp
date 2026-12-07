129

Tue Oct 12 2021 10:12:14 GMT+0000 (temps universel coordonné)

 Fatal error: Allowed memory size of 536870912 bytes exhausted (tried to allocate 119541600 bytes) in C:\xampp\htdocs\backup-vice.php on line 67

php--ini nano / etc / php5 / cli / php.ini(it could be different
    for you) Search
for memory_limit by(ctrl + w) make memory_limit to - 1 or 2 G(depending on what you can increase to) save by(ctrl + x) then enter <
    ? php ini_set('memory_limit', '1024M'); // or you could use 1G  ?>
Fatal error: Allowed memory size of 1610612736 bytes exhausted
export COMPOSER_MEMORY_LIMIT = -1 and restart composer update
In my
case with Xampp with Windows 10 i just changed: ;
memory_limit = 512 M by commenting this configuration, in php.ini to: memory_limit = -1
memory_limit = 64 M;

