==============================
Comment créer un nouvel utilisateur et octroyer des autorisations dans MySQL                          
==============================
sudo mysql -uroot -p CREATE USER 'newuser'@'localhost' IDENTIFIED BY 'password';
    
GRANT ALL PRIVILEGES ON * . * TO 'newuser'@'localhost';
     FLUSH PRIVILEGES;
    
                      
==============================
1 at  Sun Oct 17 2021 00:00:08 GMT+0100 (GMT+01:00)
==============================
