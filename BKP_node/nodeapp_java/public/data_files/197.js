197

Tue Oct 12 2021 12:00:39 GMT+0000 (temps universel coordonné)

 How to rename file in java

// rename file in java example import java.io.*; public class RenameFile {    public static void main(String[] args) throws IOException    {       File oldFile = new File("D:\\Project\\flower.txt");       File newFile = new File("D:\\Project\\flowerbrackets.txt");       if(oldFile.renameTo(newFile))       {          System.out.println("Rename successful");       }       else       {          System.out.println("Rename failed");       }    } }

