import { defineComponent, h } from "vue";
import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AndraRollIYrkandeFormModal from "./AndraRollIYrkandeFormModal.vue";
import NyRollIYrkandeFormModal from "./NyRollIYrkandeFormModal.vue";
import RedigeraRollerIYrkande from "./RedigeraRollerIYrkande.vue";
import { type RollIYrkande } from "./model/roll-i-yrkande";
import { rollerIYrkande } from "./roller-data";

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
    onUpdate: (item: RollIYrkande, commit: Commit) => Promise<void>;
    onDelete: (item: RollIYrkande, commit: Commit) => Promise<void>;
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

function montera(): {
    wrapper: VueWrapper;
    crud: CrudProps;
} {
    const wrapper = shallowMount(RedigeraRollerIYrkande, {
        props: { modelValue: rollerIYrkande },
        global: { stubs: { FCrudDataset: CrudStub } },
    });
    const crud = wrapper
        .findComponent(CrudStub)
        .props() as unknown as CrudProps;
    return { wrapper, crud };
}

const sokande = rollerIYrkande[0];
const ombud = rollerIYrkande[3];

describe("RedigeraRollerIYrkande", () => {
    beforeEach(() => {
        formModal.mockReset();
        confirmModal.mockReset();
    });

    it("ska visa standardrubriken", () => {
        expect.assertions(1);
        expect(montera().wrapper.get("h2").text()).toBe(
            "Personer och organisationer i yrkandet",
        );
    });

    it("ska skicka v-model vidare till FCrudDataset och tillbaka", () => {
        expect.assertions(2);
        const { wrapper } = montera();
        const crud = wrapper.findComponent(CrudStub);
        const nya = rollerIYrkande.slice(1);

        expect(crud.props("modelValue")).toEqual(rollerIYrkande);
        crud.vm.$emit("update:modelValue", nya);
        expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([nya]);
    });

    it("ska öppna formuläret för ny koppling med befintliga kopplingar och lägga till resultatet", async () => {
        expect.assertions(3);
        const { crud } = montera();
        formModal.mockResolvedValue(ombud);
        const commit = vi.fn();

        await crud.onCreate(commit);

        expect(formModal.mock.calls[0][0]).toBe(NyRollIYrkandeFormModal);
        expect(formModal.mock.calls[0][1].props.kopplingar).toEqual(
            rollerIYrkande,
        );
        expect(commit).toHaveBeenCalledWith(
            ombud,
            "Djurkliniken AB som ombud har lagts till",
        );
    });

    it("ska använda numret när namn saknas", async () => {
        expect.assertions(1);
        const { crud } = montera();
        const utanNamn = rollerIYrkande[2];
        formModal.mockResolvedValue(utanNamn);
        const commit = vi.fn();

        await crud.onCreate(commit);

        expect(commit).toHaveBeenCalledWith(
            utanNamn,
            "800124-9286 som ställföreträdare har lagts till",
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

    it("ska ändra roll via formuläret", async () => {
        expect.assertions(3);
        const { crud } = montera();
        const andrad: RollIYrkande = {
            ...sokande,
            yrkanderoll: "BAS_DEN_SOM_VARDAS",
        };
        formModal.mockResolvedValue(andrad);
        const commit = vi.fn();

        await crud.onUpdate(sokande, commit);

        expect(formModal.mock.calls[0][0]).toBe(AndraRollIYrkandeFormModal);
        expect(formModal.mock.calls[0][1].props.value).toBe(sokande);
        expect(commit).toHaveBeenCalledWith(
            andrad,
            "Anna Andersson som den som vårdas har ändrats",
        );
    });

    it("ska ta bort en koppling först efter bekräftelse", async () => {
        expect.assertions(2);
        const { crud } = montera();
        confirmModal.mockResolvedValue(true);
        const commit = vi.fn();

        await crud.onDelete(ombud, commit);

        expect(confirmModal).toHaveBeenCalledWith(
            expect.objectContaining({ heading: "Ta bort koppling" }),
        );
        expect(commit).toHaveBeenCalledWith(
            "Djurkliniken AB som ombud har tagits bort",
        );
    });

    it("ska inte ta bort kopplingen när borttagningen avbryts", async () => {
        expect.assertions(1);
        const { crud } = montera();
        confirmModal.mockResolvedValue(false);
        const commit = vi.fn();

        await crud.onDelete(ombud, commit);

        expect(commit).not.toHaveBeenCalled();
    });
});
