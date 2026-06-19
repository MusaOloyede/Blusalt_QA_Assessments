class DynamicTablePage {
  visit() {
    cy.visit("/dynamictable");
  }

  verifyChromeCpuValue() {
    cy.get(".bg-warning")
      .invoke("text")
      .then((tableValue) => {
        const cpuValue = tableValue.match(/Chrome CPU: (\d+%)/)[1];

        cy.contains("Chrome").parent().should("contain", cpuValue);
      });
  }
}

export default new DynamicTablePage();
