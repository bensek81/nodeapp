169

Tue Oct 12 2021 11:50:14 GMT+0000 (temps universel coordonné)

 How to access a value defined in the application.properties file in Spring Boot

@Value("${userBucket.path}") private String userBucketPath;
(Assumes you have a property in application.properties called userbucket.path)

