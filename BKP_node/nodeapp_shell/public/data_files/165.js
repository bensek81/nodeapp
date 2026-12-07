165

Mon Oct 11 2021 22:00:16 GMT+0000 (temps universel coordonné)

 Got permission denied while trying to connect to the Docker daemon socket

sudo chmod 666 /
    var / run / docker.sock
sudo usermod - aG docker $ {
    USER
}
sudo chmod 666 /
    var / run / docker.sock
sudo usermod - a - G docker $USER
$ sudo groupadd docker
sudo newgroup docker sudo chmod 666 /
    var / run / docker.sock sudo usermod - aG docker $ {
        USER
    }

