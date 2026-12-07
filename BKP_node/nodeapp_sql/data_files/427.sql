427

Tue Oct 12 2021 10:54:18 GMT+0100 (GMT+01:00)

 brew start postgres

brew install postgresql If you want to manually start
and stop PostgreSQL (installed via Homebrew),
the easiest way is: brew services start postgresql
and brew services stop postgresql If you have a specific version,
make sure to suffix the version.For example: brew services start postgresql @ 10 pg_ctl - D / usr / local / var / postgres start brew services start postgresql brew services stop postgresql brew services start postgresql @ 10

