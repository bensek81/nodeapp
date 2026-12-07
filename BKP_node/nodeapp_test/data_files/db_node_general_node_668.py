==============================
 frameworks  nodejs  node sudo nvm  
==============================
n=$(which node); \
n=${n%/bin/node}; \
chmod -R 755 $n/bin/*; \
sudo cp -r $n/{bin,lib,share} /usr/local  
==============================
668 at  Thu Oct 14 2021 20:41:38 GMT+0100 (GMT+01:00)
==============================
