Cypress.Commands.add('loginUI', (email, password) => {
  cy.visit('/');
  cy.url().should('include', 'hudl.com');
  cy.get('[data-qa-id="login-select"]').first().should('be.visible').click();
  cy.get('[data-qa-id="login-hudl"]').first().should('be.visible').click();
  cy.wait(3000)
  cy.get('input[name="username"]').first().should('be.visible').type(email);
  cy.get('button[class*="_button-login-id"]').first().should('be.enabled').click();
  cy.get('input[id="password"]').first().should('be.visible').type(password, { log: false });
  cy.get('button[class*="_button-login-password"]').first().should('be.enabled').click();
});

Cypress.Commands.add('loginPersisted', (email, password) => {
  cy.session([email], () => {
    cy.loginUI(email, password);
    cy.url({ timeout: 20000 }).should('not.contain', '/login');
    cy.get('body').should('be.visible');
  });
});