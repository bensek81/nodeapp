3515

Tue Oct 12 2021 10:59:33 GMT+0100 (GMT+01:00)

 run multiple sql commands at once

$ query = "SQL Code";
$ query.= "SQL Code";
/ / execute query if($ result = mysqli_multi_query($ conn, $ query)) { echo "DONE!";
}
else { echo "Something went wrong :(";
}

