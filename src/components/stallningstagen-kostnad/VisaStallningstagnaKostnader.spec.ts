import { defineComponent, h, ref } from "vue";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { stallningstagnaKostnader } from "./kostnad-data";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";
import { VisaStallningstagnaKostnader } from ".";

describe("StallningstagenKostnad", () => {
    it("sätter och uppdaterar v-model:selectedRows korrekt", async () => {
        expect.assertions(3);
        const valdaRader = ref<StallningstagenKostnad[]>([
            {
                bedomdIKostnadTyp: "boendekostnad",
                bedomdKostnadBelopp: 3500,
                bedomdKostnadFrom: "2027-03-01",
                bedomdKostnadDatum: "2026-11-24",
                periodisering: "månad",
            },
        ]);

        const Wrapper = defineComponent({
            setup() {
                return () =>
                    h(VisaStallningstagnaKostnader, {
                        kostnader: stallningstagnaKostnader,
                        selectable: "single",
                        selectedRows: valdaRader.value,
                        "onUpdate:selectedRows": (
                            val: StallningstagenKostnad[],
                        ) => {
                            valdaRader.value = val;
                        },
                    });
            },
        });

        const wrapper = mount(Wrapper);
        const selectRow2 = wrapper.get(
            ":nth-child(2) > .table-ng__cell--radio > input",
        );

        expect(valdaRader.value.at(0)?.bedomdKostnadBelopp).toBe(3500);

        await selectRow2.trigger("click");

        expect(valdaRader.value.at(0)?.bedomdKostnadBelopp).toBe(3000);
        expect(wrapper.emitted("update:selectedRows")).toBeTruthy();
    });
});
