import { type DirectiveBinding } from "vue";
import { FFormModal } from "@fkui/vue";
import { shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import NyStallningstagenInkomstFormModal from "./NyStallningstagenInkomstFormModal.vue";

interface Validering {
    dataTest: string | undefined;
    modifiers: string[];
    value: unknown;
}

function monteraMedValidering(): {
    wrapper: ReturnType<typeof shallowMount>;
    valideringar: Validering[];
} {
    const valideringar: Validering[] = [];
    const wrapper = shallowMount(NyStallningstagenInkomstFormModal, {
        props: { datum: "2026-12-18" },
        global: {
            stubs: {
                FFormModal: {
                    name: "FFormModal",
                    props: ["value"],
                    emits: ["close"],
                    template: `<div><slot name="input-text-fields"></slot></div>`,
                },
                FSelectField: { template: `<div><slot></slot></div>` },
            },
            directives: {
                validation: {
                    mounted(el: HTMLElement, binding: DirectiveBinding) {
                        valideringar.push({
                            dataTest: el.dataset.test,
                            modifiers: Object.keys(binding.modifiers),
                            value: binding.value,
                        });
                    },
                },
            },
        },
    });
    return { wrapper, valideringar };
}

describe("NyStallningstagenInkomstFormModal", () => {
    it("ska initiera inkomsten med datum från prop", () => {
        expect.assertions(1);
        const { wrapper } = monteraMedValidering();

        expect(wrapper.findComponent(FFormModal).props("value")).toEqual({
            bedomdInkomstDatum: "2026-12-18",
        });
    });

    it("ska inte visa datum som fält i formuläret", () => {
        expect.assertions(1);
        const { wrapper } = monteraMedValidering();

        expect(wrapper.find('[data-test="datum-datepicker"]').exists()).toBe(
            false,
        );
    });

    it("ska kräva typ, belopp, fr.o.m, t.o.m och periodisering", () => {
        expect.assertions(1);
        const { valideringar } = monteraMedValidering();

        expect(
            valideringar
                .filter((v) => v.modifiers.includes("required"))
                .map((v) => v.dataTest),
        ).toEqual([
            "inkomsttyp-select",
            "belopp-input",
            "from-datepicker",
            "tom-datepicker",
            "periodisering-select",
        ]);
    });

    it("ska validera att t.o.m inte är tidigare än fr.o.m", () => {
        expect.assertions(2);
        const { valideringar } = monteraMedValidering();
        const tom = valideringar.find((v) => v.dataTest === "tom-datepicker");

        expect(tom?.modifiers).toContain("minDate");
        expect(tom?.value).toEqual({
            minDate: {
                limit: "1900-01-01",
                errorMessage:
                    "Till och med kan inte vara tidigare än från och med.",
            },
        });
    });

    it("ska erbjuda de åtta inkomsttyperna och fem periodiseringarna", () => {
        expect.assertions(2);
        const { wrapper } = monteraMedValidering();

        expect(
            wrapper.findAll('[data-test="inkomsttyp-select"] option'),
        ).toHaveLength(8);
        expect(
            wrapper.findAll('[data-test="periodisering-select"] option'),
        ).toHaveLength(5);
    });

    it("ska emit:a close med payload när formuläret stängs", () => {
        expect.assertions(1);
        const { wrapper } = monteraMedValidering();

        wrapper
            .findComponent(FFormModal)
            .vm.$emit("close", { reason: "cancel" });

        expect(wrapper.emitted("close")).toEqual([[{ reason: "cancel" }]]);
    });
});
