581

Mon Oct 04 2021 19:25:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  gdscript add child node  ?

in gdscript, write: var node = Node.new();
# You can use any node class here, not just the
default func _ready(): # Put some code here to modify the node variable(usually just change some # properties, or connect some signals) add_child(node)

