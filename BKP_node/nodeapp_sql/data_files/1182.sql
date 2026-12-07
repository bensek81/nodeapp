1182

Tue Oct 12 2021 10:55:34 GMT+0100 (GMT+01:00)

 how-can-i-start-postgresql-server-on-mac-os-x

If you want to manually start
and stop PostgreSQL (installed via Homebrew),
the easiest way is: brew services start postgresql
and brew services stop postgresql If you have a specific version,
make sure to suffix the version.For example: brew services start postgresql @ 10

