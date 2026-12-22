import { type DirectiveBinding } from "vue";
import { FFormModal } from "@fkui/vue";
import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import AndraStallningstagenInkomstFormModal from "./AndraStallningstagenInkomstFormModal.vue";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";

const inkomst: StallningstagenInkomst = {
    bedomdInkomstTyp: "bgi",
    bedomdInkomstBelopp: 35_000,
    bedomdInkomstFrom: "2026-06-01",
    bedomdInkomstTom: "2026-12-31",
    periodisering: "manad",
    bedomdInkomstDatum: "2026-11-24",
};

function montera(
    valideringar: Array<{
        dataTest: string | null;
        modifiers: string[];
        value: unknown;
    }> = [],
): VueWrapper {
    return shallowMount(AndraStallningstagenInkomstFormModal, {
        props: { value: inkomst },
        global: {
            stubs: {
                FFormModal: {
                    name: "FFormModal",
                    props: ["value"],
                    emits: ["close"],
                    template: `<div><slot name="input-text-fields"></slot></div>`,
                },
            },
            directives: {
                validation: {
                    mounted(el: HTMLElement, binding: DirectiveBinding) {
                        valideringar.push({
                            dataTest: el.dataset.test ?? null,
                            modifiers: Object.keys(binding.modifiers),
                            value: binding.value,
                        });
                    },
                },
            },
        },
    }) as VueWrapper;
}

describe("AndraStallningstagenInkomstFormModal", () => {
    it("ska skicka en kopia av inkomsten till formulärmodalen", () => {
        expect.assertions(2);
        const formModal = montera().findComponent(FFormModal);

        expect(formModal.props("value")).toEqual(inkomst);
        expect(formModal.props("value")).not.toBe(inkomst);
    });

    it("ska inte ändra originalinkomsten när kopian ändras", () => {
        expect.assertions(1);
        const formValue = montera()
            .findComponent(FFormModal)
            .props("value") as StallningstagenInkomst;

        formValue.bedomdInkomstBelopp = 20_000;

        expect(inkomst.bedomdInkomstBelopp).toBe(35_000);
    });

    it("ska visa datum som ett obligatoriskt fält", () => {
        expect.assertions(1);
        const valideringar: Array<{
            dataTest: string | null;
            modifiers: string[];
            value: unknown;
        }> = [];
        montera(valideringar);

        expect(
            valideringar.find((v) => v.dataTest === "datum-datepicker")
                ?.modifiers,
        ).toEqual(["required"]);
    });

    it("ska kräva alla fält och validera t.o.m mot fr.o.m", () => {
        expect.assertions(2);
        const valideringar: Array<{
            dataTest: string | null;
            modifiers: string[];
            value: unknown;
        }> = [];
        montera(valideringar);

        expect(
            valideringar.every((v) => v.modifiers.includes("required")),
        ).toBe(true);
        expect(
            valideringar.find((v) => v.dataTest === "tom-datepicker")?.value,
        ).toEqual({
            minDate: {
                limit: "2026-06-01",
                errorMessage:
                    "Till och med kan inte vara tidigare än från och med.",
            },
        });
    });

    it("ska vidarebefordra close-eventet med dess payload", () => {
        expect.assertions(1);
        const wrapper = montera();
        const payload = {
            reason: "confirm",
            data: { ...inkomst, bedomdInkomstBelopp: 15_000 },
        };

        wrapper.findComponent(FFormModal).vm.$emit("close", payload);

        expect(wrapper.emitted("close")).toEqual([[payload]]);
    });
});
