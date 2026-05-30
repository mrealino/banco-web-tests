Cypress.Commands.add('fazerLogin', () => {
      cy.fixture('credentials').then(c => {
      cy.get('#username').click().type(c.valid.usuario)
      cy.get('#senha').click().type(c.valid.senha)
    })
    cy.contains('button', 'Entrar').click()

})


Cypress.Commands.add('loginCredInv', () => {
      cy.fixture('credentials').then(c => {
      cy.get('#username').click().type(c.invalid.usuario)
      cy.get('#senha').click().type(c.invalid.senha)
    })
    cy.contains('button', 'Entrar').click()
})