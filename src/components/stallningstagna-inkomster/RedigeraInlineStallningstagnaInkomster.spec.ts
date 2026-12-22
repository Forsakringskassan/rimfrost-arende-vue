import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RedigeraInlineStallningstagnaInkomster from "./RedigeraInlineStallningstagnaInkomster.vue";
import { stallningstagnaInkomster } from "./inkomst-data.ts";
import { dagensDatum } from "./model/dagens-datum";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";

const confirmModal = vi.fn();

vi.mock(import("@fkui/vue"), async (importOriginal) => {
    const original = await importOriginal();
    return {
        ...original,
        useModal: (() => ({
            confirmModal,
            formModal: vi.fn(),
        })) as unknown as typeof original.useModal,
    };
});

interface Kolumn {
    key?: string;
    header: string;
    editable?: boolean;
    validation?: Record<string, unknown>;
    onClick?: (row: StallningstagenInkomst) => void;
}

function montera(
    props: Record<string, unknown> = {},
    rader: StallningstagenInkomst[] = stallningstagnaInkomster.map((rad) => ({
        ...rad,
    })),
): VueWrapper {
    return shallowMount(RedigeraInlineStallningstagnaInkomster, {
        props: { modelValue: rader, ...props },
    }) as VueWrapper;
}

function kopia(): StallningstagenInkomst[] {
    return stallningstagnaInkomster.map((rad) => ({ ...rad }));
}

function kolumner(wrapper: VueWrapper): Kolumn[] {
    return wrapper
        .getComponent({ name: "FTable" })
        .props("columns") as Kolumn[];
}

describe("RedigeraInlineStallningstagnaInkomster", () => {
    beforeEach(() => {
        confirmModal.mockReset();
    });

    it("ska visa angiven rubrik", () => {
        expect.assertions(1);
        expect(
            montera({ rubrik: "Inkomster i handläggningen" }).get("h2").text(),
        ).toBe("Inkomster i handläggningen");
    });

    it("ska rendera tabell och knapp", () => {
        expect.assertions(2);
        const wrapper = montera();

        expect(wrapper.find('[data-test="inline-table"]').exists()).toBe(true);
        expect(wrapper.find('[data-test="add-row-button"]').exists()).toBe(
            true,
        );
    });

    it("ska rendera sorterbar och filtrerbar tabell med knapp", () => {
        expect.assertions(2);
        const wrapper = montera({ sortable: true });

        expect(wrapper.find('[data-test="sort-filter-dataset"]').exists()).toBe(
            true,
        );
        expect(wrapper.find('[data-test="add-row-button"]').exists()).toBe(
            true,
        );
    });

    it("ska skicka selectable till tabellen", () => {
        expect.assertions(1);
        expect(
            montera({ selectable: "single" })
                .getComponent({ name: "FTable" })
                .props("selectable"),
        ).toBe("single");
    });

    it("ska kräva belopp, fr.o.m, t.o.m och datum i de redigerbara cellerna", () => {
        expect.assertions(1);
        const obligatoriska = kolumner(montera())
            .filter((k) => k.validation && "required" in k.validation)
            .map((k) => k.key);

        expect(obligatoriska).toEqual([
            "bedomdInkomstBelopp",
            "bedomdInkomstFrom",
            "bedomdInkomstTom",
            "bedomdInkomstDatum",
        ]);
    });

    it("ska lägga till en ny rad med dagens datum och skicka den till värden", async () => {
        expect.assertions(3);
        const rader = kopia();
        const wrapper = montera({}, rader);
        const antal = stallningstagnaInkomster.length;

        await wrapper.get('[data-test="add-row-button"]').trigger("click");

        const skickat = wrapper.emitted("update:modelValue")?.[0]?.[0] as
            StallningstagenInkomst[] | undefined;
        expect(skickat).toHaveLength(antal + 1);
        expect(skickat?.[antal].bedomdInkomstDatum).toBe(dagensDatum());
        expect(rader).toHaveLength(antal);
    });

    it("ska fråga innan en rad tas bort och behålla raden om man avbryter", async () => {
        expect.assertions(3);
        const rader = kopia();
        const wrapper = montera({}, rader);
        confirmModal.mockResolvedValue(false);
        const taBort = kolumner(wrapper).find((k) => k.header === "Åtgärd");

        taBort?.onClick?.(stallningstagnaInkomster[0]);
        await vi.waitFor(() => {
            expect(confirmModal).toHaveBeenCalledWith(
                expect.objectContaining({ heading: "Ta bort inkomst" }),
            );
        });
        expect(rader).toHaveLength(stallningstagnaInkomster.length);
        expect(wrapper.emitted("update:modelValue")).toBeUndefined();
    });
});
