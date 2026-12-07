==============================
 update nodejs windows  
==============================
//First, clear the npm cache: 	npm cache clean -f  //Install n, Node&rsquo;s version manager: 	npm install -g n      //With the n module installed, you can use it to: 	Install the latest stable version: n stable 	Install the latest release: n latest
Set-ExecutionPolicy Unrestricted -Scope CurrentUser -Force npm install -g npm-windows-upgrade npm-windows-upgrade 
//check node version >node -v // let's install a program called n that will let us easily switch  //between Node versions. >npm install -g n //Upgrading to the latest stable version >n stable  //Changing to a specific version >n 10.16.0 
sudo npm cache clean -f  sudo npm install -g n sudo n stable/lts 
# win choco upgrade nodejs
  
==============================
4606 at  Tue Oct 12 2021 13:33:56 GMT+0100 (GMT+01:00)
==============================
