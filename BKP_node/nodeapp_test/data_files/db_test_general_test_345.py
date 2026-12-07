==============================
[nodemon]    ENOSPC: System limit for number of file watchers reached  
==============================
Solution from stackoverflow :

echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf && sudo sysctl -p  
==============================
345 at  Thu Oct 21 2021 12:08:35 GMT+0100 (GMT+01:00)
==============================
