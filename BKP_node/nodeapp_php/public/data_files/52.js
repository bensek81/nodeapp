52

Tue Oct 12 2021 10:12:06 GMT+0000 (temps universel coordonné)

 Allowed memory size of 1610612736 bytes exhausted (tried to allocate 4096 bytes) laravel

export COMPOSER_MEMORY_LIMIT = -1
Fatal error: Allowed memory size of 1610612736 bytes exhausted
export COMPOSER_MEMORY_LIMIT = -1 and restart composer update
1. Firstly i find which php.ini is working because i was using multiple xampp, so using: php--ini 2. after that in that file i updated the memory_limit = -1

