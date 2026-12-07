==============================
 how to install node js 14 on ubuntu  
==============================
sudo apt-get install curl curl -sL https://deb.nodesource.com/setup_13.x | sudo -E bash - sudo apt-get install nodejs # Check node version node -v  # v13.9.0 # Also, check the npm version npm -v  # 6.13.7
sudo apt install curl curl -sL https://deb.nodesource.com/setup_14.x | sudo bash - sudo apt install -y nodejs
curl -sL https://deb.nodesource.com/setup_14.x | sudo -E bash - sudo apt install nodejs sudo apt install npm sudo apt update
sudo apt update && apt install nodejs npm
# Using Ubuntu curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash - sudo apt-get install -y nodejs  # Using Debian, as root curl -fsSL https://deb.nodesource.com/setup_16.x | bash - apt-get install -y nodejs
# See for the latest version https://github.com/nodesource/distributions/blob/master/README.md#debinstall # assuming you have curl installed curl -fsSL https://deb.nodesource.com/setup_14.x | sudo -E bash - sudo apt-get install -y nodejs
  
==============================
1732 at  Tue Oct 12 2021 13:29:03 GMT+0100 (GMT+01:00)
==============================
