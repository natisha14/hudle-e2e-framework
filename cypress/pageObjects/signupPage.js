class SignupPage {
  visitLoginPage() {
    cy.visit('/login');
    cy.url().should('contain', '/login');
  }

  createAccountLink() {
    return cy.get('a[href*="/u/signup/identifier"]').contains('Create Account');
  }

  createAccountHeading() {
    return cy.get('h1').contains('Create Account');
  }

  firstNameField() {
    return cy.get('input[name="ulp-first-name"], input[id="first-name"]');
  }

  lastNameField() {
    return cy.get('input[name="ulp-last-name"], input[id="last-name"]');
  }

  emailField() {
    return cy.get('input[name="email"], input[id="email"]');
  }

  continueButton() {
    return cy.get('button[class*="_button-signup-id"], button[data-action-button-primary="true"]').contains('Continue');
  }

  fillFirstName(firstName = 'Hudl') {
    this.firstNameField().clear().type(firstName);
    return this;
  }

  fillLastName(lastName = 'User') {
    this.lastNameField().clear().type(lastName);
    return this;
  }

  fillEmail(email = 'hudl@gmail.com') {
    this.emailField().clear().type(email);
    return this;
  }

  clickContinue() {
    this.continueButton().click();
    return this;
  }

  navigateToSignup() {
    this.visitLoginPage();
    this.createAccountLink().click();
  }

  fillSignupForm(firstName = 'Hudl', lastName = 'User', email = 'hudl@gmail.com') {
    this.fillFirstName(firstName);
    this.fillLastName(lastName);
    this.fillEmail(email);
    return this;
  }

  completeSignupFlow(firstName = 'Hudl', lastName = 'User', email = 'hudl@gmail.com') {
    this.navigateToSignup();
    this.verifyOnSignupPage();
    this.fillSignupForm(firstName, lastName, email);
    this.clickContinue();
  }

  verifyOnSignupPage() {
    cy.url({ timeout: 15000 }).should('contain', '/signup');
    this.createAccountHeading().should('be.visible');
  }

  verifySignupFormFields() {
    this.firstNameField().should('be.visible').and('be.enabled');
    this.lastNameField().should('be.visible').and('be.enabled');
    this.emailField().should('be.visible').and('be.enabled');
    this.continueButton().should('be.visible').and('be.enabled');
  }

  verifyFormValues(firstName = 'Hudl', lastName = 'User', email = 'hudl@gmail.com') {
    this.firstNameField().should('have.value', firstName);
    this.lastNameField().should('have.value', lastName);
    this.emailField().should('have.value', email);
  }

  verifyValidationError(fieldType, expectedMessage) {
    const selectors = {
      firstName: '.ulp-error-info.ulp-validator-error[data-ulp-validation-function="isFieldEmpty"]',
      lastName: '.ulp-error-info.ulp-validator-error[data-ulp-validation-function="isFieldEmpty"]',
      email: '#error-cs-email-required'
    };

    return cy.get(selectors[fieldType])
      .should('be.visible')
      .should('contain.text', expectedMessage);
  }
}

export default new SignupPage();