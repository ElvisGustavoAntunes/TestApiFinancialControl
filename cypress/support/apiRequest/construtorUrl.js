const ambiente = Cypress.env('ambiente') || 'homologacao';

const apiUrl = Cypress.env(ambiente).apiUrl;

Cypress.Commands.add('constutorUrl', (VO, tipoAcao, parametroConsulta) => {
    const endPoint = VO.apiPath[tipoAcao];
    const url = `${apiUrl}/${endPoint}${parametroConsulta ? `/${parametroConsulta}` : ''}`;
    cy.log(`URL construída: ${url}`);
    return cy.wrap(url);
})