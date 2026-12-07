40

Mon Oct 11 2021 21:59:45 GMT+0000 (temps universel coordonné)

 Address already in use - bind(2) for "127.0.0.1" port 3000 (Errno::EADDRINUSE)

lsof - wni tcp: 3000 kill - 9 PID_number
#get list of process running on tcp: 3000 lsof - wni tcp: 3000 #you will get something like this COMMAND PID USER FD TYPE DEVICE SIZE / OFF NODE NAME ruby 2401 ubuntu 10 u IPv4 805038 0 t0 TCP 127.0 .0 .1: 3000(LISTEN) ruby 2401 ubuntu 15 u IPv6 805039 0 t0 TCP[::1]: 3000(LISTEN) #now kill process.#by running this command - > $ kill - 9 < PID > kill - 9 2401 #now
try to start your server again.
sudo fuser - k - n tcp port

