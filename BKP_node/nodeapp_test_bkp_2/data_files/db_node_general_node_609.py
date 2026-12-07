==============================
 frameworks  nodejs  node load testing-check  
==============================
$ loadtest http://localhost:7357/ -t 20 -c 10 --keepalive --rps 2000
...
Requests per second: 1950

Percentage of the requests served within a certain time
  50%      1 ms
  90%      2 ms
  95%      2 ms
  99%      7 ms
 100%      20 ms (longest request)
  
==============================
609 at  Thu Oct 14 2021 20:41:31 GMT+0100 (GMT+01:00)
==============================
