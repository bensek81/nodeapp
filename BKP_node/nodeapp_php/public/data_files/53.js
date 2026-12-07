53

Tue Oct 12 2021 10:12:06 GMT+0000 (temps universel coordonné)

 Allowed memory size of 1610612736 bytes exhausted 4096

export COMPOSER_MEMORY_LIMIT = -1
php - d memory_limit = -1 composer.phar require hwi / oauth - bundle php - http / guzzle6 - adapter php - http / httplug - bundle
On Windows 10;
Goto C: \ProgramData\ ComposerSetup\ bin Edit: composer.bat and add memory_limit = -1 in the last line as shown below.@echo OFF:: in
    case DelayedExpansion is on and a path contains!setlocal DISABLEDELAYEDEXPANSION php - d memory_limit = -1 "%~dp0composer.phar" % *

