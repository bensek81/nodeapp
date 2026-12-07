51

Tue Oct 12 2021 10:12:06 GMT+0000 (temps universel coordonné)

 Allowed memory size of 1610612736 bytes exhausted (tried to allocate 4096 bytes) in phar:///usr/local/Cellar/composer/1.9.1/bin/composer/src/Composer/DependencyResolver/Solver.php on line 223 mac

export COMPOSER_MEMORY_LIMIT = -1
php--ini nano / etc / php5 / cli / php.ini(it could be different
    for you) Search
for memory_limit by(ctrl + w) make memory_limit to - 1 or 2 G(depending on what you can increase to) save by(ctrl + x) then enter
Fatal error: Allowed memory size of 1610612736 bytes exhausted
export COMPOSER_MEMORY_LIMIT = -1 and restart composer update;
memory_limit = 512 M

