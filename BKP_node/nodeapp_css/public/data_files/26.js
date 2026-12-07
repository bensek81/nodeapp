26

Tue Oct 12 2021 11:49:59 GMT+0000 (temps universel coordonné)

 @font-face css

@font - face { // Defining what the font will be called   font-family: thisSpecialFont;   // Linking to the font file   src: url(linkToFontFile.woff); } body {   font-family: thisSpecialFont; }
        @font - face {
            font - family: "Open Sans";
            src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"), url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
        }
        @font - face {
            font - family: "The name of your font for your file";
            src: url("The link to your .ttf or .otf file");
        }
        @font - face {
            font - family: "Open Sans";
            src: url("/fonts/OpenSans-Regular-webfont.woff2") format("woff2"), url("/fonts/OpenSans-Regular-webfont.woff") format("woff");
        }

