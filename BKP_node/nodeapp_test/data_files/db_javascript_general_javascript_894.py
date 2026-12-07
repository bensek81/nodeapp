==============================
 curl post json  
==============================
$ch = curl_init( $url ); # Setup request to send json via POST. $payload = json_encode( array( "customer"=> $data ) ); curl_setopt( $ch, CURLOPT_POSTFIELDS, $payload ); curl_setopt( $ch, CURLOPT_HTTPHEADER, array('Content-Type:application/json')); # Return response instead of printing. curl_setopt( $ch, CURLOPT_RETURNTRANSFER, true ); # Send request. $result = curl_exec($ch); curl_close($ch);
curl -X POST -H "Content-Type: application/json" \  -d '{"username":"abc","password":"abc"}' \  https://api.example.com/v2/login 
# dont forget the content type, else it will throw an error  curl -X POST -H "Content-Type: application/json" \  -d '{"username":"abc","password":"abc"}' \  https://api.example.com/v2/login
curl -d "user=user1&pass=abcd" -X POST https://example.com/login
curl -H "Accept: application/json" -H "Content-type: application/json" -X POST -d '{"id":100}' http://localhost/api/postJsonReader.do
curl -X POST -H "Content-Type: application/json" -d @../data/cats.json http://localhost:8080/mSfvMwNAfj 
  
==============================
894 at  Tue Oct 12 2021 13:27:35 GMT+0100 (GMT+01:00)
==============================
