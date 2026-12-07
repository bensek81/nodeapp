16

Tue Oct 12 2021 12:00:20 GMT+0000 (temps universel coordonné)

 -Xlint:deprecation

//add to android project level build.gradle allprojects {     gradle.projectsEvaluated {         tasks.withType(JavaCompile) {             options.compilerArgs << "-Xlint:unchecked" << "-Xlint:deprecation"         }     } }

