58

Mon Oct 11 2021 21:59:51 GMT+0000 (temps universel coordonné)

 Cannot connect to the Docker daemon at tcp://localhost:2375. Is the docker daemon running?

docker - machine env--shell cmd
default
Add this to the bitbucket - pipeline.yaml file, on the right step: services: -docker
echo "export DOCKER_HOST=tcp://localhost:2375" >> ~/.bashrc && source ~/.bashrc
Nothing works!!!Just install Linux directly on your system

