112

Tue Oct 12 2021 11:27:37 GMT+0000 (temps universel coordonné)

 Import "django.core.urlresolvers" could not be resolved

#Django 2.0 removes the django.core.urlresolvers module, #which was moved to django.urls in version 1.10.#You should change any
import to use django.urls instead, like this: from django.urls
import reverse

