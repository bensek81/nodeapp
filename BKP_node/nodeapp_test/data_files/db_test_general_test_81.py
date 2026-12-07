==============================
Installing Visual Studio Code with apt  
==============================
sudo apt update
sudo apt install software-properties-common apt-transport-https wget
wget -q https://packages.microsoft.com/keys/microsoft.asc -O- | sudo apt-key add -
sudo add-apt-repository "deb [arch=amd64] https://packages.microsoft.com/repos/vscode stable main"
sudo apt install code
sudo apt update
sudo apt upgrade
  
==============================
81 at  Fri Sep 24 2021 22:38:29 GMT+0100 (GMT+01:00)
==============================
