2053

Mon Oct 04 2021 19:28:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  v-switch vuex store  ?

import {
    mapState
} from "vuex";
computed: {
        ...mapState(["settings"]),
        computedProperty: {
            get() {
                return this.settings.valueInState;
            },
            set(valuePassedThrough) { //the value is passed through the v-model automatically         this.$store.dispatch(`storeAction`, valuePassedThrough);       }     } }

