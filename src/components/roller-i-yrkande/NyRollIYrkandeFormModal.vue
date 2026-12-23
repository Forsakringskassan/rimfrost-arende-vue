<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from "vue";
import { ValidationService } from "@fkui/logic";
import {
    FFieldset,
    FFormModal,
    FOrganisationsnummerTextField,
    FPersonnummerTextField,
    FRadioField,
    FSelectField,
} from "@fkui/vue";
import { nyttId, upptagnaRoller } from "./model/individ";
import { type IdTyp, type RollIYrkande, IDTYP_ETIKETT } from "./model/roll-i-yrkande";
import { type YrkanderollTyper, YRKANDEROLL_ETIKETT } from "./model/yrkanderoll-typer";

const { kopplingar } = defineProps<{
    /** Befintliga kopplingar i yrkandet. Används för att stoppa dubbletter. */
    kopplingar: RollIYrkande[];
}>();
const emit = defineEmits<{
    close: [payload: { reason: string; data?: RollIYrkande }];
}>();

/* Eget interface baserat på RollIYrkande så att fälten renderas opopulerade. */
interface RollInputObjekt {
    id: string;
    individ: { idTyp?: IdTyp; varde?: string };
    yrkanderoll?: YrkanderollTyper;
}

const roll = ref<RollInputObjekt>({ id: nyttId(), individ: {} });

/* Byter man mellan person och organisation töms numret, eftersom formaten skiljer sig. */
watch(
    () => roll.value.individ.idTyp,
    () => {
        roll.value.individ.varde = undefined;
    },
);

const rollValidering = computed(() => ({
    blacklist: {
        values: upptagnaRoller(kopplingar, roll.value.individ),
        errorMessage: "Personen eller organisationen har redan den här rollen.",
    },
}));

/*
 * FKUI validerar inte om fältet när valideringens konfiguration ändras. Ändras numret efter att
 * rollen valts, validera rollen igen så att felet om dubblett visas eller försvinner direkt.
 */
const rollFalt = useTemplateRef<{ $el: HTMLElement }>("roll-falt");
watch(rollValidering, async () => {
    if (!roll.value.yrkanderoll) {
        return;
    }
    await nextTick();
    const select = rollFalt.value?.$el.querySelector("select");
    if (select) {
        await ValidationService.validateElement(select);
    }
});
</script>

<template>
    <f-form-modal :value="roll" @close="(event) => emit('close', event)">
        <template #header> Lägg till person eller organisation </template>
        <template #input-text-fields>
            <f-fieldset v-validation.required name="idtyp" data-test="idtyp-fieldset">
                <template #label> Typ </template>
                <f-radio-field
                    v-for="(etikett, kod) in IDTYP_ETIKETT"
                    :key="kod"
                    v-model="roll.individ.idTyp"
                    :value="kod"
                    :data-test="`idtyp-${kod}`"
                >
                    {{ etikett }}
                </f-radio-field>
            </f-fieldset>
            <f-personnummer-text-field
                v-if="roll.individ.idTyp === 'PERSONNUMMER'"
                v-model="roll.individ.varde"
                v-validation.required
                data-test="personnummer-input"
            ></f-personnummer-text-field>
            <f-organisationsnummer-text-field
                v-else-if="roll.individ.idTyp === 'ORGANISATIONSNUMMER'"
                v-model="roll.individ.varde"
                v-validation.required
                data-test="organisationsnummer-input"
            ></f-organisationsnummer-text-field>
            <f-select-field
                ref="roll-falt"
                v-model="roll.yrkanderoll"
                v-validation.required.blacklist="rollValidering"
                data-test="roll-select"
            >
                <template #label> Roll i yrkandet </template>
                <option v-for="(etikett, kod) in YRKANDEROLL_ETIKETT" :key="kod" :value="kod">{{ etikett }}</option>
            </f-select-field>
        </template>
    </f-form-modal>
</template>
