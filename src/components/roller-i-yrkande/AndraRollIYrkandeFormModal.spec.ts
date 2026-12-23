import { type DirectiveBinding, nextTick } from "vue";
import { FFormModal } from "@fkui/vue";
import { type VueWrapper, shallowMount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import AndraRollIYrkandeFormModal from "./AndraRollIYrkandeFormModal.vue";
import { type RollIYrkande } from "./model/roll-i-yrkande";
import { rollerIYrkande } from "./roller-data";

const koppling = rollerIYrkande[0];

function montera(): { wrapper: VueWrapper; blacklist: () => unknown } {
    let senaste: unknown;
    function spara(el: HTMLElement, binding: DirectiveBinding): void {
        if (el.dataset.test === "roll-select") {
            senaste = binding.value;
        }
    }
    const wrapper = shallowMount(AndraRollIYrkandeFormModal, {
        props: { value: koppling, kopplingar: rollerIYrkande },
        global: {
            stubs: {
                FFormModal: {
                    name: "FFormModal",
                    props: ["value"],
                    emits: ["close"],
                    template: `<div><slot name="input-text-fields"></slot></div>`,
                },
                FSelectField: { template: `<div><slot></slot></div>` },
                FStaticField: {
                    template: `<div><slot name="label"></slot><slot></slot></div>`,
                },
            },
            directives: { validation: { mounted: spara, updated: spara } },
        },
    }) as VueWrapper;
    return { wrapper, blacklist: () => senaste };
}

function formVarde(wrapper: VueWrapper): RollIYrkande {
    return wrapper.findComponent(FFormModal).props("value") as RollIYrkande;
}

describe("AndraRollIYrkandeFormModal", () => {
    it("ska arbeta på en kopia och behålla id och nummer", async () => {
        expect.assertions(4);
        const { wrapper } = montera();
        const varde = formVarde(wrapper);

        varde.yrkanderoll = "BAS_OMBUD";
        await nextTick();

        expect(varde).not.toBe(koppling);
        expect(koppling.yrkanderoll).toBe("BAS_SOKANDE");
        expect(varde.id).toBe(koppling.id);
        expect(varde.individ).toEqual(koppling.individ);
    });

    it("ska visa numret och namnet som text, inte som fält", () => {
        expect.assertions(3);
        const { wrapper } = montera();

        expect(wrapper.get('[data-test="individ-static"]').text()).toContain(
            "800113-9297, Anna Andersson",
        );
        expect(wrapper.find('[data-test="personnummer-input"]').exists()).toBe(
            false,
        );
        expect(
            wrapper.find('[data-test="organisationsnummer-input"]').exists(),
        ).toBe(false);
    });

    it("ska spärra personens andra roller men inte den egna", () => {
        expect.assertions(1);
        expect(montera().blacklist()).toEqual({
            blacklist: {
                values: ["BAS_DEN_SOM_SAKFRAGAN_AVSER"],
                errorMessage:
                    "Personen eller organisationen har redan den här rollen.",
            },
        });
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
