32

Mon Oct 11 2021 21:59:44 GMT+0000 (temps universel coordonné)

 00h00m00s 0/0: : ERROR: [Errno 2] No such file or directory: 'install'

sudo apt remove cmdtest sudo apt remove yarn curl - sS https: //dl.yarnpkg.com/debian/pubkey.gpg | sudo apt-key add - echo "deb https://dl.yarnpkg.com/debian/ stable main" | sudo tee /etc/apt/sources.list.d/yarn.list sudo apt-get update sudo apt-get install yarn   yarn install  # Result/output of above command yarn install v1.3.2 warning You are using Node "6.0.0" which is not supported and may encounter bugs or unexpected behavior. Yarn supports the following semver range: "^4.8.0 || ^5.7.0 || ^6.2.2 || >=8.0.0" info No lockfile found. [1/4] Resolving packages... [2/4] Fetching packages... [3/4] Linking dependencies... [4/4] Building fresh packages...  info Lockfile not saved, no dependencies. Done in 0.20s. 
    sudo apt remove cmdtest sudo apt remove yarn curl - sS https: //dl.yarnpkg.com/debian/pubkey.gpg | sudo apt-key add - echo "deb https://dl.yarnpkg.com/debian/ stable main" | sudo tee /etc/apt/sources.list.d/yarn.list sudo apt-get update sudo apt-get install yarn -y 
    sudo apt remove cmdtest sudo apt remove yarn sudo npm install - g yarn yarn install

