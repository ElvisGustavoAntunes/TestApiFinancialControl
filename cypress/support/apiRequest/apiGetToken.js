Cypress.Commands.add('apiGetToken', (ambiente,execucao) => {
    const {email, password, apiUrl } = Cypress.env(ambiente);
    const body = {
        email,
        password,
    };
    const options = {
        method: 'POST',
        url: `${apiUrl}/users/authenticate`,
        headers: {'Content-Type': 'application/json'}, 
        body,
    };
    const requestMethod = execucao === "dev" ? cy.api : cy.request;
    
    return requestMethod(options).then((response) => {
        const accessToken = response.body.token
        Cypress.env('token', accessToken)
        cy.log('Token obtido com sucesso:', accessToken);
    })
})