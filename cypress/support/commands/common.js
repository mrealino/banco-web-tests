Cypress.Commands.add('toastValidation', mensagem => {
  cy.get('.toast').should('have.text', mensagem)

})

Cypress.Commands.add('toastVisible', () => {
  cy.get('.toast').should('be.visible')
})

Cypress.Commands.add('comboboxSelect', (label, opcao) => {
    cy.get(`label[for="${label}"]`).parent().as(`${label}`) // dá um apelido (alias) para o que vem antes, ou seja, encontrar o elemento e seu pai
    cy.get(`@${label}`).click()
    cy.get(`@${label}`).contains(opcao).click()

})