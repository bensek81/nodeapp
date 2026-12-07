==============================
 update nodejs  
==============================
sudo npm install npm@latest -g
//First, clear the npm cache: 	npm cache clean -f  //Install n, Node&rsquo;s version manager: 	npm install -g n      //With the n module installed, you can use it to: 	Install the latest stable version: n stable 	Install the latest release: n latest
//check node version >node -v // let's install a program called n that will let us easily switch  //between Node versions. >npm install -g n //Upgrading to the latest stable version >n stable  //Changing to a specific version >n 10.16.0 
# Using Ubuntu curl -sL https://deb.nodesource.com/setup_13.x | sudo -E bash - sudo apt-get install -y nodejs  # Using Debian, as root curl -sL https://deb.nodesource.com/setup_13.x | bash - apt-get install -y nodejs 
npm cache clean -f npm install -g n n stable
nvm install v12.16.2
  
==============================
4604 at  Tue Oct 12 2021 13:33:56 GMT+0100 (GMT+01:00)
==============================
