class ShadowDomPage {

    visit() {
        cy.visit('/shadowdom');
    }

    verifyShadowText() {

        cy.get('guid-generator')
          .shadow()
          .find('#buttonGenerate')
          .should('exist');
    }
}

export default new ShadowDomPage();