class SampleAppPage {

    visit() {
        cy.visit('/sampleapp');
    }

    login(username,password){

        cy.get('input[name="UserName"]')
            .type(username);

        cy.get('input[name="Password"]')
            .type(password);

        cy.get('#login').click();
    }

    verifyLogin(username){

        cy.contains(`Welcome, ${username}!`)
          .should('be.visible');
    }
}

export default new SampleAppPage();