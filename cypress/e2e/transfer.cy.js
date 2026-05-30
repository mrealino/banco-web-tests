describe('Testes de transferência de valores', () => {

    beforeEach( () => {
        cy.visit('/')
        cy.fazerLogin()

    })


    it('Transferência realizada com sucesso', () => {
      // Act
      cy.realizarTransferência('Maria Oliveira', 'João da Silva', '11')

      // Assert
      cy.toastVisible()
      cy.toastValidation('Transferência realizada!')

    })
 

    it('Erro em transferência sem token com valor maior que 5k', () => {
      // Act 
      cy.realizarTransferência('Maria Oliveira', 'João da Silva', '5001')
      // Assert
      cy.toastVisible()
      cy.toastValidation('Autenticação necessária para transferências acima de R$5.000,00.')

    })
 



})