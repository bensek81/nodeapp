482

Mon Oct 04 2021 19:24:51 GMT+0100 (GMT+01:00)

  code-examples  javascript  dynamic component angular parameters  ?

const factory = this.componentFactoryResolver.resolveComponentFactory(LoginComponent);
const component: ComponentRef < LoginComponent > = this.viewContainerRef.createComponent(factory);
component.instance.user = "prop 1";
component.instance.input2 = "prop 2";

