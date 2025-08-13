import homePage from '../../pageObjects/homePage';
import loginPage from '../../pageObjects/loginPage';

describe('Login Test Suite', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  describe('Success Scenarios', () => {
    it('should login successfully with valid credentials', () => {
      loginPage.loginWithValidCredentials();
      homePage.verifyAuthenticated();
    });
  });

  describe('Error Scenarios', () => {
    beforeEach(() => {
      cy.clearAllCookies();
      cy.clearAllSessionStorage();
    });

    it('should show error message with wrong password', () => {
      loginPage.loginWithInvalidPassword();
      loginPage.verifyErrorMessage();
      loginPage.verifyStillOnLoginPage();
    });

    it('should show error message with wrong email but correct password', () => {
      loginPage.loginWithInvalidEmail();
      loginPage.verifyErrorMessage();
      loginPage.verifyStillOnLoginPage();
    });

    it('should show error message with invalid email format', () => {
      loginPage.enterInvalidEmailFormat(testData.validation.invalidEmailFormat);
      loginPage.verifyInvalidEmailFormatError();
    });
  });

});