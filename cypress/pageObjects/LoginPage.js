class LoginPage {
  visit() {
    cy.visit('/');
    return this;
  }

  loginDropdownButton() {
    return cy.get('[data-qa-id="login-select"]').first();
  }

  hudlLoginOption() {
    return cy.get('[data-qa-id="login-hudl"]').first();
  }

  email() {
    return cy.get('input[name="username"], input[id="username"]').first();
  }

  password() {
    return cy.get('input[id="password"], input[name="password"]').first();
  }

  emailContinueButton() {
    return cy.get('button[class*="_button-login-id"]').first();
  }

  passwordContinueButton() {
    return cy.get('button[class*="_button-login-password"]').first();
  }

  errorBanner() {
    return cy.get('#error-element-password, [data-error-code="wrong-email-credentials"], .ulp-input-error-message').first();
  }

  fillEmail(email) {
    this.email().clear().type(email);
    this.emailContinueButton().click();
    return this;
  }

  fillPassword(password) {
    this.password().clear().type(password, { log: false });
    this.passwordContinueButton().click();
    return this;
  }

  login(email, password) {
    this.loginDropdownButton().click();
    this.hudlLoginOption().click();
    this.fillEmail(email);
    this.fillPassword(password);
    return this;
  }

  visitLoginPage() {
    cy.visit('/login');
    this.email().should('be.visible').and('be.enabled');
  }

  loginWithValidCredentials() {
    const email = Cypress.env('email');
    const password = Cypress.env('password');
    this.validateCredentials(email, password);
    cy.loginPersisted(email, password);
    cy.visit('/', { timeout: 120000 });
  }

  loginWithInvalidPassword() {
    const email = Cypress.env('email');
    cy.fixture('testData').then((testData) => {
      this.validateCredentials(email);
      this.visit();
      this.login(email, testData.passwords.invalid);
    });
  }

  loginWithInvalidEmail() {
    const password = Cypress.env('password');
    cy.fixture('testData').then((testData) => {
      this.validateCredentials(testData.users.invalidEmail, password);
      this.visit();
      this.login(testData.users.invalidEmail, password);
    });
  }

  enterInvalidEmailFormat(invalidEmail) {
    this.visitLoginPage();
    this.fillEmail(invalidEmail);
  }

  enterValidEmail(validEmail) {
    this.visitLoginPage();
    this.fillEmail(validEmail);
  }

  validateCredentials(email, password = null) {
    expect(email).to.be.a('string').and.not.be.empty;
    if (password) {
      expect(password).to.be.a('string').and.not.be.empty;
    }
  }

  verifyErrorMessage() {
    this.errorBanner()
      .should('be.visible', { timeout: 15000 })
      .should(($banner) => {
        const text = $banner.text().toLowerCase();
        expect(text).to.match(/invalid|incorrect|try again/);
      });
  }

  verifyStillOnLoginPage() {
    cy.location('pathname').should('contain', '/login');
  }

  verifyInvalidEmailFormatError() {
    cy.get('#error-cs-email-invalid')
      .should('be.visible')
      .should('contain.text', 'Enter a valid email.');
  }
}

export default new LoginPage();