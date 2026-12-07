171

Tue Oct 12 2021 11:50:14 GMT+0000 (temps universel coordonné)

 How to authenticate with atlassian's Personal data reporting API

# use one of your app users access tokens.headers = {
    "Authorization": f "Bearer {one_of_my_users_token}",
    "Accept": "Application/Json"
}

