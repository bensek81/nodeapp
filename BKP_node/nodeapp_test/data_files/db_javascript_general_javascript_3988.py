==============================
 react js installation steps  
==============================
npx create-react-app my-app cd my-app npm start
npx create-react-app <appname>  //  eg:  npx create-react-app blog cd <appname>  // cd blog npm start  //runs on localhost:3000
const path = require('path'); const HtmlWebpackPlugin = require('html-webpack-plugin');  module.exports = {    entry: './main.js',    output: {       path: path.join(__dirname, '/bundle'),       filename: 'index_bundle.js'    },    devServer: {       inline: true,       port: 8001    },    module: {       rules: [          {             test: /\.jsx?$/,             exclude: /node_modules/,             loader: 'babel-loader',             query: {                presets: ['es2015', 'react']             }          }       ]    },    plugins:[       new HtmlWebpackPlugin({          template: './index.html'       })    ] }
  
==============================
3988 at  Tue Oct 12 2021 13:32:55 GMT+0100 (GMT+01:00)
==============================
