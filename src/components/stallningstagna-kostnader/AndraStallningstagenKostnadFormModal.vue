<script setup lang="ts">
import { ref } from "vue";
import { FCurrencyTextField, FDatepickerField, FFormModal, FSelectField } from "@fkui/vue";
import { PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";
import { KOSTNADSTYP_ETIKETT } from "./model/stallningstagna-kostnadstyper";

const { value: kostnad } = defineProps<{ value: StallningstagenKostnad }>();
const emit = defineEmits<{
    close: [payload: { reason: string; data?: StallningstagenKostnad }];
}>();
const kostnadKopia = ref({ ...kostnad });
</script>

<template>
    <f-form-modal :value="kostnadKopia" @close="(event) => emit('close', event)">
        <template #header> Ändra kostnad </template>
        <template #input-text-fields>
            <f-select-field
                v-model="kostnadKopia.bedomdIKostnadTyp"
                v-validation.required
                data-test="kostnadstyp-select"
            >
                <template #label> Kostnadstyp </template>
                <option value="boendekostnad">{{ KOSTNADSTYP_ETIKETT.boendekostnad }}</option>
                <option value="forsorjningskostnad">{{ KOSTNADSTYP_ETIKETT.forsorjningskostnad }}</option>
            </f-select-field>
            <f-currency-text-field
                v-model="kostnadKopia.bedomdKostnadBelopp"
                v-validation.required
                data-test="belopp-input"
            >
                Belopp (kr)
            </f-currency-text-field>
            <f-datepicker-field
                v-model="kostnadKopia.bedomdKostnadFrom"
                v-validation.required
                data-test="from-datepicker"
            >
                Från och med.
            </f-datepicker-field>
            <f-datepicker-field v-model="kostnadKopia.bedomdkostnadTom" data-test="tom-datepicker">
                Till och med. (valfri)</f-datepicker-field
            >
            <f-select-field v-model="kostnadKopia.periodisering" v-validation.required data-test="periodisering-select">
                <template #label> Periodisering </template>
                <option value="manad">{{ PERIODISERING_ETIKETT.manad }}</option>
                <option value="vecka">{{ PERIODISERING_ETIKETT.vecka }}</option>
                <option value="dag">{{ PERIODISERING_ETIKETT.dag }}</option>
                <option value="engangs">{{ PERIODISERING_ETIKETT.engangs }}</option>
            </f-select-field>
            <f-datepicker-field
                v-model="kostnadKopia.bedomdKostnadDatum"
                v-validation.required
                data-test="regdatum-datepicker"
            >
                Datum
            </f-datepicker-field>
        </template>
    </f-form-modal>
</template>
