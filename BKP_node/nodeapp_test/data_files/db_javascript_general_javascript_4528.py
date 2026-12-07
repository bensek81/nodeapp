==============================
 this.$set  
==============================
this.$set(this.someObject, 'property', 'value')
Vue.set(vm.someObject, 'propertyName', value) // Or using alias this.$set(this.someObject, 'propertyName', value) // For an array, simply repalce propertyName with the index this.$set(this.someArray, indexOfItem, value) // Or assign new props to an object this.someObject = Object.assign({}, this.someObject, { a: 1, b: 2 })
  
==============================
4528 at  Tue Oct 12 2021 13:33:49 GMT+0100 (GMT+01:00)
==============================
