import ShadowDomPage
from '../pages/ShadowDomPage';

describe('Shadow DOM', () => {

    it('should access shadow element', () => {

        ShadowDomPage.visit();

        ShadowDomPage.verifyShadowText();
    });

});