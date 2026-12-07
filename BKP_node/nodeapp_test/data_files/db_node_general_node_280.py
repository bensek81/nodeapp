==============================
 frameworks  nodejs  how to install nodejs latest version  
==============================
curl -sL install-node.now.sh/lts | bash# Make a new folder for node
mkdir node
cd node
# Download and unzip node
curl -O https://nodejs.org/dist/v10.15.3/node-v10.15.3-linux-x64.tar.gz
tar -xvzf node-v10.15.3-linux-x64.tar.gz --strip-components=1
# Add node and npm it to PATH (and do so for future sessions too)
export PATH=$HOME/node/bin:$PATH
echo 'export PATH=$HOME/node/bin:$PATH' >> ~/.bashrccurl -O https://nodejs.org/dist/v14.16.1/node-v14.16.1-linux-x64.tar.gz
tar -xvzf node-v14.16.1-linux-x64.tar.gz --strip-components=1
# Add node and npm it to PATH (and do so for future sessions too)
export PATH=$HOME/node/bin:$PATH
echo 'export PATH=$HOME/node/bin:$PATH' >> ~/.bashrc  
==============================
280 at  Thu Oct 14 2021 20:40:31 GMT+0100 (GMT+01:00)
==============================
