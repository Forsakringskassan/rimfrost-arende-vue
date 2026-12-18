import { defineComponent, h } from "vue";
import { shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import RedigeraModalStallningstagnaKostnader from "./RedigeraModalStallningstagnaKostnader.vue";
import type { StallningstagenKostnad } from "./model/stallningstagen-kostnad";

const kostnader = [
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 8500,
        bedomdKostnadFrom: "2026-01-01",
        bedomdkostnadTom: "",
        periodisering: "manad",
        bedomdKostnadDatum: "2026-01-01",
    },
] as StallningstagenKostnad[];

const CrudStub = defineComponent({
    props: {
        modelValue: { type: Array, default: () => [] },
    },
    emits: ["update:modelValue"],
    setup(_, { slots }) {
        return () => h("div", slots.default?.());
    },
});

const TableStub = defineComponent({
    props: {
        rows: { type: Array, default: () => [] },
        selectedRows: { type: Array, default: () => [] },
        selectable: { type: String, default: undefined },
    },
    emits: ["update:selectedRows"],
    setup(_, { emit }) {
        return () =>
            h("button", {
                onClick: () => {
                    emit("update:selectedRows", kostnader);
                },
            });
    },
});

describe("RedigeraModalStallningstagnaKostnader props & emits", () => {
    it("skickar rätt props till tabellen", () => {
        expect.assertions(3);

        const wrapper = shallowMount(RedigeraModalStallningstagnaKostnader, {
            props: {
                modelValue: kostnader,
                selectedRows: [],
                selectable: "multi",
            },
            global: {
                stubs: {
                    FCrudDataset: CrudStub,
                    FTable: TableStub,
                },
            },
        });

        const table = wrapper.findComponent(TableStub);

        expect(table.props("rows")).toEqual(kostnader);
        expect(table.props("selectedRows")).toEqual([]);
        expect(table.props("selectable")).toBe("multi");
    });

    it("uppdaterar valda rader när tabellen skickar update:selectedRows", async () => {
        expect.assertions(1);

        const wrapper = shallowMount(RedigeraModalStallningstagnaKostnader, {
            props: {
                modelValue: kostnader,
                selectedRows: [],
            },
            global: {
                stubs: {
                    FCrudDataset: CrudStub,
                    FTable: TableStub,
                },
            },
        });

        await wrapper.findComponent(TableStub).trigger("click");

        expect(wrapper.emitted("update:selectedRows")?.[0]).toEqual([
            kostnader,
        ]);
    });

    it("uppdaterar kostnader när FCrudDataset skickar update:modelValue", async () => {
        expect.assertions(1);

        const wrapper = shallowMount(RedigeraModalStallningstagnaKostnader, {
            props: {
                modelValue: kostnader,
            },
            global: {
                stubs: {
                    FCrudDataset: CrudStub,
                    FTable: TableStub,
                },
            },
        });

        const nyaKostnader = [...kostnader, ...kostnader];

        await wrapper
            .getComponent(TableStub)
            .emit("update:selectedRows", nyaKostnader);

        expect(wrapper.emitted("update:selectedRows")?.[0]).toEqual([
            nyaKostnader,
        ]);
    });
});
