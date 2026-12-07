144

Tue Oct 12 2021 10:12:16 GMT+0000 (temps universel coordonné)

 Get the content of a specific page (by ID)

$id = 352;
$post = get_post($id);
$content = apply_filters('the_content', $post - > post_content);
echo $content;

