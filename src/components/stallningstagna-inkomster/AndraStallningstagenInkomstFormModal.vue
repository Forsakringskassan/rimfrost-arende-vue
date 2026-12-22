<script setup lang="ts">
import { computed, ref } from "vue";
import { FCurrencyTextField, FDatepickerField, FFormModal, FSelectField } from "@fkui/vue";
import { PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenInkomst } from "./model/stallningstagen-inkomst";
import { INKOMSTTYP_ETIKETT } from "./model/stallningstagna-inkomsttyper";
import { tomMinDate } from "./model/tom-validering";

const { value: inkomst } = defineProps<{ value: StallningstagenInkomst }>();
const emit = defineEmits<{
    close: [payload: { reason: string; data?: StallningstagenInkomst }];
}>();
const inkomstKopia = ref({ ...inkomst });
const tomValidering = computed(() => ({ minDate: tomMinDate(inkomstKopia.value.bedomdInkomstFrom) }));
</script>

<template>
    <f-form-modal :value="inkomstKopia" @close="(event) => emit('close', event)">
        <template #header> Ändra inkomst </template>
        <template #input-text-fields>
            <f-select-field v-model="inkomstKopia.bedomdInkomstTyp" v-validation.required data-test="inkomsttyp-select">
                <template #label> Inkomsttyp </template>
                <option v-for="(etikett, kod) in INKOMSTTYP_ETIKETT" :key="kod" :value="kod">{{ etikett }}</option>
            </f-select-field>
            <f-currency-text-field
                v-model="inkomstKopia.bedomdInkomstBelopp"
                v-validation.required
                data-test="belopp-input"
            >
                Belopp (kr)
            </f-currency-text-field>
            <f-datepicker-field
                v-model="inkomstKopia.bedomdInkomstFrom"
                v-validation.required
                data-test="from-datepicker"
            >
                Från och med
            </f-datepicker-field>
            <f-datepicker-field
                v-model="inkomstKopia.bedomdInkomstTom"
                v-validation.required.minDate="tomValidering"
                data-test="tom-datepicker"
            >
                Till och med
            </f-datepicker-field>
            <f-select-field v-model="inkomstKopia.periodisering" v-validation.required data-test="periodisering-select">
                <template #label> Periodisering </template>
                <option v-for="(etikett, kod) in PERIODISERING_ETIKETT" :key="kod" :value="kod">{{ etikett }}</option>
            </f-select-field>
            <!-- Öppen fråga (SIN-Q5): ska datum gå att redigera eller alltid sättas automatiskt? -->
            <f-datepicker-field
                v-model="inkomstKopia.bedomdInkomstDatum"
                v-validation.required
                data-test="datum-datepicker"
            >
                Datum
            </f-datepicker-field>
        </template>
    </f-form-modal>
</template>
