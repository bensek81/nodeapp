==============================
 generate random number in java  
==============================
import java.util.Random;  Random rand = new Random();  // Obtain a number between [0 - 49]. int n = rand.nextInt(50);  // Add 1 to the result to get a number from the required range // (i.e., [1 - 50]). n += 1;
import java.util.Random;  Random rand = new Random(); int maxNumber = 10;  int randomNumber = rand.nextInt(maxNumber) + 1;  System.out.println(randomNumber);
import java.util.Random;  class scratch{     public static void main(String[] args) {         Random rand = new Random();         System.out.println( rand.nextInt(5) );         //prints a random Int between 0 - 4 (including 0 & 4);     } }
import java.lang.Math;  int randomNumber;  int minimum = 1; int maximum = 10 - minimum;  randomNumber = (int)((Math.random()*maximum) + minimum);  System.out.println("Random Number (Between 1-10): " + randomNumber);
// java.util.random example import java.util.Random; public class JavaRandomClass {    public static void main(String[] args)    {       Random random = new Random();       // random integers in range 0 to 999        int randInt1 = random.nextInt(1000);        int randInt2 = random.nextInt(1000);       // printing random integers       System.out.println("Random Integers: " + randInt1);        System.out.println("Random Integers: " + randInt2);       // here we are generating Random doubles       double randDou1 = random.nextDouble();        double randDou2 = random.nextDouble();       // printing random doubles       System.out.println("Random Doubles: " + randDou1);        System.out.println("Random Doubles: " + randDou2);    } }
double x = (Math.random()*((max-min)+1))+min;
  
==============================
1313 at  Tue Oct 12 2021 13:28:21 GMT+0100 (GMT+01:00)
==============================
