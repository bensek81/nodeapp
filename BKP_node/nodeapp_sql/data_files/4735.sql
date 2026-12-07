4735

Tue Oct 12 2021 11:01:38 GMT+0100 (GMT+01:00)

 wp query raw sql

global $ wpdb;
$ post_id = $ wpdb - > get_results(
  "SELECT post_id FROM $wpdb->postmeta WHERE (meta_key = 'mfn-post-link1' AND meta_value = '".$
  from
."')"
);

