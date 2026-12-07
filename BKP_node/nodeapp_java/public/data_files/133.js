133

Tue Oct 12 2021 12:00:32 GMT+0000 (temps universel coordonné)

 Error:java: Source option 5 is no longer supported. Use 6 or later.

< properties > < maven.compiler.source > 1.8 < /maven.compiler.source>     <maven.compiler.target>1.8</maven.compiler.target > < /properties> <
    plugin > < groupId > org.apache.maven.plugins < /groupId>         <artifactId>maven-compiler-plugin</artifactId > < configuration > < source > 1.7 < /source>             <target>1.7</target > < /configuration>     </plugin >

