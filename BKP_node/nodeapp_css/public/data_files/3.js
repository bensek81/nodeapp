3

Tue Oct 12 2021 11:49:56 GMT+0000 (temps universel coordonné)

 !important in css

#content ul li {
    color: red;
}
ul li {
    color: blue!important; /* overrides the red color */
}
body {
    font - family: verdana, arial!important;
}
div {
    width: 100 % !important;
}
/* The !important property in CSS means that all subsequent rules on an element are to be ignored, and the rule denoted by !important is to be applied. This rule overrides all previous styling rules -- the !important property increases its priority. */
h1 {
    background - color: red!important; /* Syntax */
} /* The !important property is mentioned immediately before the semicolon */
/* Applying css property to an element is like latest or last added css file styling will override all the design of HTML element. for e.g. added three css file in html document line by line <link rel="" href="stylesheet1.css"> <link rel="" href="stylesheet2.css"> <link rel="" href="stylesheet3.css">  so from above file adding stylesheet3.css will override all duplicate styling.  and if you want to more priorities your css then add inline css.  But in critical sitution like if we don't want override any sytling of an specific element. then we use !important in css property value.  !important is always on highest priority it works like styling that sticks to any element and never going to removed unless you remove !important from css property value. */
Syntax: div {
    width: 100 % !important;
} /* I hope that above description about !important in css will help you. Namaste */
min - width: 100 % !important;

