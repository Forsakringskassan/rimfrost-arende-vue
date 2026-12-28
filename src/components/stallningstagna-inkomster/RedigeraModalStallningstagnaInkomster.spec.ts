import { defineComponent, h } from "vue";
import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import NyStallningstagenInkomstFormModal from "./NyStallningstagenInkomstFormModal.vue";
import RedigeraModalStallningstagnaInkomster from "./RedigeraModalStallningstagnaInkomster.vue";
import { stallningstagnaInkomster } from "./inkomst-data.ts";
import { dagensDatum } from "./model/dagens-datum";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";

const formModal = vi.fn();
const confirmModal = vi.fn();

vi.mock(import("@fkui/vue"), async (importOriginal) => {
    const original = await importOriginal();
    return {
        ...original,
        useModal: (() => ({
            formModal,
            confirmModal,
        })) as unknown as typeof original.useModal,
    };
});

type Commit = ReturnType<typeof vi.fn>;
interface CrudProps {
    onCreate: (commit: Commit) => Promise<void>;
    onUpdate: (item: StallningstagenInkomst, commit: Commit) => Promise<void>;
    onDelete: (item: StallningstagenInkomst, commit: Commit) => Promise<void>;
}

const CrudStub = defineComponent({
    name: "FCrudDataset",
    props: {
        modelValue: { type: Array, default: () => [] },
        onCreate: { type: Function, required: true },
        onUpdate: { type: Function, required: true },
        onDelete: { type: Function, required: true },
    },
    emits: ["update:modelValue"],
    setup(_, { slots }) {
        return () => h("div", slots.default?.());
    },
});

function montera(props: Record<string, unknown> = {}): {
    wrapper: VueWrapper;
    crud: CrudProps;
} {
    const wrapper = shallowMount(RedigeraModalStallningstagnaInkomster, {
        props: { modelValue: stallningstagnaInkomster, ...props },
        global: { stubs: { FCrudDataset: CrudStub } },
    });
    const crud = wrapper
        .findComponent(CrudStub)
        .props() as unknown as CrudProps;
    return { wrapper, crud };
}

const inkomst = stallningstagnaInkomster[0];

describe("RedigeraModalStallningstagnaInkomster", () => {
    beforeEach(() => {
        formModal.mockReset();
        confirmModal.mockReset();
    });

    it("ska visa standardrubriken", () => {
        expect.assertions(1);
        expect(montera().wrapper.get("h2").text()).toBe(
            "Ställningstagna inkomster",
        );
    });

    it("ska skicka rader, valda rader och selectable till tabellen", () => {
        expect.assertions(3);
        const table = montera({
            selectable: "multi",
            selectedRows: [],
        }).wrapper.findComponent({ name: "FTable" });

        expect(table.props("rows")).toEqual(stallningstagnaInkomster);
        expect(table.props("selectedRows")).toEqual([]);
        expect(table.props("selectable")).toBe("multi");
    });

    it("ska skicka v-model vidare till FCrudDataset och tillbaka", () => {
        expect.assertions(2);
        const { wrapper } = montera();
        const crud = wrapper.findComponent(CrudStub);
        const nyaInkomster = stallningstagnaInkomster.slice(1);

        expect(crud.props("modelValue")).toEqual(stallningstagnaInkomster);
        crud.vm.$emit("update:modelValue", nyaInkomster);
        expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([
            nyaInkomster,
        ]);
    });

    it("ska öppna formuläret för ny inkomst med dagens datum och lägga till resultatet", async () => {
        expect.assertions(3);
        const { crud } = montera();
        formModal.mockResolvedValue(inkomst);
        const commit = vi.fn();

        await crud.onCreate(commit);

        expect(formModal.mock.calls[0][0]).toBe(
            NyStallningstagenInkomstFormModal,
        );
        expect(formModal.mock.calls[0][1].props.datum).toBe(dagensDatum());
        expect(commit).toHaveBeenCalledWith(
            inkomst,
            "PGI med belopp 420000 kr har lagts till",
        );
    });

    it("ska inte lägga till något när formuläret avbryts", async () => {
        expect.assertions(1);
        const { crud } = montera();
        formModal.mockRejectedValue(new Error("cancel"));
        const commit = vi.fn();

        await crud.onCreate(commit);

        expect(commit).not.toHaveBeenCalled();
    });

    it("ska ändra en inkomst via formuläret", async () => {
        expect.assertions(2);
        const { crud } = montera();
        const andrad = { ...inkomst, bedomdInkomstBelopp: 450_000 };
        formModal.mockResolvedValue(andrad);
        const commit = vi.fn();

        await crud.onUpdate(inkomst, commit);

        expect(formModal.mock.calls[0][1].props.value).toBe(inkomst);
        expect(commit).toHaveBeenCalledWith(
            andrad,
            "PGI med belopp 450000 kr har ändrats",
        );
    });

    it("ska ta bort en inkomst först efter bekräftelse", async () => {
        expect.assertions(2);
        const { crud } = montera();
        confirmModal.mockResolvedValue(true);
        const commit = vi.fn();

        await crud.onDelete(inkomst, commit);

        expect(confirmModal).toHaveBeenCalledWith(
            expect.objectContaining({ heading: "Ta bort inkomst" }),
        );
        expect(commit).toHaveBeenCalledWith(
            "PGI med belopp 420000 kr har tagits bort",
        );
    });

    it("ska inte ta bort inkomsten när borttagningen avbryts", async () => {
        expect.assertions(1);
        const { crud } = montera();
        confirmModal.mockResolvedValue(false);
        const commit = vi.fn();

        await crud.onDelete(inkomst, commit);

        expect(commit).not.toHaveBeenCalled();
    });
});
