import { FSortFilterDataset } from "@fkui/vue";
import { mount, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import VisaStallningstagnaInkomster from "./VisaStallningstagnaInkomster.vue";
import { stallningstagnaInkomster } from "./inkomst-data.ts";

describe("VisaStallningstagnaInkomster", () => {
    describe("props", () => {
        it("ska visa standardrubriken", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaInkomster, {
                props: { inkomster: [] },
            });

            expect(wrapper.get("h2").text()).toBe("Ställningstagna inkomster");
        });

        it("ska visa en anpassad rubrik", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaInkomster, {
                props: { inkomster: [], rubrik: "Kundens inkomster" },
            });

            expect(wrapper.get("h2").text()).toBe("Kundens inkomster");
        });

        it("ska visa sorteringskomponenten när sortable är true", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaInkomster, {
                props: { inkomster: stallningstagnaInkomster, sortable: true },
            });

            expect(wrapper.findComponent(FSortFilterDataset).exists()).toBe(
                true,
            );
        });

        it("ska inte visa sorteringskomponenten när sortable är false", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaInkomster, {
                props: { inkomster: stallningstagnaInkomster, sortable: false },
            });

            expect(wrapper.findComponent(FSortFilterDataset).exists()).toBe(
                false,
            );
        });

        it("ska skicka raderna i den ordning de kommer in", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaInkomster, {
                props: { inkomster: stallningstagnaInkomster },
            });

            expect(
                wrapper.findComponent({ name: "FTable" }).props("rows"),
            ).toEqual(stallningstagnaInkomster);
        });
    });

    describe("tabell", () => {
        it("ska visa kolumnerna i rätt ordning", () => {
            expect.assertions(1);
            const wrapper = mount(VisaStallningstagnaInkomster, {
                props: { inkomster: stallningstagnaInkomster },
            });

            expect(wrapper.findAll("th").map((th) => th.text())).toEqual([
                "Inkomsttyp",
                "Belopp",
                "Från och med",
                "Till och med",
                "Periodisering",
                "Datum",
            ]);
        });

        it("ska visa inkomsttyp och periodisering med visningstext", () => {
            expect.assertions(2);
            const wrapper = mount(VisaStallningstagnaInkomster, {
                props: { inkomster: [stallningstagnaInkomster[0]] },
            });
            const celler = wrapper.findAll("tbody td").map((td) => td.text());

            expect(celler[0]).toBe("PGI");
            expect(celler[4]).toBe("År");
        });

        it("ska inte ha knappar för att lägga till, ändra eller ta bort", () => {
            expect.assertions(1);
            const wrapper = mount(VisaStallningstagnaInkomster, {
                props: { inkomster: stallningstagnaInkomster },
            });

            expect(wrapper.findAll("button")).toHaveLength(0);
        });
    });

    describe("v-model:selected-rows", () => {
        it("ska skicka valda rader och selectable till tabellen", () => {
            expect.assertions(2);
            const valdaRader = [
                stallningstagnaInkomster[0],
                stallningstagnaInkomster[2],
            ];
            const wrapper = shallowMount(VisaStallningstagnaInkomster, {
                props: {
                    inkomster: stallningstagnaInkomster,
                    selectable: "single",
                    selectedRows: valdaRader,
                },
            });
            const tabell = wrapper.findComponent({ name: "FTable" });

            expect(tabell.props("selectedRows")).toEqual(valdaRader);
            expect(tabell.props("selectable")).toBe("single");
        });
    });
});
