627

Tue Oct 12 2021 10:54:38 GMT+0100 (GMT+01:00)

 count database access django

> > >
from
  django.conf import settings > > > settings.DEBUG = True > > >
from
  django.db import connection > > > Model.objects.count() > > > # python 3 uses print() > > > print(len(connection.queries)) 1

