describe('Testes de transferência de valores', () => {

    beforeEach( () => {
        cy.visit('/')
        cy.fixture('credentials').then(credentials => {
          cy.get('#username').click().type(credentials.valid.usuario)
          cy.get('#senha').click().type(credentials.valid.senha)
        })
        cy.contains('button', 'Entrar').click()

    })


    it('Transferência realizada com sucesso', () => {
      cy.get('label[for="conta-origem"]').parent().as('conta-origem') // dá um apelido (alias) para o que vem antes, ou seja, encontrar o elemento e seu pai
      cy.get('@conta-origem').click()
      cy.get('@conta-origem').contains('Maria Oliveira com saldo de').click()

      cy.get('label[for="conta-destino"]').parent().as('conta-destino') // dá um apelido (alias) para o que vem antes, ou seja, encontrar o elemento e seu pai
      cy.get('@conta-destino').click()
      cy.get('@conta-destino').contains('João da Silva com saldo de').click()

      cy.get('#valor').click().type('11')
      cy.contains('button', 'Transferir').click()

      cy.get('#toast-container').should('be.visible')
      cy.get('#toast-container').should('have.text', 'Transferência realizada!')

    })
 





})