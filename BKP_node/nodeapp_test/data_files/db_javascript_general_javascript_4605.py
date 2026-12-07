==============================
 update nodejs mac  
==============================
1 brew update 2 brew upgrade node
sudo npm cache clean -f  sudo npm install -g n sudo n stable/lts 
// Fix node not found first	 sudo chown -R `whoami`:admin /usr/local/include/node     sudo chown -R `whoami`:admin /usr/local/bin     sudo chown -R `whoami`:admin /usr/local/share     sudo chown -R `whoami`:admin /usr/local/lib/dtrace    brew link --overwrite node   // Then:  sudo npm cache clean -f  sudo npm install -g n  sudo n stable/lts
  
==============================
4605 at  Tue Oct 12 2021 13:33:56 GMT+0100 (GMT+01:00)
==============================
