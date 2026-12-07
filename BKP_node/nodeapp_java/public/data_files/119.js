119

Tue Oct 12 2021 12:00:31 GMT+0000 (temps universel coordonné)

 D/NetworkSecurityConfig: No Network Security Config specified, using platform default

< ? xml version = "1.0"
encoding = "utf-8" ? > < network - security - config > < base - config cleartextTrafficPermitted = "true" / > < /network-security-config> <
    uses - library android : name = "org.apache.http.legacy"
android: required = "false" / >
    android: usesCleartextTraffic = "true"
android: networkSecurityConfig = "@xml/network_security_config"

