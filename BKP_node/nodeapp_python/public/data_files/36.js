36

Tue Oct 12 2021 11:27:29 GMT+0000 (temps universel coordonné)

 AttributeError: module 'django.contrib.auth.views' has no attribute 'login'

from django.contrib.auth
import views as auth_views urlpatterns = [url(r '^login/$', auth_views.LoginView.as_view(template_name = "useraccounts/login.html"), name = "login"), ]

