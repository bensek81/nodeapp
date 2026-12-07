559

Tue Oct 12 2021 10:54:31 GMT+0100 (GMT+01:00)

 configure: error: Cannot find libpq-fe.h. Please specify correct PostgreSQL installation path

FROM
  php: 5.6 - fpm RUN apt - get
update
  # Install Postgre PDO RUN apt - get install - y libpq - dev \ & & docker - php - ext - configure pgsql - with - pgsql = / usr / local / pgsql \ & & docker - php - ext - install pdo pdo_pgsql pgsql

