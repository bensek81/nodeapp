126

Mon Oct 11 2021 22:00:07 GMT+0000 (temps universel coordonné)

 Error initializing network controller: Error creating default "bridge" network: Failed to program NAT chain: ZONE CONFLICT: 'docker0' already bound to a zone

sudo firewall - cmd--zone = trusted--remove - interface = docker0 sudo firewall - cmd--zone = trusted--remove - interface = docker0--permanent

