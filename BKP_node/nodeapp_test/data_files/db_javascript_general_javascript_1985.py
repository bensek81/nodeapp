==============================
 invert binary tree javascript  
==============================
function invertTree(head) {   if (head) {     var temp = head.left;     head.left = head.right;     head.right = temp;      invertTree(head.left);     invertTree(head.right);   }    return head; } 
  
==============================
1985 at  Tue Oct 12 2021 13:29:29 GMT+0100 (GMT+01:00)
==============================
