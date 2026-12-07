==============================
 permission denied while trying to connect to the docker daemon socket  
==============================
sudo chmod 666 /var/run/docker.sock  
sudo usermod -aG docker ${USER} 
sudo chmod 666 /var/run/docker.sock 
sudo usermod -a -G docker $USER 
sudo newgroup docker sudo chmod 666 /var/run/docker.sock sudo usermod -aG docker ${USER}
sudo usermod -aG docker ${ubuntu} 
  
==============================
3849 at  Tue Oct 12 2021 13:32:41 GMT+0100 (GMT+01:00)
==============================
