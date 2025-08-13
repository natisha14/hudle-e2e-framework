import signupPage from '../../pageObjects/signupPage';

describe('Account Creation Test Suite', () => {
  let testData;

  before(() => {
    cy.clearAllCookies();
    cy.clearAllSessionStorage();
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  describe('Signup Flow', () => {
    it('should navigate to signup page from login page', () => {
      signupPage.navigateToSignup();
      signupPage.verifyOnSignupPage();
    });

    it('should display all required signup form fields', () => {
      signupPage.navigateToSignup();
      signupPage.verifySignupFormFields();
    });

    it('should fill signup form with user details and proceed', () => {
      signupPage.navigateToSignup();
      signupPage.fillSignupForm(testData.users.signup.firstName, testData.users.signup.lastName, testData.users.signup.email);
      signupPage.verifyFormValues(testData.users.signup.firstName, testData.users.signup.lastName, testData.users.signup.email);
      signupPage.clickContinue();
    });

    it('should complete full signup flow step by step', () => {
      signupPage.completeSignupFlow(testData.users.signup.firstName, testData.users.signup.lastName, testData.users.signup.email);
    });
  });

  describe('Signup Form Validation', () => {
    beforeEach(() => {
      cy.clearAllCookies();
      cy.clearAllSessionStorage();
      signupPage.navigateToSignup();
    });

    it('should accept valid first name input', () => {
      signupPage.fillFirstName(testData.users.signup.firstName);
      signupPage.firstNameField().should('have.value', testData.users.signup.firstName);
    });

    it('should accept valid last name input', () => {
      signupPage.fillLastName(testData.users.signup.lastName);
      signupPage.lastNameField().should('have.value', testData.users.signup.lastName);
    });

    it('should accept valid email input', () => {
      signupPage.fillEmail(testData.users.signup.email);
      signupPage.emailField().should('have.value', testData.users.signup.email);
    });

    it('should not proceed when clicking continue with empty first name', () => {
      signupPage.fillLastName(testData.users.signup.lastName);
      signupPage.fillEmail(testData.users.signup.email);
      signupPage.clickContinue();
      signupPage.verifyValidationError('firstName', 'Enter a first name.');
    });

    it('should not proceed when clicking continue with empty last name', () => {
      signupPage.fillFirstName(testData.users.signup.firstName);
      signupPage.fillEmail(testData.users.signup.email);
      signupPage.clickContinue();
      signupPage.verifyValidationError('lastName', 'Enter a last name.');
    });

    it('should not proceed when clicking continue with empty email', () => {
      signupPage.fillFirstName(testData.users.signup.firstName);
      signupPage.fillLastName(testData.users.signup.lastName);
      signupPage.clickContinue();
      signupPage.verifyValidationError('email', 'Enter an email address');
    });
  });
});
