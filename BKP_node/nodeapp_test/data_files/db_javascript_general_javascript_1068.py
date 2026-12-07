==============================
 drupal 8 get page node  
==============================
// Get page node. $node = \Drupal::routeMatch()->getParameter('node');  // Get page entity. $params = \Drupal::routeMatch()->getParameters()->all(); $entity = reset($params); 
  
==============================
1068 at  Tue Oct 12 2021 13:27:52 GMT+0100 (GMT+01:00)
==============================
