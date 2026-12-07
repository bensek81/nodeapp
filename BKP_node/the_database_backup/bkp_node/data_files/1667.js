1667

Mon Oct 04 2021 19:27:35 GMT+0100 (GMT+01:00)

  code-examples  javascript  nuxt-property-decorator watch  ?

import {
    Watch,
} from "nuxt-property-decorator"
@Component({
    components: {
        comp
    },
}) export class MyComponent extends Vue {
    @Watch("child") onChildChanged(val: string, oldVal: string) {}
}

