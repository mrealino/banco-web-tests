Cypress.Commands.add('realizarTransferência', (contaOrigem, contaDestino, valor) => {
      cy.comboboxSelect('conta-origem', contaOrigem)
      cy.comboboxSelect('conta-destino', contaDestino)
      cy.get('#valor').click().type(valor)
      cy.contains('button', 'Transferir').click()
  
})