20

Tue Oct 12 2021 10:38:48 GMT+0000 (temps universel coordonné)

 400 (Authentication information is not given in the correct format. Check the value of Authorization header.)

For people reaching this page and wondering why you get this error even though you are using a Shared Access Signature URL, then you most likely are sending YOUR APP token to Azure.Make sure to NOT include the Authorization header in this
case.

