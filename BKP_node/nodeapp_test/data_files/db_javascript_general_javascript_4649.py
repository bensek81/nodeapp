==============================
 v-switch vuex store  
==============================
import { mapState } from "vuex";  computed: {     ...mapState(["settings"]),     computedProperty: {       get() {         return this.settings.valueInState;       },       set(valuePassedThrough) { //the value is passed through the v-model automatically         this.$store.dispatch(`storeAction`, valuePassedThrough);       }     } }
  
==============================
4649 at  Tue Oct 12 2021 13:34:02 GMT+0100 (GMT+01:00)
==============================
