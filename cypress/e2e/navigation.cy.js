describe('Navegação da Aplicação', () => {

  it('Deve acessar página principal corretamente', () => {

    cy.visit('/')

    cy.url()
      .should('include', 'phptravels')

    cy.contains('Demo')
      .should('be.visible')

  })

})
