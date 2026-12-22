import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import RedigeraRollerIYrkande from "./RedigeraRollerIYrkande.vue";
import RollerIYrkande from "./RollerIYrkande.vue";
import VisaRollerIYrkande from "./VisaRollerIYrkande.vue";
import { rollerIYrkande } from "./roller-data";

describe("RollerIYrkande", () => {
    it("ska visa redigeringsläget som standard", () => {
        expect.assertions(2);
        const wrapper = shallowMount(RollerIYrkande, {
            props: { modelValue: rollerIYrkande },
        });

        expect(wrapper.findComponent(RedigeraRollerIYrkande).exists()).toBe(
            true,
        );
        expect(wrapper.findComponent(VisaRollerIYrkande).exists()).toBe(false);
    });

    it("ska visa visningsläget när readonly är satt", () => {
        expect.assertions(3);
        const wrapper = shallowMount(RollerIYrkande, {
            props: {
                modelValue: rollerIYrkande,
                readonly: true,
                rubrik: "Kopplade parter",
            },
        });
        const visa = wrapper.findComponent(VisaRollerIYrkande);

        expect(wrapper.findComponent(RedigeraRollerIYrkande).exists()).toBe(
            false,
        );
        expect(visa.props("roller")).toEqual(rollerIYrkande);
        expect(visa.props("rubrik")).toBe("Kopplade parter");
    });

    it("ska skicka ändringar från redigeringsläget till värden", () => {
        expect.assertions(1);
        const wrapper = shallowMount(RollerIYrkande, {
            props: { modelValue: rollerIYrkande },
        });
        const nya = rollerIYrkande.slice(1);

        const redigera: VueWrapper = wrapper.findComponent(
            RedigeraRollerIYrkande,
        );
        redigera.vm.$emit("update:modelValue", nya);

        expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([nya]);
    });
});
