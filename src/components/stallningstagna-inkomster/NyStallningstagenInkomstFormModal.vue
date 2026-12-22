<script setup lang="ts">
import { computed, ref } from "vue";
import { FCurrencyTextField, FDatepickerField, FFormModal, FSelectField } from "@fkui/vue";
import { type Periodisering, PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";
import { type StallningstagnaInkomsttyper, INKOMSTTYP_ETIKETT } from "./model/stallningstagna-inkomsttyper";
import { tomMinDate } from "./model/tom-validering";

const { datum } = defineProps<{
    /** Datum för ställningstagandet. Visas inte i formuläret. */
    datum: string;
}>();
const emit = defineEmits<{
    close: [payload: { reason: string; data?: StallningstagenInkomst }];
}>();

/* Eget interface baserat på StallningstagenInkomst så att fälten renderas opopulerade. */
interface InkomstInputObjekt {
    bedomdInkomstTyp?: StallningstagnaInkomsttyper;
    bedomdInkomstBelopp?: number;
    bedomdInkomstFrom?: string;
    bedomdInkomstTom?: string;
    periodisering?: Periodisering;
    bedomdInkomstDatum: string;
}

const inkomst = ref<InkomstInputObjekt>({ bedomdInkomstDatum: datum });
const tomValidering = computed(() => ({ minDate: tomMinDate(inkomst.value.bedomdInkomstFrom) }));
</script>

<template>
    <f-form-modal :value="inkomst" @close="(event) => emit('close', event)">
        <template #header> Lägg till inkomst </template>
        <template #input-text-fields>
            <f-select-field v-model="inkomst.bedomdInkomstTyp" v-validation.required data-test="inkomsttyp-select">
                <template #label> Inkomsttyp </template>
                <option v-for="(etikett, kod) in INKOMSTTYP_ETIKETT" :key="kod" :value="kod">{{ etikett }}</option>
            </f-select-field>
            <f-currency-text-field v-model="inkomst.bedomdInkomstBelopp" v-validation.required data-test="belopp-input">
                Belopp (kr)
            </f-currency-text-field>
            <f-datepicker-field v-model="inkomst.bedomdInkomstFrom" v-validation.required data-test="from-datepicker">
                Från och med
            </f-datepicker-field>
            <f-datepicker-field
                v-model="inkomst.bedomdInkomstTom"
                v-validation.required.minDate="tomValidering"
                data-test="tom-datepicker"
            >
                Till och med
            </f-datepicker-field>
            <f-select-field v-model="inkomst.periodisering" v-validation.required data-test="periodisering-select">
                <template #label> Periodisering </template>
                <option v-for="(etikett, kod) in PERIODISERING_ETIKETT" :key="kod" :value="kod">{{ etikett }}</option>
            </f-select-field>
        </template>
    </f-form-modal>
</template>
