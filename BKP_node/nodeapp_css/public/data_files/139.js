139

Tue Oct 12 2021 11:50:11 GMT+0000 (temps universel coordonné)

 Display css

div {
    width: 80 px;height: 80 px;background - color: skyblue;
}.tourne {
    transform: rotate(45 deg); /* &Eacute;quivalent &agrave; rotateZ(45deg) */ background - color: pink;
}
style = "display:none"
#tinynav1 {
    display: none
}
.d_in {
    display: inline; /* This causes a block-level element to act like an inline element. */
}.d_b {
    display: block; /* This causes an inline element to act like a block-level element. */
}.d_in_b {
    display: inline - block; /* This causes a block-level element to flow like an inline element    	   	Compared to display: inline, the major difference is that   	display: inline-block allows to set a width and height on the element. 	Also, with display: inline-block, the top and bottom margins/paddings    	are respected, but with display: inline they are not.      */
}.d_n {
    display: none; /* This hides an element from the page. */
}
display: none;
display: block;
display: inline;
/******************* BASIC BLOCK DISPLAY **********************/
/**************** Block display Elements  *********************/ /*Elements that block any other elements from being in the  same line. You can change the width from being the maximum  width of the page, but you can&acute;t put elements side by side */
tag_name {
    display: block;
} /*Exemple of default block display elements:*/ < h1 > ... < /h1> <p> ... </p > /**************** Inline display Elements  *********************/ /*They are the type of blocks that only take up the minimum space  required (both in width and height). You can place these types of  blocks side by side (on the same line) but you cannot change their  dimensions */ tag_name {
        display: inline;
    } /*Exemple of default inline display elements:*/ < spans > ... < /spans> <img> ... </img > < a > ... < /a>   / ** ** ** ** ** ** * Inline - block display Elements ** ** ** ** ** ** ** ** * / / * They take the best of the two other types above.You can put elements side by side(on the same line) and you can change this block width and height * /  tag_name {     display: inline-block; }   / ** ** ** ** ** ** ** ** * None display Elements ** ** ** ** ** ** ** ** ** ** / / * This block will never appear on your webpage and will never interact with the other elements(it doesn 't take up space) */  tag_name {     display: none; }

