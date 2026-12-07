187

Tue Oct 12 2021 12:00:38 GMT+0000 (temps universel coordonné)

 How to get any Number from user in Java

import java.util.Scanner;
public class Demo {
    public static void main(String[] args) {
            /* This reads the input provided by user          * using keyboard          */
            Scanner scan = new Scanner(System.in);
            System.out.print("Enter any number: "); // This method reads the number provided using keyboard         int num = scan.nextInt();          // Closing Scanner after the use         scan.close();                  // Displaying the number          System.out.println("The number entered by user: "+num);     } }

