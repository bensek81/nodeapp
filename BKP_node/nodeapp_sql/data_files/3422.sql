3422

Tue Oct 12 2021 10:59:24 GMT+0100 (GMT+01:00)

 rabbitmq add user

# Replace us3r
and passw0rd sudo rabbitmqctl add_user us3r passw0rd # Grant necessary permissions sudo rabbitmqctl set_permissions - p / us3r & ldquo;
.* & rdquo;
& ldquo;
.* & rdquo;
& ldquo;
.* & rdquo;
# Verify permissions sudo rabbitmqctl list_permissions

