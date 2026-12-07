1280

Mon Oct 11 2021 22:03:54 GMT+0000 (temps universel coordonné)

 django allauth

1. pip install django - allauth 2. INSTALLED_APPS = ['django.contrib.auth', 'django.contrib.messages', 'django.contrib.sites', 'allauth', 'allauth.account', 'allauth.socialaccount', ] 3. AUTHENTICATION_BACKENDS = ['django.contrib.auth.backends.ModelBackend', 'allauth.account.auth_backends.AuthenticationBackend', ] 4. SITE_ID = 1 5. urlpatterns = [path('accounts/', include('allauth.urls')), ]
pip install django - allauth
SOCIALACCOUNT_PROVIDERS = {
    'google': {
        # For each OAuth based provider,
        either add a ``
        SocialApp``
        #(``
            socialaccount``
            app) containing the required client # credentials,
        or list them here: 'APP': {
            'client_id': '123',
            'secret': '456',
            'key': ''
        }
    }
}

