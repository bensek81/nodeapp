==============================
 how to install nodejs on ubuntu 20.04  
==============================
sudo apt-get install curl curl -sL https://deb.nodesource.com/setup_13.x | sudo -E bash - sudo apt-get install nodejs # Check node version node -v  # v13.9.0 # Also, check the npm version npm -v  # 6.13.7
sudo apt update sudo apt install nodejs npm
Install Nodejs using NVM  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.35.3/install.sh | bash source ~/.bashrc nvm install v14.17.1
# install nodejs 10.x version  sudo apt update cd ~ curl -sL https://deb.nodesource.com/setup_10.x -o nodesource_setup.sh # not important, but can be done nano nodesource_setup.sh sudo bash nodesource_setup.sh sudo apt install nodejs node install npm -g node --version npm --version
$ sudo apt install nodejs 
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash -Copy
  
==============================
1734 at  Tue Oct 12 2021 13:29:03 GMT+0100 (GMT+01:00)
==============================
