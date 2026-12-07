95

Tue Oct 12 2021 11:50:06 GMT+0000 (temps universel coordonné)

 CSS Global variables

: root {
    --main - bg - color: coral;
}
#div1 {
    background - color: var (--main - bg - color);
}
#div2 {
    background - color: var (--main - bg - color);
}: root {
    --global--color - primary: #28303d; }  a { 	color: var(--global--color-primary); }  .social-icons a { 	background: var(--global--color-primary); }
/* "css variables" */ /* not for ie but good for Edge and other browser :D */  /*  By declaring a custom property on the :root pseudo-class  and using it where needed throughout the document */ :root {   --primary-bg: # 8 a2be2;
    --btn - font - size: 18 px;
    --btn - padding: 10 px 15 px;
}.btn - primary {
    background - color: var (--primary);
    font - size: var (--btn - font - size);
    padding: var (--btn - padding);
    color: #E2E2E2;
}

