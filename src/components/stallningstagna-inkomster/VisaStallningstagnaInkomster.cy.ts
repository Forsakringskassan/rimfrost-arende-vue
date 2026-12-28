import { type DefineComponent, defineComponent, ref } from "vue";
import { FTablePageObject } from "@fkui/vue/cypress";
import { stallningstagnaInkomster } from "./inkomst-data";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";
import { VisaStallningstagnaInkomster } from ".";

describe("VisaStallningstagnaInkomster", () => {
    it("renderar en vanlig tabell med visningstexter", () => {
        cy.mount(VisaStallningstagnaInkomster, {
            props: { inkomster: stallningstagnaInkomster },
        });
        const tabell = new FTablePageObject(`[data-test="inkomster-tabell"]`);
        tabell.rows().should("have.length", stallningstagnaInkomster.length);
        tabell.header(1).should("contain.text", "Inkomsttyp");
        tabell.cell({ row: 1, col: 1 }).should("contain.text", "PGI");
        tabell.cell({ row: 1, col: 5 }).should("contain.text", "År");

        tabell.selectHeaderInput().should("not.exist");
        tabell.selectInput(1).should("not.exist");
        cy.get("button").should("not.exist");
    });

    it("renderar en enkelmarkerbar tabell", () => {
        cy.mount(VisaStallningstagnaInkomster, {
            props: {
                inkomster: stallningstagnaInkomster,
                selectable: "single",
            },
        });
        const tabell = new FTablePageObject(`[data-test="inkomster-tabell"]`);

        tabell.selectInput(2).click();
        tabell.selectInput(1).should("not.be.checked");
        tabell.selectInput(2).should("be.checked");

        tabell.selectInput(1).click();
        tabell.selectInput(1).should("be.checked");
        tabell.selectInput(2).should("not.be.checked");
        tabell.selectHeaderInput().should("not.exist");
    });

    it("renderar en flermarkerbar tabell med reaktiv selectedRows", () => {
        const selectedRows = ref<StallningstagenInkomst[]>([]);
        function createComponent(): DefineComponent {
            return defineComponent({
                components: { VisaStallningstagnaInkomster },
                setup() {
                    return {
                        inkomster: stallningstagnaInkomster,
                        selectedRows,
                    };
                },
                template: /* HTML */ `<visa-stallningstagna-inkomster
                        :inkomster
                        v-model:selected-rows="selectedRows"
                        selectable="multi"
                    />
                    <div id="test-selected-rows">
                        {{ selectedRows.length }}
                    </div>`,
            });
        }

        cy.mount(createComponent());
        const tabell = new FTablePageObject(`[data-test="inkomster-tabell"]`);

        tabell.selectInput(1).click();
        cy.get("#test-selected-rows").should("have.text", "1");

        tabell.selectHeaderInput().click();
        cy.get("#test-selected-rows").should(
            "have.text",
            String(stallningstagnaInkomster.length),
        );

        tabell.selectHeaderInput().click();
        cy.get("#test-selected-rows").should("have.text", "0");
    });
});
