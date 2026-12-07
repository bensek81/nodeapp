==============================
 htmlWebpackPlugin.options.title  
==============================
//vue.config.js module.exports = {   chainWebpack: config => {     config       .plugin('html')       .tap(args => {         args[0].title = "Popular films";         return args;       })   } }
// Put this into /vue.config.js module.exports = {   chainWebpack: config => {     config       .plugin('html')       .tap(args => {       args[0].title = '<Your new title>';	// Replace your title here       return args;     });   } };
//vue.config.js module.exports = {     chainWebpack: config => {         config             .plugin('html')             .tap(args => {                 args[0].title = "My Vue App";                 return args;             })     } } 
  
==============================
1883 at  Tue Oct 12 2021 13:29:18 GMT+0100 (GMT+01:00)
==============================
