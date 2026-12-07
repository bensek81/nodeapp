17

Tue Oct 12 2021 12:00:20 GMT+0000 (temps universel coordonné)

 .charat() java

The charAt() method returns the character at the specified index in a string.The index of the first character is 0, the second character is 1, and so on.String myStr = "Hello";
char result = myStr.charAt(0);
System.out.println(result);
o / p: H
// String charAt() method in java example public class StringCharAtMethodJava {    public static void main(String[] args)    {       String strInput = "HelloWorldJava";       char ch1 = strInput.charAt(1);       char ch2 = strInput.charAt(6);       char ch3 = strInput.charAt(10);       System.out.println("Character at 1st index is: " + ch1);       System.out.println("Character at 6th index is: " + ch2);       System.out.println("Character at 10th index is: " + ch3);    } }

