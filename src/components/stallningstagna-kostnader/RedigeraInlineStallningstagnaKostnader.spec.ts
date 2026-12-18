import { shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import RedigeraInlineStallningstagnaKostnader from "./RedigeraInlineStallningstagnaKostnader.vue";
import { stallningstagnaKostnader } from "./kostnad-data.ts";

describe("RedigeraInlineStallningstagnaKostnader", () => {
    it("ska visa angiven rubrik", () => {
        expect.assertions(1);

        const wrapper = shallowMount(RedigeraInlineStallningstagnaKostnader, {
            props: {
                modelValue: stallningstagnaKostnader,
                inline: true,
                rubrik: "Mina kostnader",
            },
        });

        expect(wrapper.get('[id="rubrik"]').text()).toBe("Mina kostnader");
    });

    it("ska rendera tabell och knapp", () => {
        expect.assertions(2);

        const wrapper = shallowMount(RedigeraInlineStallningstagnaKostnader, {
            props: {
                modelValue: stallningstagnaKostnader,
                inline: true,
            },
        });

        expect(
            wrapper.find('[data-test="inline-table"]').exists(),
        ).toBeTruthy();
        expect(
            wrapper.find('[data-test="add-row-button"]').exists(),
        ).toBeTruthy();
    });

    it("ska rendera sorterbar och filtrerbar tabell med knapp", () => {
        expect.assertions(2);

        const wrapper = shallowMount(RedigeraInlineStallningstagnaKostnader, {
            props: {
                modelValue: stallningstagnaKostnader,
                inline: true,
                sortable: true,
            },
        });

        expect(
            wrapper.find('[data-test="sort-filter-dataset"]').exists(),
        ).toBeTruthy();
        expect(
            wrapper.find('[data-test="add-row-button"]').exists(),
        ).toBeTruthy();
    });

    it("ska skicka selectable till tabellen", () => {
        expect.assertions(1);

        const wrapper = shallowMount(RedigeraInlineStallningstagnaKostnader, {
            props: {
                modelValue: stallningstagnaKostnader,
                inline: true,
                selectable: "single",
            },
        });

        expect(
            wrapper.getComponent({ name: "FTable" }).props("selectable"),
        ).toBe("single");
    });
});
