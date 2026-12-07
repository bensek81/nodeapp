==============================
 drupal 8 link render array  
==============================
$url = Url::fromRoute('entity.node.edit_form', array('node' => NID)); $link = [   '#type' => 'link',   '#url' => $url,   '#title' => t('This link was rendered') ];
use Drupal\Core\Url;  $rendable_link = [   '#type' => 'link',   '#title' => $this->t('Link title'),   '#url' => Url::fromRoute('YOUR_ROUTE'), ];
  
==============================
1069 at  Tue Oct 12 2021 13:27:52 GMT+0100 (GMT+01:00)
==============================
