111

Mon Oct 11 2021 22:00:02 GMT+0000 (temps universel coordonné)

 Error: 0x80370102 The virtual machine could not be started because a required feature is not installed.

Simple solution, use wsl version 1 Open powershell with admin and run: wsl--set -
    default -version 1
assuming you installed wsl2 correctly and still getting this error, possible solution: enable virtualization in BIOS

