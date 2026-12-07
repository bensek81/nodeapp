627

Mon Oct 04 2021 19:25:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  get pods on specific node  ?

kubectl get pods - n $namespace - o wide--field - selector spec.nodeName = $node

