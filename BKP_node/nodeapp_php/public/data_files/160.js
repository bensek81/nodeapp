160

Tue Oct 12 2021 10:12:17 GMT+0000 (temps universel coordonné)

 How to create WordPress users programmatically

< ? php global $wpdb;
$user_id = wp_insert_user(array('user_login' => "sn1", 'user_pass' => "passwordgoeshere", 'user_email' => "sn1.doe@example.com", 'first_name' => "sn1", 'last_name' => 'sn1', 'display_name' => 'sn1 sn1', 'role' => 'editor'));

function wp_create_users() { /////$meta value is store in to wp_usermeta table in database///   $meta = array(     'job_title' => 'developer',     'country' => 'United States',     'viaphp' => true   );  //////create user //////     $user_login = wp_slash( "sn1" );     $user_email = wp_slash("sn1.doe@example.com" );     $user_pass  = "passwordgoeshere";      $userdata = compact( 'user_login', 'user_email', 'user_pass' );     return wp_insert_user( $userdata );   }register_activation_hook(__FILE__, 'wp_create_users' ); ?>
    function my_create_user() {
        $user = '*** username ***';
        $pass = '*** password ***';
        $email = '*** email@address.com  ***';
        if (!username_exists($user) && !email_exists($email)) {
            $user_id = wp_create_user($user, $pass, $email);
            $user = new WP_User($user_id);
            $user - > set_role('administrator'); // Set user role ('editor', 'customer', 'subscriber', etc) More roles: https://wordpress.org/support/article/roles-and-capabilities/#summary-of-roles 	} } add_action('init', 'my_create_user');

