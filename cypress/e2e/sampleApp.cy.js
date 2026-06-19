import SampleAppPage
from '../pages/SampleAppPage';

describe('Sample App', () => {

    it('should login successfully', () => {

        cy.fixture('user').then((user) => {

            SampleAppPage.visit();

            SampleAppPage.login(
                user.username,
                user.password
            );

            SampleAppPage.verifyLogin(
                user.username
            );
        });

    });

});