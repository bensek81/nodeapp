1703

Mon Oct 04 2021 19:27:38 GMT+0100 (GMT+01:00)

  code-examples  javascript  permission denied while trying to connect to the docker daemon socket  ?

sudo chmod 666 /
    var / run / docker.sock
sudo usermod - aG docker $ {
    USER
}
sudo chmod 666 /
    var / run / docker.sock
sudo usermod - a - G docker $USER
sudo newgroup docker sudo chmod 666 /
    var / run / docker.sock sudo usermod - aG docker $ {
        USER
    }
sudo usermod - aG docker $ {
    ubuntu
}

