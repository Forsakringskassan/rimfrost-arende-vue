import { type DefineComponent, defineComponent, ref } from "vue";
import { FCrudDatasetPageObject, FTablePageObject } from "@fkui/vue/cypress";
import { stallningstagnaInkomster } from "./inkomst-data";
import { dagensDatum } from "./model/dagens-datum";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";
import { StallningstagnaInkomster } from ".";

function montera(): void {
    const inkomster = ref<StallningstagenInkomst[]>([
        stallningstagnaInkomster[0],
    ]);
    function createComponent(): DefineComponent {
        return defineComponent({
            components: { StallningstagnaInkomster },
            setup() {
                return { inkomster };
            },
            template: /* HTML */ `<stallningstagna-inkomster
                    v-model="inkomster"
                />
                <div id="antal">{{ inkomster.length }}</div>`,
        });
    }
    cy.mount(createComponent());
}

const idag = dagensDatum();

describe("StallningstagnaInkomster via modaler", () => {
    it("lägger till en inkomst med dagens datum", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.get('select[data-test="inkomsttyp-select"]').select("BGI");
        cy.get('input[data-test="belopp-input"]').type("35000");
        cy.get('input[data-test="from-datepicker"]').type("2026-06-01");
        cy.get('input[data-test="tom-datepicker"]').type("2026-12-31");
        cy.get('select[data-test="periodisering-select"]').select("Månad");
        cy.get('[data-test="datum-datepicker"]').should("not.exist");
        cy.get(".modal button[type=submit]").click();

        cy.get("#antal").should("have.text", "2");
        const tabell = new FTablePageObject();
        tabell.cell({ row: 2, col: 1 }).should("contain.text", "BGI");
        tabell.cell({ row: 2, col: 6 }).should("contain.text", idag);
    });

    it("sparar inte när t.o.m är tidigare än fr.o.m", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.get('select[data-test="inkomsttyp-select"]').select("PGI");
        cy.get('input[data-test="belopp-input"]').type("1000");
        cy.get('input[data-test="from-datepicker"]').type("2026-06-01");
        cy.get('input[data-test="tom-datepicker"]').type("2026-05-01");
        cy.get('select[data-test="periodisering-select"]').select("År");
        cy.get(".modal button[type=submit]").click();

        cy.get(".modal").should(
            "contain.text",
            "Till och med kan inte vara tidigare än från och med.",
        );
        cy.get("#antal").should("have.text", "1");
        cy.get(".modal .button--secondary").click();
        cy.get(".modal").should("not.exist");
    });

    it("sparar inte när obligatoriska fält saknas", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();
        cy.get(".modal button[type=submit]").click();

        cy.get(".modal__dialog").should("be.visible");
        cy.get('[aria-invalid="true"]').should("have.length", 5);
        cy.get("#antal").should("have.text", "1");
        cy.get(".modal .button--secondary").click();
        cy.get(".modal").should("not.exist");
    });

    it("tar bort en inkomst efter bekräftelse", () => {
        montera();
        cy.get("tbody .icon-button").eq(1).click();
        cy.get(".modal__dialog").should("contain.text", "Ta bort inkomst");
        cy.contains(".modal button", "Ja, ta bort").click();

        cy.get("#antal").should("have.text", "0");
    });
});
