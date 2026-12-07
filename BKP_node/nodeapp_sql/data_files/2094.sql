2094

Tue Oct 12 2021 10:57:09 GMT+0100 (GMT+01:00)

 mysql docker compose

version: 'X.X' services: db: image: mysql restart: always environment: MYSQL_DATABASE: 'db' # So you don 't have to use root, but you can if you like                       MYSQL_USER: ' user ' # You can use whatever password you like                       MYSQL_PASSWORD: ' password ' # Password for root access                       MYSQL_ROOT_PASSWORD: ' password '                	ports: # <Port exposed> : < MySQL Port running inside container>                    - ' 3306: 3306 '                	expose: # Opens port 3306 on the container                    - ' 3306 ' # Where our data will be persisted                	volumes:                    - my-db:/var/lib/mysql # Names our volume            		volumes:              		y-db:
$ docker run --name some-mysql -e MYSQL_ROOT_PASSWORD=my-secret-pw -d mysql:tag
version: ' 3.3 '  services:    db:      image: mysql:5.7      volumes:        - db_data:/var/lib/mysql      restart: always      environment:        MYSQL_ROOT_PASSWORD: somewordpress        MYSQL_DATABASE: wordpress        MYSQL_USER: wordpress        MYSQL_PASSWORD: wordpress     wordpress:      depends_on:        - db      image: wordpress:latest      ports:        - "8000:80"      restart: always      environment:        WORDPRESS_DB_HOST: db:3306        WORDPRESS_DB_USER: wordpress        WORDPRESS_DB_PASSWORD: wordpress        WORDPRESS_DB_NAME: wordpress volumes:     db_data: {} 
#EXAMPLE version: ' 3.7 ' services: 	mysql_db:     	image: mysql:latest        	ports:         	- 3307:3307         volumes:         	- mysql_db_data:/var/lib/mysql                  adminer_container:         image: adminer:latest         environment:              ADMINER_DEFAULT_SERVER: mysql_db             ADMINER_DESIGN: galkaev         ports:            - 8080:8080 
version: ' 3.3 'services:  db:    image: mysql:5.7    restart: always    environment:      MYSQL_DATABASE: ' db '      # So you don' t have to use root,
but you can if you like MYSQL_USER: 'user' # You can use whatever password you like MYSQL_PASSWORD: 'password' # Password for root access MYSQL_ROOT_PASSWORD: 'password' ports: # < Port exposed >: < MySQL Port running inside container > - '3306:3306' expose: # Opens port 3306 on the container - '3306' #
Where
  our data will be persisted volumes: - my - db: / var / lib / mysql # Names our volumevolumes: my - db:

