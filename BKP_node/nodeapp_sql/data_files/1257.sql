1257

Tue Oct 12 2021 10:55:42 GMT+0100 (GMT+01:00)

 how to ckeck that email is present in databse in mysqli

$
select
  = mysqli_query(
    $ connectionID,
    "SELECT `email` FROM `game` WHERE `email` = '".$ _POST [ 'email' ]."'"
  )
  or exit(mysqli_error($ connectionID));
if(
  mysqli_num_rows(
    $
    select
  )
) { exit('This email is already being used');
}

