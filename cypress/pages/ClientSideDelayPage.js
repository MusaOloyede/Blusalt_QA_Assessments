class ClientSideDelayPage {

    visit() {
        cy.visit('/clientdelay');
    }

    clickButton() {
        cy.get('#ajaxButton').click();
    }

    verifySuccessMessage() {
        cy.contains('Data calculated on the client side.')
            .should('be.visible');
    }
}

export default new ClientSideDelayPage();