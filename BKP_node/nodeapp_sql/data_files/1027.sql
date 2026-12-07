1027

Tue Oct 12 2021 10:55:18 GMT+0100 (GMT+01:00)

 find wordpress version in database

/* Make sure to consult the codex, as the db_version looks different from the wp version. */
/* https://codex.wordpress.org/WordPress_Versions */
SELECT
  *
FROM
  ` wp_options `
where
  option_name = 'db_version'

