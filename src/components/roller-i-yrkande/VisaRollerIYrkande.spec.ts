import { mount, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import VisaRollerIYrkande from "./VisaRollerIYrkande.vue";
import { rollerIYrkande } from "./roller-data";

describe("VisaRollerIYrkande", () => {
    it("ska visa standardrubriken och en anpassad rubrik", () => {
        expect.assertions(2);
        expect(
            shallowMount(VisaRollerIYrkande, { props: { roller: [] } })
                .get("h2")
                .text(),
        ).toBe("Personer och organisationer i yrkandet");
        expect(
            shallowMount(VisaRollerIYrkande, {
                props: { roller: [], rubrik: "Kopplade parter" },
            })
                .get("h2")
                .text(),
        ).toBe("Kopplade parter");
    });

    it("ska koppla tabellen till rubriken med ett unikt id", () => {
        expect.assertions(2);
        const wrapper = shallowMount(VisaRollerIYrkande, {
            props: { roller: rollerIYrkande },
        });
        const id = wrapper.get("h2").attributes("id");

        expect(id).toBeTruthy();
        expect(
            wrapper
                .findComponent({ name: "FTable" })
                .attributes("aria-labelledby"),
        ).toBe(id);
    });

    it("ska visa en rad per roll med typ, nummer, namn och roll", () => {
        expect.assertions(3);
        const wrapper = mount(VisaRollerIYrkande, {
            props: { roller: rollerIYrkande },
        });
        const rader = wrapper.findAll("tbody tr");

        expect(rader).toHaveLength(4);
        expect(rader[0].text()).toContain(
            "Person850101-1236Anna AnderssonSökande",
        );
        expect(rader[3].text()).toContain(
            "Organisation556677-8899Djurkliniken ABOmbud",
        );
    });
});
