35

Tue Oct 12 2021 10:12:04 GMT+0000 (temps universel coordonné)

 - root composer.json requires php ^7.1.3 but your php version (8.0.3) does not satisfy that requirement.

composer install--ignore - platform - reqs
It 's becouse in your project in composer.json file you have:  "require": {     "php": ">=7.3",     ..... }, Try to update this requirement to:  "require": {     "php": "^7.3|^8.0",     ..... },

