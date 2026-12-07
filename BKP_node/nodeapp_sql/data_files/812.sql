812

Tue Oct 12 2021 10:54:56 GMT+0100 (GMT+01:00)

 default password for mysql secure installation in mac

$ brew services stop mysql $ pkill mysqld $ rm - rf / usr / local / var / mysql / # NOTE: this will delete your existing database ! ! ! $ brew postinstall mysql $ brew services restart mysql $ mysql - uroot

