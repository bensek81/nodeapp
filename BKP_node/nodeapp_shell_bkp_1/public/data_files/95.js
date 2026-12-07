95

Mon Oct 11 2021 21:59:59 GMT+0000 (temps universel coordonné)

 Docker permission denied

sudo chmod 666 /
    var / run / docker.sock
sudo usermod - aG docker $ {
    USER
}
sudo chmod 666 /
    var / run / docker.sock
sudo usermod - a - G docker $USER
sudo setfacl--modify user: < user name or ID >: rw /
    var / run / docker.sock
newgrp docker

