1540

Mon Oct 04 2021 19:27:18 GMT+0100 (GMT+01:00)

  code-examples  javascript  loopback create many  ?

this.productApi.create([{
    name: "Toy Car"
}, {
    name: "Purse"
}, {
    name: "Charger"
}]).subscribe((res) => console.log(res))

