182

Tue Oct 12 2021 12:00:38 GMT+0000 (temps universel coordonné)

 How to create directory in java

String path = ...File pathAsFile = new File(path);
if (!Files.exists(Paths.get(path))) {
    pathAsFile.mkdir();
}
package com.mkyong.file;
import java.io.File;
public class CreateDirectoryExample {
    public static void main(String[] args) {
        File file = new File("C:\\Directory1");
        if (!file.exists()) {
            if (file.mkdir()) {
                System.out.println("Directory is created!");
            } else {
                System.out.println("Failed to create directory!");
            }
        }
        File files = new File("C:\\Directory2\\Sub2\\Sub-Sub2");
        if (!files.exists()) {
            if (files.mkdirs()) {
                System.out.println("Multiple directories are created!");
            } else {
                System.out.println("Failed to create multiple directories!");
            }
        }
    }
}
// mkdir() method in java example import java.io.*; public class CreateDirectory {    public static void main(String[] args)    {       File directory = new File("D:\\DirectoryExample");       if(!directory.exists())       {          if(directory.mkdir())          {             System.out.println("Directory is created");          }          else          {             System.out.println("Directory not created");          }       }    } }
new File("pathToFile").mkdir();
// mkdirs() method in java example import java.io.File; public class CreateDirectoryDemo {    public static void main(String[] args)    {       File directory = new File("D:\\DirectoryExample\\subdirectory1\\subdirectory2");       if(!directory.exists())       {          if(directory.mkdirs())          {             System.out.println("Sub directories created");          }          else          {             System.out.println("Sub directories not created");          }       }    } }
Path path = Paths.get("/home/mkyong/a/b/c/"); //java.nio.file.Files;     Files.createDirectories(path);

