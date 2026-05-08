describe('Validação de Campos Obrigatórios', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Não deve enviar formulário vazio', () => {

    cy.get('#demo')
      .click()

    cy.get('input[name="first_name"]')
      .should('be.visible')

  })

})
