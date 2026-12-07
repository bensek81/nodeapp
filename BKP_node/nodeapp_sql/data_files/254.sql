254

Tue Oct 12 2021 10:53:59 GMT+0100 (GMT+01:00)

 Uncaught Error: Cannot use object of type mysqli result as array

$ query = "SELECT 1";
$ result = $ mysqli - > query($ query);
$ followingdata = $ result - > fetch_assoc()

