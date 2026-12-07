128

Tue Oct 12 2021 10:12:14 GMT+0000 (temps universel coordonné)

 Fatal error: Allowed memory size of 1610612736 bytes exhausted

export COMPOSER_MEMORY_LIMIT = -1
set COMPOSER_MEMORY_LIMIT = -1
php - d memory_limit = -1 composer.phar require hwi / oauth - bundle php - http / guzzle6 - adapter php - http / httplug - bundle
php - d memory_limit = -1 / usr / local / bin / composer install
php--ini nano / etc / php5 / cli / php.ini(it could be different
    for you) Search
for memory_limit by(ctrl + w) make memory_limit to - 1 or 2 G(depending on what you can increase to) save by(ctrl + x) then enter
Fatal error: Allowed memory size of 1610612736 bytes exhausted
export COMPOSER_MEMORY_LIMIT = -1 and restart composer update

