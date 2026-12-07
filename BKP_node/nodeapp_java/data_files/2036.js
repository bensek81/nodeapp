2036

Mon Oct 04 2021 19:28:23 GMT+0100 (GMT+01:00)

  code-examples  javascript  upgrading node on mac  ?

1 brew update 2 brew upgrade node
// Fix node not found first	 sudo chown -R `whoami`:admin /usr/local/include/node     sudo chown -R `whoami`:admin /usr/local/bin     sudo chown -R `whoami`:admin /usr/local/share     sudo chown -R `whoami`:admin /usr/local/lib/dtrace    brew link --overwrite node   // Then:  sudo npm cache clean -f  sudo npm install -g n  sudo n stable/lts

