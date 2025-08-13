class PasswordResetPage {
  forgotPasswordLink() {
    return cy.get('a[href*="/password-reset-start"]').first();
  }

  forgotPasswordContinueButton() {
    return cy.get('button[type="submit"][data-action-button-primary="true"]').first();
  }

  assertCheckYourEmail() {
    return cy.get('h1').should('contain.text', 'Check Your Email');
  }

  assertResendEmail() {
    return cy.get('button').should('contain.text', 'Resend Email').should('be.enabled');
  }

  assertLinkSentToResetPassword() {
    return cy.get('p#aria-description-text').should('contain.text', "We'll send you a link to reset your password.");
  }

  navigateToForgotPassword() {
    this.forgotPasswordLink().click();
  }
}

export default new PasswordResetPage();