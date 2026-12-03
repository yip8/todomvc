describe('QA drill', () => {
  it('shows the TodoMVC heading', () => {
    cy.visit('/examples/react/dist/');
    cy.get('h1').should('have.text', 'Intentional QA drill failure');
  });
});
