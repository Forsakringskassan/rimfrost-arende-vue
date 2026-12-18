import { mount, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import NyStallningstagenKostnadFormModal from "./NyStallningstagenKostnadFormModal.vue";

describe("LaggTillKostnad", () => {
    it("ska initiera kostnad med datum från prop", () => {
        expect.assertions(2);

        const datum = "2026-12-18";

        const wrapper = mount(NyStallningstagenKostnadFormModal, {
            props: {
                datum,
            },
            global: {
                stubs: {
                    FFormModal: {
                        name: "FFormModal",
                        props: ["value"],
                        emits: ["close"],
                        template: `<div></div>`,
                    },
                    FCurrencyTextField: true,
                    FDatepickerField: true,
                    FSelectField: true,
                },
                directives: {
                    validation: {},
                },
            },
        });

        const formModal = wrapper.findComponent({ name: "FFormModal" });

        expect(formModal.exists()).toBe(true);
        expect(formModal.props("value")).toEqual({
            bedomdKostnadDatum: datum,
        });
    });

    it("ska emit:a close med payload när formuläret stängs", async () => {
        expect.assertions(1);

        const FFormModalStub = {
            template: `
                <button data-test="close" @click="$emit('close', payload)">
                    Close
                </button>
            `,
            props: ["value"],
            emits: ["close"],
            setup() {
                return {
                    payload: { reason: "cancel" },
                };
            },
        };
        const datum = "2026-12-18";

        const wrapper = shallowMount(NyStallningstagenKostnadFormModal, {
            props: {
                datum,
            },
            global: {
                stubs: {
                    FFormModal: FFormModalStub,
                },
                directives: {
                    validation: {},
                },
            },
        });

        await wrapper.find('[data-test="close"]').trigger("click");

        expect(wrapper.emitted("close")).toEqual([[{ reason: "cancel" }]]);
    });
});
