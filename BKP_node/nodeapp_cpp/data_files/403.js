403

Mon Oct 04 2021 19:24:41 GMT+0100 (GMT+01:00)

  code-examples  javascript  cypress clear session storage  ?

cy.window().then((win) => {
    win.sessionStorage.clear()
})

