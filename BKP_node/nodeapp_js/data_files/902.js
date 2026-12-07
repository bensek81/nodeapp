902

Mon Oct 04 2021 19:25:39 GMT+0100 (GMT+01:00)

  code-examples  javascript  invert binary tree javascript  ?

function invertTree(head) {
    if (head) {
        var temp = head.left;
        head.left = head.right;
        head.right = temp;
        invertTree(head.left);
        invertTree(head.right);
    }
    return head;
}

