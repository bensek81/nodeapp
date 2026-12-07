==============================
 vue watch deep property  
==============================
watch: {   item: {      handler(val){        // do stuff      },      deep: true   } } 
export default {   name: 'ColorChange',   props: {     colors: {       type: Array,       required: true,     },   },   watch: {     colors: {       // This will let Vue know to look inside the array       deep: true,        // We have to move our method to a handler field       handler(value) {         console.log('The list of colors has changed!', value);       }     }   } }
... watch:{     'item.someOtherProp'(newVal){         //to work with changes in "myArray"     },     'item.prop'(newVal){         //to work with changes in prop     } }
  
==============================
4698 at  Tue Oct 12 2021 13:34:07 GMT+0100 (GMT+01:00)
==============================
