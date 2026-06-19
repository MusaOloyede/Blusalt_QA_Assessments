class FileUploadPage {

    visit() {
        cy.visit('/upload');
    }

    uploadFile() {

        cy.get('input[type=file]')
          .selectFile(
            'cypress/fixtures/sampleFile.txt'
          );
    }

    verifyUpload() {

        cy.contains('sampleFile.txt')
          .should('exist');
    }
}

export default new FileUploadPage();