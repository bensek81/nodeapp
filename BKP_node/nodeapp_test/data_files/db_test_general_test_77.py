==============================
How to Run Java Programs in Ubuntu  
==============================
Step 1: Install Java compiler
javac --version
sudo apt install default-jdk
Step 2: Compile Java program in Linux
You need to have a Java program file for this reason. Let’s say you create a new Java program file named HelloWorld.java and it has the following content:
class HelloWorld{  
    public static void main(String args[]){  
     System.out.println("Hello World");  
    }  
} 
javac HelloWorld.java
If there is no error, the above command produces no output.
Step 3: Run the Java class file
java HelloWorld  
==============================
77 at  Fri Sep 24 2021 10:40:57 GMT+0100 (GMT+01:00)
==============================
