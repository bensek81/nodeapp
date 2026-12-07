155

Tue Oct 12 2021 11:50:13 GMT+0000 (temps universel coordonné)

 Fonts for css

@font - face {
    font - family: "Name of the font"; /*eg Ubuntu*/
    src: url("your/path/to/the.font");
}
p {
    font - family: "Ubuntu";
} <
style > .sansserif {
    font - family: Arial, Helvetica, sans - serif;
} < /style>
p {
    font: italic small - caps bold 12 px / 30 px Georgia,
    serif;
} /* The font property is a shorthand property for: font-style font-variant font-weight font-size/line-height font-family */
p {
    font - family: garamond, serif;
}
#example {
    font - style: normal; /* no specification, default */
    font - style: italic; /* font is italic */
    font - style: oblique; /* font is italic, even if italic letters are not specified for font family */
    font - style: inherit; /* inherit property from parent */
    font - style: initial; /* default value */
}
fonts.google.com

