import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import RedigeraInlineStallningstagnaInkomster from "./RedigeraInlineStallningstagnaInkomster.vue";
import RedigeraModalStallningstagnaInkomster from "./RedigeraModalStallningstagnaInkomster.vue";
import StallningstagnaInkomster from "./StallningstagnaInkomster.vue";
import VisaStallningstagnaInkomster from "./VisaStallningstagnaInkomster.vue";
import { stallningstagnaInkomster } from "./inkomst-data.ts";

describe("StallningstagnaInkomster", () => {
    describe("props", () => {
        it("ska rendera tabellen som redigeras via modaler som standard", () => {
            expect.assertions(3);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: { modelValue: stallningstagnaInkomster },
            });

            expect(
                wrapper.findComponent(VisaStallningstagnaInkomster).exists(),
            ).toBe(false);
            expect(
                wrapper
                    .findComponent(RedigeraInlineStallningstagnaInkomster)
                    .exists(),
            ).toBe(false);
            expect(
                wrapper
                    .findComponent(RedigeraModalStallningstagnaInkomster)
                    .exists(),
            ).toBe(true);
        });

        it("ska bara visa visningskomponenten när readonly är true", () => {
            expect.assertions(3);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: {
                    modelValue: stallningstagnaInkomster,
                    readonly: true,
                    inline: true,
                },
            });

            expect(
                wrapper.findComponent(VisaStallningstagnaInkomster).exists(),
            ).toBe(true);
            expect(
                wrapper
                    .findComponent(RedigeraInlineStallningstagnaInkomster)
                    .exists(),
            ).toBe(false);
            expect(
                wrapper
                    .findComponent(RedigeraModalStallningstagnaInkomster)
                    .exists(),
            ).toBe(false);
        });

        it("ska visa inline-komponenten när inline är true", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: { modelValue: stallningstagnaInkomster, inline: true },
            });

            expect(
                wrapper
                    .findComponent(RedigeraInlineStallningstagnaInkomster)
                    .exists(),
            ).toBe(true);
        });

        it("ska skicka en anpassad rubrik vidare", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: {
                    modelValue: stallningstagnaInkomster,
                    rubrik: "Kundens inkomster",
                    readonly: true,
                },
            });

            expect(
                wrapper
                    .findComponent(VisaStallningstagnaInkomster)
                    .props("rubrik"),
            ).toBe("Kundens inkomster");
        });

        it("ska skicka sortable och selectable vidare", () => {
            expect.assertions(2);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: {
                    modelValue: stallningstagnaInkomster,
                    sortable: true,
                    selectable: "multi",
                },
            });
            const modal = wrapper.findComponent(
                RedigeraModalStallningstagnaInkomster,
            );

            expect(modal.props("sortable")).toBe(true);
            expect(modal.props("selectable")).toBe("multi");
        });
    });

    describe("v-model", () => {
        it("ska skicka inkomster vidare till redigeringskomponenten", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: { modelValue: stallningstagnaInkomster },
            });

            expect(
                wrapper
                    .findComponent(RedigeraModalStallningstagnaInkomster)
                    .props("modelValue"),
            ).toEqual(stallningstagnaInkomster);
        });

        it("ska skicka ändringar från redigeringskomponenten tillbaka till värden", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: { modelValue: stallningstagnaInkomster, inline: true },
            });
            const nyaInkomster = stallningstagnaInkomster.slice(1);

            const inline: VueWrapper = wrapper.findComponent(
                RedigeraInlineStallningstagnaInkomster,
            );
            inline.vm.$emit("update:modelValue", nyaInkomster);

            expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([
                nyaInkomster,
            ]);
        });

        it("ska skicka valda rader vidare till visningskomponenten", () => {
            expect.assertions(1);
            const wrapper = shallowMount(StallningstagnaInkomster, {
                props: {
                    modelValue: stallningstagnaInkomster,
                    selectedRows: stallningstagnaInkomster,
                    readonly: true,
                },
            });

            expect(
                wrapper
                    .findComponent(VisaStallningstagnaInkomster)
                    .props("selectedRows"),
            ).toEqual(stallningstagnaInkomster);
        });
    });
});
