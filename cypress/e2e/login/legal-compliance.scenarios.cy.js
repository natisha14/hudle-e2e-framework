import legalCompliancePage from '../../pageObjects/legalCompliancePage';

describe('Legal Compliance Test Suite', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  describe('Legal Footer Links', () => {
    beforeEach(() => {
      legalCompliancePage.visitLoginPage();
    });

    it('should click on privacy policy link', () => {
      legalCompliancePage.verifyLinkOpensInNewTab('privacy');
    });

    it('should click on terms of service link', () => {
      legalCompliancePage.verifyLinkOpensInNewTab('terms');
    });

    it('should verify footer text content', () => {
      legalCompliancePage.verifyFooterContainsText(testData.footer.texts);
    });
  });

});


