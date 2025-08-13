import passwordResetPage from '../../pageObjects/passwordResetPage';
import loginPage from '../../pageObjects/loginPage';

describe('Password Reset Test Suite', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  })

  describe('Password Reset Flow', () => {
    it('should navigate to forgot password flow', () => {
      loginPage.visitLoginPage();
      loginPage.enterValidEmail(testData.users.validEmail);
      passwordResetPage.navigateToForgotPassword();
      passwordResetPage.assertLinkSentToResetPassword();
      passwordResetPage.forgotPasswordContinueButton().click();
      passwordResetPage.assertCheckYourEmail();
      passwordResetPage.assertResendEmail().click();
      passwordResetPage.assertLinkSentToResetPassword();
    });
  });
});
