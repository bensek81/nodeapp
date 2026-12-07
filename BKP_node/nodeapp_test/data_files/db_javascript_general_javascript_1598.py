==============================
 how to convert a queryset into json string  
==============================
# Simply wrap the queryset in a list  data = list(queryset.values())  # Hint: need to use .values() not .all()
  
==============================
1598 at  Tue Oct 12 2021 13:28:50 GMT+0100 (GMT+01:00)
==============================
