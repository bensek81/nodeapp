==============================
 frameworks  nodejs  update nodejs mac  
==============================
1 brew update
2 brew upgrade nodesudo npm cache clean -f 
sudo npm install -g n
sudo n stable/lts brew update
brew upgrade node// Fix node not found first	
sudo chown -R `whoami`:admin /usr/local/include/node
    sudo chown -R `whoami`:admin /usr/local/bin
    sudo chown -R `whoami`:admin /usr/local/share
    sudo chown -R `whoami`:admin /usr/local/lib/dtrace 

 brew link --overwrite node
 
// Then: 
sudo npm cache clean -f 
sudo npm install -g n 
sudo n stable/lts  
==============================
974 at  Thu Oct 14 2021 20:42:24 GMT+0100 (GMT+01:00)
==============================
