describe('Formulário Demo PHPTRAVELS', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Deve preencher e enviar formulário com sucesso', () => {

    cy.fixture('users').then((data) => {

      cy.get('input[name="first_name"]')
        .should('be.visible')
        .type(data.user.firstName)

      cy.get('input[name="last_name"]')
        .type(data.user.lastName)

      cy.get('input[name="business_name"]')
        .type(data.user.business)

      cy.get('input[name="email"]')
        .type(data.user.email)

      cy.get('#number')
        .type('5')

      cy.get('#demo')
        .click()

    })

  })

})
