Cypress.Commands.add('construirChamada', (url, payload) => {
    const token = Cypress.env('token');

    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
    };
    const chamada = {
        
    }
})