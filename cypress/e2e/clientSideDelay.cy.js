import ClientSideDelayPage
from '../pages/ClientSideDelayPage';

describe('Client Side Delay', () => {

    it('should display success message', () => {

        ClientSideDelayPage.visit();

        ClientSideDelayPage.clickButton();

        ClientSideDelayPage.verifySuccessMessage();
    });

});