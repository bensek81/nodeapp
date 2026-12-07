166

Tue Oct 12 2021 10:12:18 GMT+0000 (temps universel coordonné)

 How to send data from PHP to Python

$response = shell_exec("python3 script.py".escapeshellarg(json_encode($data)));

