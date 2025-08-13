class LegalCompliancePage {
  footer() {
    return cy.get('footer.footer').first();
  }

  privacyPolicyLink() {
    return cy.get('footer.footer a[href="https://www.hudl.com/privacy"]').first().click();
  }

  termsOfServiceLink() {
    return cy.get('footer.footer a[href="https://www.hudl.com/terms"]').first().click();
  }

  visitLoginPage() {
    cy.visit('/login');
  }

  verifyLinkOpensInNewTab(linkType) {
    const links = {
      privacy: { selector: () => this.privacyPolicyLink(), url: 'https://www.hudl.com/privacy' },
      terms: { selector: () => this.termsOfServiceLink(), url: 'https://www.hudl.com/terms' }
    };
    
    const link = links[linkType];
    link.selector()
      .should('have.attr', 'href', link.url)
      .should('have.attr', 'target', '_blank');
  }

  verifyFooterContainsText(texts = ['By continuing, you agree to our', 'Privacy Policy', 'Terms of Service']) {
    const footer = this.footer();
    texts.forEach(text => footer.should('contain.text', text));
  }

  verifyPrivacyPolicyLink() {
    this.verifyLinkOpensInNewTab('privacy');
  }

  verifyTermsOfServiceLink() {
    this.verifyLinkOpensInNewTab('terms');
  }

  verifyFooterText() {
    this.verifyFooterContainsText();
  }
}

export default new LegalCompliancePage();