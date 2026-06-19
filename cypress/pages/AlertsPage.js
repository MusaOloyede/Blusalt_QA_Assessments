class ClientDelayPage {

    visit() {
        cy.visit('https://www.uitestingplayground.com/clientdelay');
    }

    clickDelayButton() {
        cy.contains('button', 'Button Triggering Client Side Logic')
            .click();
    }

    getSuccessMessage() {
        return cy.get('.bg-success');
    }
}

export default ClientDelayPage;