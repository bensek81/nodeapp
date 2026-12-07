==============================
 get pods on specific node  
==============================
kubectl get pods -n $namespace -o wide --field-selector spec.nodeName=$node
  
==============================
1401 at  Tue Oct 12 2021 13:28:30 GMT+0100 (GMT+01:00)
==============================
