import DynamicTablePage
from '../pages/DynamicTablePage';

describe('Dynamic Table', () => {

    it('should verify cpu value', () => {

        DynamicTablePage.visit();

        DynamicTablePage.verifyChromeCpuValue();
    });

});