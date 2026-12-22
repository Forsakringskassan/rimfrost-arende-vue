import { type DirectiveBinding, nextTick } from "vue";
import { FFormModal } from "@fkui/vue";
import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import NyRollIYrkandeFormModal from "./NyRollIYrkandeFormModal.vue";
import { rollerIYrkande } from "./roller-data";

interface Validering {
    dataTest: string | undefined;
    modifiers: string[];
    value: unknown;
}

interface FormVarde {
    id: string;
    individ: { idTyp?: string; varde?: string };
    yrkanderoll?: string;
}

function montera(): {
    wrapper: VueWrapper;
    valideringar: Map<string | undefined, Validering>;
} {
    const valideringar = new Map<string | undefined, Validering>();
    function spara(el: HTMLElement, binding: DirectiveBinding): void {
        valideringar.set(el.dataset.test, {
            dataTest: el.dataset.test,
            modifiers: Object.keys(binding.modifiers),
            value: binding.value,
        });
    }
    const wrapper = shallowMount(NyRollIYrkandeFormModal, {
        props: { kopplingar: rollerIYrkande },
        global: {
            stubs: {
                FFormModal: {
                    name: "FFormModal",
                    props: ["value"],
                    emits: ["close"],
                    template: `<div><slot name="input-text-fields"></slot></div>`,
                },
                FSelectField: { template: `<div><slot></slot></div>` },
                FFieldset: { template: `<div><slot></slot></div>` },
            },
            directives: { validation: { mounted: spara, updated: spara } },
        },
    }) as VueWrapper;
    return { wrapper, valideringar };
}

function formVarde(wrapper: VueWrapper): FormVarde {
    return wrapper.findComponent(FFormModal).props("value") as FormVarde;
}

describe("NyRollIYrkandeFormModal", () => {
    it("ska skapa en tom koppling med ett nytt id", () => {
        expect.assertions(2);
        const varde = formVarde(montera().wrapper);

        expect(varde.id).toMatch(/^[\da-f-]{36}$/);
        expect(varde.individ).toEqual({});
    });

    it("ska ge varje ny koppling ett eget id", () => {
        expect.assertions(1);
        expect(formVarde(montera().wrapper).id).not.toBe(
            formVarde(montera().wrapper).id,
        );
    });

    it("ska kräva typ och roll", () => {
        expect.assertions(2);
        const { valideringar } = montera();

        expect(valideringar.get("idtyp-fieldset")?.modifiers).toContain(
            "required",
        );
        expect(valideringar.get("roll-select")?.modifiers).toEqual([
            "required",
            "blacklist",
        ]);
    });

    it("ska visa fältet för personnummer eller organisationsnummer beroende på typ", async () => {
        expect.assertions(4);
        const { wrapper } = montera();
        expect(wrapper.find('[data-test="personnummer-input"]').exists()).toBe(
            false,
        );

        formVarde(wrapper).individ.idTyp = "PERSONNUMMER";
        await nextTick();
        expect(wrapper.find('[data-test="personnummer-input"]').exists()).toBe(
            true,
        );

        formVarde(wrapper).individ.idTyp = "ORGANISATIONSNUMMER";
        await nextTick();
        expect(wrapper.find('[data-test="personnummer-input"]').exists()).toBe(
            false,
        );
        expect(
            wrapper.find('[data-test="organisationsnummer-input"]').exists(),
        ).toBe(true);
    });

    it("ska tömma numret när typen byts", async () => {
        expect.assertions(1);
        const { wrapper } = montera();
        const varde = formVarde(wrapper);
        varde.individ.idTyp = "PERSONNUMMER";
        await nextTick();
        varde.individ.varde = "19850101-1236";
        await nextTick();

        varde.individ.idTyp = "ORGANISATIONSNUMMER";
        await nextTick();

        expect(varde.individ.varde).toBeUndefined();
    });

    it("ska spärra de roller som numret redan har", async () => {
        expect.assertions(2);
        const { wrapper, valideringar } = montera();
        expect(valideringar.get("roll-select")?.value).toEqual({
            blacklist: {
                values: [],
                errorMessage:
                    "Personen eller organisationen har redan den här rollen.",
            },
        });

        const varde = formVarde(wrapper);
        varde.individ.idTyp = "PERSONNUMMER";
        await nextTick();
        varde.individ.varde = "19850101-1236";
        await nextTick();

        expect(valideringar.get("roll-select")?.value).toEqual({
            blacklist: {
                values: ["BAS_SOKANDE", "BAS_DEN_SOM_SAKFRAGAN_AVSER"],
                errorMessage:
                    "Personen eller organisationen har redan den här rollen.",
            },
        });
    });

    it("ska erbjuda de sex BAS-rollerna", () => {
        expect.assertions(1);
        expect(
            montera().wrapper.findAll('[data-test="roll-select"] option'),
        ).toHaveLength(6);
    });

    it("ska emit:a close med payload när formuläret stängs", () => {
        expect.assertions(1);
        const { wrapper } = montera();

        wrapper
            .findComponent(FFormModal)
            .vm.$emit("close", { reason: "cancel" });

        expect(wrapper.emitted("close")).toEqual([[{ reason: "cancel" }]]);
    });
});
