describe('Login', () => {
  
  beforeEach( () => {
    // Arrange

    //  cy.visit('/')   esse comando usa a baseUrl definida no config.js dentro do elemento e2e

    // agora, utilizaremos o visit dentro de um cy.env para pegar as variáveis de ambiente no arquivo config.js, dentro do elemento env:
    cy.env(['baseUrl_stage']).then( ({baseUrl_stage}) => {
      cy.visit(baseUrl_stage)
    })

    cy.screenshot('login')

  })


  it('Login com dados válidos deve permitir entrada no sistema', () => {

    // Act
    cy.fazerLogin()

    // Assert
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
  })

  it('Login com dados inválidos deve apresentar mensagem de erro', () => {

    // Act
    cy.loginCredInv()
    cy.screenshot('tela após acesso')

    // Assert
    cy.toastVisible()
    cy.toastValidation('Erro no login. Tente novamente.')
  })
})