class HomePage {
  assertTopNav() {
    return cy.get('nav, [aria-label="main navigation"], [data-testid="top-nav"]', { timeout: 15000 })
        .should('be.visible');
  }

  verifyAuthenticated() {
    cy.location('pathname', { timeout: 15000 }).should('not.contain', '/login');
    this.assertTopNav();
  }
}

export default new HomePage();