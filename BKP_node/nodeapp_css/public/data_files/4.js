4

Tue Oct 12 2021 11:49:56 GMT+0000 (temps universel coordonné)

 "graphql.print"

Cypress.Commands.add('createUser', ({
    email,
    name,
    password
}) => {
    cy.request('POST', Cypress.env('apiEndpoint'), {
        query: print(SIGNUP),
        variables: {
            input: {
                email,
                name,
                password
            }
        }
    });
});

