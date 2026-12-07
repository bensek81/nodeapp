4555

Tue Oct 12 2021 11:01:20 GMT+0100 (GMT+01:00)

 ubuntu install postgresql 12

sudo sh - c 'echo "deb http://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" > /etc/apt/sources.list.d/pgdg.list' wget --quiet -O - https://www.postgresql.org/media/keys/ACCC4CF8.asc | sudo apt-key add - sudo apt-get update sudo apt-get -y install postgresql

