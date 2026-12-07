907

Tue Oct 12 2021 10:55:06 GMT+0100 (GMT+01:00)

 docker run mysql volume

docker run \ --detach \ --name=[container_name]\ --env="MYSQL_ROOT_PASSWORD=[my_password]" \ --publish 6603:3306 \ --volume=/root/docker/[container_name]/conf.d:/etc/mysql/conf.d \ mysql

