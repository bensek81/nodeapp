==============================
 kill all node processes  
==============================
killall -s KILL node 
killall node 
The Difference Between kill and pkill The kill command is a wrapper to the kill system call, which knows only about process IDs. pkill can determine the process ID based on things like, process name, owner of the process or session id.  Syntax: $ kill 1234 $ pkill -f node 
taskkill /im node.exe
killall -9 node 
taskkill /f /im node.exe
  
==============================
3441 at  Tue Oct 12 2021 13:31:59 GMT+0100 (GMT+01:00)
==============================
