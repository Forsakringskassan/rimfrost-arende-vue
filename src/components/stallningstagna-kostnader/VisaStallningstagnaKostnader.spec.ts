import { ref } from "vue";
import { FSortFilterDataset } from "@fkui/vue";
import { shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import VisaStallningstagnaKostnader from "./VisaStallningstagnaKostnader.vue";
import { stallningstagnaKostnader } from "./kostnad-data.ts";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad.ts";

describe("VisaStallningstagnaKostnader", () => {
    describe("props", () => {
        it("ska visa standardrubriken", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaKostnader, {
                props: { kostnader: [] },
            });

            expect(wrapper.get("h2").text()).toBe("Ställningstagna kostnader");
        });

        it("ska visa en anpassad rubrik", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaKostnader, {
                props: {
                    kostnader: [],
                    rubrik: "Mina kostnader",
                },
            });

            expect(wrapper.get("h2").text()).toBe("Mina kostnader");
        });

        it("ska visa sorteringskomponenten när sortable är true", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaKostnader, {
                props: {
                    kostnader: stallningstagnaKostnader,
                    sortable: true,
                },
            });

            expect(wrapper.findComponent(FSortFilterDataset).exists()).toBe(
                true,
            );
        });

        it("ska inte visa sorteringskomponenten när sortable är false", () => {
            expect.assertions(1);
            const wrapper = shallowMount(VisaStallningstagnaKostnader, {
                props: {
                    kostnader: stallningstagnaKostnader,
                    sortable: false,
                },
            });

            expect(wrapper.findComponent(FSortFilterDataset).exists()).toBe(
                false,
            );
        });
    });

    describe("v-model:selected-rows", () => {
        it("ska skicka valda rader till tabellen", () => {
            expect.assertions(1);
            const valdaRader = ref<StallningstagenKostnad[]>([
                stallningstagnaKostnader[0],
                stallningstagnaKostnader[2],
            ]);
            const wrapper = shallowMount(VisaStallningstagnaKostnader, {
                props: {
                    kostnader: stallningstagnaKostnader,
                    selectable: "single",
                    selectedRows: valdaRader.value,
                },
            });

            expect(
                wrapper
                    .find('[data-test="kostnader-tabell"]')
                    .attributes("selectedrows")
                    ?.split(","),
            ).toHaveLength(2);
        });
    });
});
