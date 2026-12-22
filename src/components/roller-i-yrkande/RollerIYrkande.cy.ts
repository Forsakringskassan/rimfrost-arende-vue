import { type DefineComponent, defineComponent, ref } from "vue";
import { FCrudDatasetPageObject, FTablePageObject } from "@fkui/vue/cypress";
import { type RollIYrkande } from "./model/roll-i-yrkande";
import { rollerIYrkande } from "./roller-data";
import { RollerIYrkande } from ".";

function montera(
    rader: RollIYrkande[] = [rollerIYrkande[0], rollerIYrkande[3]],
): void {
    const roller = ref<RollIYrkande[]>(structuredClone(rader));
    function createComponent(): DefineComponent {
        return defineComponent({
            components: { RollerIYrkande },
            setup() {
                return { roller };
            },
            template: /* HTML */ `<roller-i-yrkande v-model="roller" />
                <div id="antal">{{ roller.length }}</div>
                <pre id="data">{{ JSON.stringify(roller) }}</pre>`,
        });
    }
    cy.mount(createComponent());
}

function stang(): void {
    cy.get(".modal .button--secondary").click();
    cy.get(".modal").should("not.exist");
}

describe("RollerIYrkande", () => {
    beforeEach(() => {
        cy.viewport(1000, 660);
    });

    it("lägger till en person med en ny roll", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.contains(".modal label", "Person").click();
        cy.get('input[data-test="personnummer-input"]').type("199003154565");
        cy.get('select[data-test="roll-select"]').select("Ställföreträdare");
        cy.get(".modal button[type=submit]").click();

        cy.get("#antal").should("have.text", "3");
        const tabell = new FTablePageObject();
        tabell.cell({ row: 3, col: 1 }).should("contain.text", "Person");
        tabell.cell({ row: 3, col: 2 }).should("contain.text", "900315-4565");
        tabell
            .cell({ row: 3, col: 4 })
            .should("contain.text", "Ställföreträdare");
        cy.get("#data").should("contain.text", '"varde":"19900315-4565"');
    });

    it("lägger till en organisation", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.contains(".modal label", "Organisation").click();
        cy.get('input[data-test="organisationsnummer-input"]').type(
            "8020001239",
        );
        cy.get('select[data-test="roll-select"]').select("Ombud");
        cy.get(".modal button[type=submit]").click();

        cy.get("#antal").should("have.text", "3");
        new FTablePageObject()
            .cell({ row: 3, col: 2 })
            .should("contain.text", "802000-1239");
    });

    it("lägger till samma person med en annan roll", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.contains(".modal label", "Person").click();
        cy.get('input[data-test="personnummer-input"]').type("850101-1236");
        cy.get('select[data-test="roll-select"]').select("Den som vårdas");
        cy.get(".modal button[type=submit]").click();

        cy.get("#antal").should("have.text", "3");
    });

    it("sparar inte ett ogiltigt personnummer", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.contains(".modal label", "Person").click();
        cy.get('input[data-test="personnummer-input"]').type("850101-1237");
        cy.get('select[data-test="roll-select"]').select("Ombud");
        cy.get(".modal button[type=submit]").click();

        cy.get('input[data-test="personnummer-input"]').should(
            "have.attr",
            "aria-invalid",
            "true",
        );
        cy.get("#antal").should("have.text", "2");
        stang();
    });

    it("sparar inte samma nummer med samma roll två gånger", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.contains(".modal label", "Person").click();
        cy.get('input[data-test="personnummer-input"]').type("850101-1236");
        cy.get('select[data-test="roll-select"]').select("Sökande");
        cy.get(".modal button[type=submit]").click();

        cy.get(".modal").should(
            "contain.text",
            "Personen eller organisationen har redan den här rollen.",
        );
        cy.get("#antal").should("have.text", "2");
        stang();
    });

    it("visar felet om dubblett direkt när numret fylls i efter rollen", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();

        cy.contains(".modal label", "Person").click();
        cy.get('select[data-test="roll-select"]').select("Sökande");
        cy.get('input[data-test="personnummer-input"]').type("850101-1236");
        cy.get('input[data-test="personnummer-input"]').blur();
        cy.get(".modal").should(
            "contain.text",
            "Personen eller organisationen har redan den här rollen.",
        );

        cy.get('input[data-test="personnummer-input"]').clear();
        cy.get('input[data-test="personnummer-input"]').type("900315-4565");
        cy.get('input[data-test="personnummer-input"]').blur();
        cy.get(".modal").should(
            "not.contain.text",
            "Personen eller organisationen har redan den här rollen.",
        );
        cy.get(".modal button[type=submit]").click();
        cy.get("#antal").should("have.text", "3");
    });

    it("sparar inte när obligatoriska fält saknas", () => {
        montera();
        new FCrudDatasetPageObject().addButton().click();
        cy.get(".modal button[type=submit]").click();

        cy.get(".modal__dialog").should("be.visible");
        cy.get("#antal").should("have.text", "2");
        stang();
    });

    it("ändrar roll och behåller id och nummer", () => {
        montera();
        cy.get("tbody .icon-button").eq(0).click();

        cy.get(".modal").should("contain.text", "850101-1236");
        cy.get('input[data-test="personnummer-input"]').should("not.exist");
        cy.get('select[data-test="roll-select"]').select("Den som vårdas");
        cy.get(".modal button[type=submit]").click();

        new FTablePageObject()
            .cell({ row: 1, col: 4 })
            .should("contain.text", "Den som vårdas");
        cy.get("#data").should(
            "contain.text",
            `"id":"${rollerIYrkande[0].id}"`,
        );
        cy.get("#data").should("contain.text", '"varde":"19850101-1236"');
    });

    it("sparar inte en ändring till en roll som personen redan har", () => {
        montera(rollerIYrkande);
        cy.get("tbody .icon-button").eq(0).click();

        cy.get('select[data-test="roll-select"]').select(
            "Den som sakfrågan avser",
        );
        cy.get(".modal button[type=submit]").click();

        cy.get(".modal").should(
            "contain.text",
            "Personen eller organisationen har redan den här rollen.",
        );
        stang();
        new FTablePageObject()
            .cell({ row: 1, col: 4 })
            .should("contain.text", "Sökande");
    });

    it("tar bort en koppling efter bekräftelse", () => {
        montera();
        cy.get("tbody .icon-button").eq(1).click();
        cy.get(".modal__dialog").should("contain.text", "Ta bort koppling");
        cy.contains(".modal button", "Ja, ta bort").click();

        cy.get("#antal").should("have.text", "1");
    });

    it("visar inga knappar i visningsläge", () => {
        const roller = ref<RollIYrkande[]>(rollerIYrkande);
        cy.mount(
            defineComponent({
                components: { RollerIYrkande },
                setup() {
                    return { roller };
                },
                template: /* HTML */ `<roller-i-yrkande
                    v-model="roller"
                    readonly
                />`,
            }),
        );

        cy.get("tbody tr").should("have.length", 4);
        cy.get("tbody .icon-button").should("not.exist");
        cy.contains("button", "Lägg till").should("not.exist");
        new FTablePageObject()
            .cell({ row: 4, col: 3 })
            .should("contain.text", "Djurkliniken AB");
    });
});
