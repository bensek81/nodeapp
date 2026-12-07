3423

Tue Oct 12 2021 10:59:24 GMT+0100 (GMT+01:00)

 rabbitmq service not starting

Run the command prompt as Administrator Navigate to the sbin directory
and uninstall the service.rabbitmq - service remove Reinstall the service rabbitmq - service install Enable the plugins.rabbitmq - plugins enable rabbitmq_management Start the service rabbitmq - service start Go to "http://localhost:15672/"

