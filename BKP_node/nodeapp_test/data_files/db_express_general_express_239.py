==============================
express  nuxt looks for npm modules on express  
==============================
I found Nuxt build will not bundle files in node_modules,
so if you want to bundle all dependencies into .nuxt, you should use:
________________________
nuxt build --standalone |
________________________|
see here: https://github.com/nuxt/nuxt.js/issues/4292  
==============================
239 at  Fri Oct 22 2021 12:16:18 GMT+0100 (GMT+01:00)
==============================
