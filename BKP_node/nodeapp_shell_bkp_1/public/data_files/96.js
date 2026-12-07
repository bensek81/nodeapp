96

Mon Oct 11 2021 21:59:59 GMT+0000 (temps universel coordonné)

 E: Could not get lock /var/lib/dpkg/lock-frontend - open (11: Resource temporarily unavailable)

Method 1 ps aux | grep - i apt sudo kill - 9 < process_id > Method 2 sudo lsof /
    var / lib / dpkg / lock sudo lsof /
    var / lib / apt / lists / lock sudo lsof /
    var / cache / apt / archives / lock sudo kill - 9 < process_id > sudo rm /
    var / lib / apt / lists / lock sudo rm /
    var / cache / apt / archives / lock sudo rm /
    var / lib / dpkg / lock sudo dpkg--configure - a sudo apt update
sudo killall apt - get
sudo rm /
    var / cache / apt / archives / lock sudo rm /
    var / lib / dpkg / lock
sudo rm /
    var / lib / apt / lists / lock sudo rm /
    var / cache / apt / archives / lock sudo rm /
    var / lib / dpkg / lock *
    #You can delete the lock file with the following command.sudo rm /
    var / lib / apt / lists / lock #You may also need to delete the lock file in the cache directory sudo rm /
    var / cache / apt / archives / lock sudo rm /
    var / lib / dpkg / lock
sudo rm /
    var / lib / apt / lists / locksudo rm /
    var / lib / apt / lists / lock - frontend

