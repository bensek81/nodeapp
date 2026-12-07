102

Tue Oct 12 2021 12:00:29 GMT+0000 (temps universel coordonné)

 Continue statement in java

int i = 0;
while (i < 10) {
    if (i % 2 == 0) {
        i++;
        continue; // If it's pair we return to the while   }   System.out.println(i);// If is not we print it.   i++; }
        // continue in java example import java.util.*; public class ContinueJavaExample  {    public static void main(String[] args)     {       for(int a = 1; a <= 10; a++)       {          if(a % 2 != 0)          {             continue;          }          System.out.println(a + " ");       }    } }
        int i = 0;
        while (i < 10) {
            if (i == 4) {
                i++; //why do I need this line ?     continue;   }   System.out.println(i);   i++; }
                int number = 4;
                int finalnum = 20;
                while (number <= finalnum) {
                    number++;
                    if (number % 2 != 0) { //Each odd number restarts the loop               continue;             }             System.out.println("Even Number!: "+ number);         }     }//EOM

