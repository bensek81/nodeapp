==============================
 kill node  
==============================
killall node 
The Difference Between kill and pkill The kill command is a wrapper to the kill system call, which knows only about process IDs. pkill can determine the process ID based on things like, process name, owner of the process or session id.  Syntax: $ kill 1234 $ pkill -f node 
process.exit()  //or  if (condition){process.exit()}  //or  setTimeout((function() {     return process.exit(); }), 5000); // kill server after 5000ms  //source : //https://stackabuse.com/how-to-exit-in-node-js/
  
==============================
3443 at  Tue Oct 12 2021 13:31:59 GMT+0100 (GMT+01:00)
==============================
