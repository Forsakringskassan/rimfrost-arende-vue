import { ref } from "vue";
import { FTablePageObject } from "@fkui/vue/cypress";
import { stallningstagnaKostnader } from "./kostnad-data";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";
import { VisaStallningstagnaKostnader } from ".";

describe("StallningstagenKostnadTabell", () => {
    const selectedRows = ref<StallningstagenKostnad[]>([]);

    it("renderar en vanlig tabell", () => {
        cy.mount(VisaStallningstagnaKostnader, {
            props: {
                kostnader: stallningstagnaKostnader,
            },
        });
        const tabell = new FTablePageObject(`[data-test="kostnader-tabell"]`);
        tabell.rows().should("have.length", stallningstagnaKostnader.length);

        tabell.selectHeaderInput().should("not.exist");
        tabell.selectInput(1).should("not.exist");
    });

    it("renderar en enkelmarkerbar tabell", () => {
        cy.mount(VisaStallningstagnaKostnader, {
            props: {
                kostnader: stallningstagnaKostnader,
                selectable: "single",
                selectedRows: selectedRows.value,
            },
        });
        const table = new FTablePageObject(`[data-test="kostnader-tabell"]`);
        table.rows().should("have.length", stallningstagnaKostnader.length);

        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("not.be.checked");

        table.selectInput(2).click();
        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("be.checked").and("be.focused");

        table.selectInput(1).click();
        table.selectInput(1).should("be.checked").and("be.focused");
        table.selectInput(2).should("not.be.checked");

        // Testa reaktivitet på selected-rows
        /*expect(selectedRows.value.at(0)?.bedomdKostnadBelopp).equals(
            stallningstagnaKostnader.at(0)?.bedomdKostnadBelopp,
        );*/

        // should not have bulk operation for single select
        table.selectHeaderInput().should("not.exist");
    });

    it("renderar en flermarkerbar tabell", () => {
        cy.mount(VisaStallningstagnaKostnader, {
            props: {
                kostnader: stallningstagnaKostnader,
                selectable: "multi",
                selectedRows: selectedRows.value,
            },
        });
        const table = new FTablePageObject(`[data-test="kostnader-tabell"]`);
        table.rows().should("have.length", stallningstagnaKostnader.length);

        table
            .selectHeaderInput()
            .should("not.be.checked")
            .and("have.prop", "indeterminate", false);
        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("not.be.checked");

        //select row
        table.selectInput(1).focus().click();
        table.selectHeaderInput().should("not.be.checked");
        //.and("have.prop", "indeterminate", true);

        table.selectInput(1).should("be.checked");
        table.selectInput(2).should("not.be.checked");

        //select all rows
        table.selectHeaderInput().focus().click();
        table
            .selectHeaderInput()
            .should("be.checked")
            .and("have.prop", "indeterminate", false);
        table.selectInput(1).should("be.checked");
        table.selectInput(2).should("be.checked");
        // Testa reaktivitet på selected-rows
        /*expect(selectedRows.value).to.have.lengthOf(
            stallningstagnaKostnader.length,
        );*/

        //deselect all rows
        table.selectHeaderInput().focus().click();
        table
            .selectHeaderInput()
            .should("not.be.checked")
            .and("have.prop", "indeterminate", false);
        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("not.be.checked");
        // Testa reaktivitet på selected-rows
        /*expect(selectedRows.value).to.have.lengthOf(0);*/
    });
});
