165

Tue Oct 12 2021 11:36:41 GMT+0000 (temps universel coordonné)

 C if

if (condition) { //Block of C statements here      //These statements will only execute if the condition is true }
    #include <studio.h> int main() {   if (logic goes here)   {     CODE   }   else if (logic)   {     CODE   }   else{     CODE   }   return 0 }

    if ( < condition > ) {
        < code >
    } else if ( < condition > ) {
        < code >
    } else {
        < code >
    } /* example */
    int money = 50;
    if (money < 15) {
        go_home();
    } else if (money >= 600) {
        buy_all();
    } else {
        buy_tickets(money / 15);
    } /* You can chain together as many else ifs as you want. But if there are too many it will make the code hard to understand. In that case I would  recommend trying other solutions. */
    if (TRUE) {
        /* Execute these statements if TRUE */ } else {
        /* Execute these statements if FALSE */ }
    if (false) {} else {}
    return 0;
    if (test expression1) { // statement(s) } else if(test expression2) {    // statement(s) } else if (test expression3) {    // statement(s) } . . else {    // statement(s) }

