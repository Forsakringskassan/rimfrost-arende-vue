import { FFormModal } from "@fkui/vue";
import { shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import AndraStallningstagenKostnadFormModal from "./AndraStallningstagenKostnadFormModal.vue";
import type { StallningstagenKostnad } from "./model/stallningstagen-kostnad";

const kostnad: StallningstagenKostnad = {
    bedomdIKostnadTyp: "boendekostnad",
    bedomdKostnadBelopp: 8500,
    bedomdKostnadFrom: "2025-01-01",
    bedomdkostnadTom: "2025-12-31",
    periodisering: "manad",
    bedomdKostnadDatum: "2025-01-01",
};

describe("AndraStallningstagenKostnadFormModal", () => {
    it("ska skicka med kostnaden till formulärmodalen", () => {
        expect.assertions(2);

        const wrapper = shallowMount(AndraStallningstagenKostnadFormModal, {
            props: {
                value: kostnad,
            },
            global: {
                directives: {
                    validation: {},
                },
            },
        });

        const formModal = wrapper.findComponent({ name: "FFormModal" });

        expect(formModal.props("value")).toEqual(kostnad);
        expect(formModal.props("value")).not.toBe(kostnad);
    });

    it("ska använda en kopia av kostnaden och inte originalobjektet", () => {
        expect.assertions(2);

        const wrapper = shallowMount(AndraStallningstagenKostnadFormModal, {
            props: {
                value: kostnad,
            },
            global: {
                directives: {
                    validation: {},
                },
            },
        });
        const formModal = wrapper.findComponent(FFormModal);

        const formValue = formModal.props("value");

        expect(formValue).toEqual(kostnad);
        expect(formValue).not.toBe(kostnad);
    });

    it("ska vidarebefordra close-eventet med dess payload", () => {
        expect.assertions(1);

        const wrapper = shallowMount(AndraStallningstagenKostnadFormModal, {
            props: {
                value: kostnad,
            },
            global: {
                directives: {
                    validation: {},
                },
            },
        });
        const formModal = wrapper.findComponent(FFormModal);

        const payload = {
            reason: "confirm",
            data: {
                ...kostnad,
                bedomdKostnadBelopp: 15_000,
            },
        };

        formModal.vm.$emit("close", payload);

        expect(wrapper.emitted("close")).toEqual([[payload]]);
    });

    it("ska vidarebefordra close-eventet även när ändringen avbryts", () => {
        expect.assertions(1);

        const wrapper = shallowMount(AndraStallningstagenKostnadFormModal, {
            props: {
                value: kostnad,
            },
            global: {
                directives: {
                    validation: {},
                },
            },
        });
        const formModal = wrapper.findComponent(FFormModal);

        const closeEvent = {
            reason: "cancel",
        };

        formModal.vm.$emit("close", closeEvent);

        expect(wrapper.emitted("close")).toEqual([[closeEvent]]);
    });

    it("ska inte ändra originalkostnaden när formulärets kopia ändras", () => {
        expect.assertions(1);

        const wrapper = shallowMount(AndraStallningstagenKostnadFormModal, {
            props: {
                value: kostnad,
            },
            global: {
                directives: {
                    validation: {},
                },
            },
        });
        const formModal = wrapper.findComponent(FFormModal);

        const formValue = formModal.props("value") as StallningstagenKostnad;

        formValue.bedomdKostnadBelopp = 20_000;

        expect(kostnad.bedomdKostnadBelopp).toBe(8500);
    });
});
