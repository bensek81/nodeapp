==============================
 vue property decorator mixins  
==============================
// mixins.js import Vue from 'vue' import Component from 'vue-class-component'  // You can declare mixins as the same style as components. @Component export class Hello extends Vue {   hello = 'Hello' }  @Component export class World extends Vue {   world = 'World' }  // Component.vue import Component, { mixins } from 'vue-class-component' import { Hello, World } from './mixins'  // Use `mixins` helper function instead of `Vue`. // `mixins` can receive any number of arguments. @Component export class HelloWorld extends mixins(Hello, World) {   created () {     console.log(this.hello + ' ' + this.world + '!') // -> Hello World!   } }
  
==============================
4692 at  Tue Oct 12 2021 13:34:07 GMT+0100 (GMT+01:00)
==============================
