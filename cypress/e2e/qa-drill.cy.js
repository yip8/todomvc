describe('QA drill', () => {
  it('shows the TodoMVC heading', () => {
    cy.visit('/react/dist');
    cy.get('h1').should('have.text', 'todos');
  });
});
