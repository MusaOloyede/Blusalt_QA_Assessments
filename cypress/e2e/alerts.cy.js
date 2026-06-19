import AlertsPage from "../pages/AlertsPage";

describe("Alerts Playground Tests", () => {
  beforeEach(() => {
    AlertsPage.visit();
  });

  it("Verify standard alert can be handled", () => {
    cy.on("window:alert", (message) => {
      expect(message).to.include("Today is");
    });

    AlertsPage.clickAlert();
  });

  it("Verify confirm alert can be accepted", () => {
    cy.on("window:confirm", (message) => {
      expect(message).to.include("Today is a working day.");

      return true;
    });

    AlertsPage.clickConfirm();
  });

  it("Verify prompt alert accepts custom value", () => {
    cy.window().then((window) => {
      cy.stub(window, "prompt").returns("Automation Test");
    });

    AlertsPage.clickPrompt();
  });
});
