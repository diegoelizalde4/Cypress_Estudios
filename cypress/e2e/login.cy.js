//Describe function is how we define a group of tests
describe('Demo Login Page', () => {
    it('should load the page and display the login form', async () => {
        cy.visit('Index.html')

        cy.get('h1').should('contain', 'Welcome to the demo app')
        cy.get('#username').should('be.visible')
        cy.get('#password').should('exist')
        cy.get('button[type="submit"]').should('have.text', 'Login')
    })
})
