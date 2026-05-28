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
    cy.fixture('credentials').then(c => {
      cy.get('#username').click().type(c.valid.usuario)
      cy.get('#senha').click().type(c.valid.senha)
    })
    cy.get('#login-section > .btn').click()

    // Assert
    cy.contains('h4', 'Realizar Transferência').should('be.visible')
  })

  it('Login com dados inválidos deve apresentar mensagem de erro', () => {

    // Act
    cy.fixture('credentials').then(c => {
      cy.get('#username').click().type(c.invalid.usuario)
      cy.get('#senha').click().type(c.invalid.senha)
    })
    cy.contains('button', 'Entrar').click()
    cy.screenshot('tela após acesso')

    // Assert
    cy.get('.toast').should('be.visible')
    cy.get('.toast').should('have.text', 'Erro no login. Tente novamente.')
  })
})