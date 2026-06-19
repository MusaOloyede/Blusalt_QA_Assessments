import FileUploadPage
from '../pages/FileUploadPage';

describe('File Upload', () => {

    it('should upload file', () => {

        FileUploadPage.visit();

        FileUploadPage.uploadFile();

        FileUploadPage.verifyUpload();
    });

});