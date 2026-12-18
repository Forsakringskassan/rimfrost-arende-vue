import { shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import RedigeraInlineStallningstagnaKostnader from "./RedigeraInlineStallningstagnaKostnader.vue";
import RedigeraModalStallningstagnaKostnader from "./RedigeraModalStallningstagnaKostnader.vue";
import StallningstagnaKostnader from "./StallningstagnaKostnader.vue";
import VisaStallningstagnaKostnader from "./VisaStallningstagnaKostnader.vue";
import { stallningstagnaKostnader } from "./kostnad-data.ts";

describe("StallningstagnaKostnader", () => {
    describe("props", () => {
        it("renderar tabellen som redigeras via modaler", () => {
            expect.assertions(2);
            const wrapper = shallowMount(StallningstagnaKostnader, {
                props: { modelValue: stallningstagnaKostnader },
            });

            expect(
                wrapper.findComponent(VisaStallningstagnaKostnader).exists(),
            ).toBe(false);

            expect(
                wrapper
                    .findComponent(RedigeraModalStallningstagnaKostnader)
                    .exists(),
            ).toBe(true);
        });

        it("ska visa visningskomponenten när readonly är true", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaKostnader, {
                props: {
                    modelValue: stallningstagnaKostnader,
                    readonly: true,
                },
            });

            expect(
                wrapper.findComponent(VisaStallningstagnaKostnader).exists(),
            ).toBe(true);
        });

        it("ska visa inline-komponenten när inline är true", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaKostnader, {
                props: {
                    modelValue: stallningstagnaKostnader,
                    inline: true,
                },
            });

            expect(
                wrapper
                    .findComponent(RedigeraInlineStallningstagnaKostnader)
                    .exists(),
            ).toBe(true);
        });

        it("ska visa en anpassad rubrik", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaKostnader, {
                props: {
                    modelValue: stallningstagnaKostnader,
                    rubrik: "Mina kostnader",
                    readonly: true,
                },
            });

            expect(
                wrapper
                    .findComponent(VisaStallningstagnaKostnader)
                    .props("rubrik"),
            ).toBe("Mina kostnader");
        });
    });

    describe("v-model", () => {
        it("ska skicka kostnader vidare till redigeringskomponenten", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaKostnader, {
                props: { modelValue: stallningstagnaKostnader },
            });

            expect(
                wrapper
                    .findComponent(RedigeraModalStallningstagnaKostnader)
                    .props("modelValue"),
            ).toEqual(stallningstagnaKostnader);
        });

        it("ska skicka valda rader vidare till visningskomponenten", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaKostnader, {
                props: {
                    modelValue: stallningstagnaKostnader,
                    selectedRows: stallningstagnaKostnader,
                    readonly: true,
                },
            });

            expect(
                wrapper
                    .findComponent(VisaStallningstagnaKostnader)
                    .props("selectedRows"),
            ).toEqual(stallningstagnaKostnader);
        });
    });
});
