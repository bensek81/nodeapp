==============================
 dynamic component angular parameters  
==============================
 const factory = this.componentFactoryResolver.resolveComponentFactory(LoginComponent);     const component: ComponentRef<LoginComponent> = this.viewContainerRef.createComponent(factory);     component.instance.user = "prop 1";     component.instance.input2 = "prop 2";
  
==============================
1073 at  Tue Oct 12 2021 13:27:53 GMT+0100 (GMT+01:00)
==============================
