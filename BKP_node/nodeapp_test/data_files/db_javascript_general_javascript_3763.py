==============================
 nuxt-property-decorator watch  
==============================
import {   Watch, } from "nuxt-property-decorator"  @Component({   components: { comp }, }) export class MyComponent extends Vue {   @Watch("child")   onChildChanged(val: string, oldVal: string) {} }
  
==============================
3763 at  Tue Oct 12 2021 13:32:33 GMT+0100 (GMT+01:00)
==============================
