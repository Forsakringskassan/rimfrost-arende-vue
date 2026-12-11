<script setup lang="ts">
import { computed, ref } from "vue";
import { FCheckboxField, FFieldset, FRadioField, FTextField } from "@fkui/vue";
import { LiveExample } from "@forsakringskassan/docs-live-example";
import {
    type StallningstagenKostnad,
    StallningstagnaKostnader,
} from "@forsakringskassan/rimfrost-arende-vue";

const mockStallningstagnaKostnader: StallningstagenKostnad[] = [
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 3500,
        bedomdKostnadFrom: "2027-03-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 3000,
        bedomdKostnadFrom: "2026-12-01",
        bedomdkostnadTom: "2027-03-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 2500,
        bedomdKostnadFrom: "2026-06-01",
        bedomdkostnadTom: "2026-12-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "boendekostnad",
        bedomdKostnadBelopp: 2000,
        bedomdKostnadFrom: "2025-01-01",
        bedomdkostnadTom: "2026-06-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
    {
        bedomdIKostnadTyp: "forsorjningskostnad",
        bedomdKostnadBelopp: 5321,
        bedomdKostnadFrom: "2025-01-01",
        bedomdKostnadDatum: "2026-11-24",
        periodisering: "manad",
    },
];

const rubrik = ref("Ställningstagna kostnader");
const selectedRows = ref<StallningstagenKostnad[]>([]);
const selectable = ref("");
const readonly = ref(false);
const inline = ref(true);
const sortable = ref(false);

const livedata = {
    mockStallningstagnaKostnader,
    rubrik,
    selectedRows,
    selectable,
    sortable,
    inline,
    readonly,
};

const components = { StallningstagnaKostnader };

const rubrikTemplate = computed(() => {
    return rubrik.value !== "Ställningstagna kostnader" ? `rubrik="${rubrik.value}"` : ``;
});

const selectableTemplate = computed(() => {
    switch (selectable.value) {
        case "single":
            return `:selectable="'single'"
            v-model:selected-rows="selectedRows"`;

        case "multi":
            return `:selectable="'multi'"
            v-model:selected-rows="selectedRows"`;

        default:
            return ``;
    }
});

const readonlyTemplate = computed(() => {
    return readonly.value ? `:readonly` : ``;
});

const sortableTemplate = computed(() => {
    return sortable.value ? `:sortable` : ``;
});

const inlineTemplate = computed(() => {
    return inline.value ? `:inline` : ``;
});

const template = computed(() => {
    return /* HTML */ `<stallningstagna-kostnader
        v-model="mockStallningstagnaKostnader"
        ${selectableTemplate.value}
        ${sortableTemplate.value}
        ${readonlyTemplate.value}
        ${inlineTemplate.value}
        ${rubrikTemplate.value}
    />`;
});
</script>

<template>
    <live-example :components :template :livedata>
        <f-text-field v-model="rubrik" v-validation.maxLength="100">
            <template #default> Ändra rubrik </template>
        </f-text-field>
        <f-fieldset name="sortable-checkbox">
            <template #label> Sorterbar </template>
            <f-checkbox-field v-model="sortable" :value="true">
                Sorterbar och filtrerbar
            </f-checkbox-field>
            <f-fieldset name="inline-radio">
                <template #label> Redigeringsmetod </template>
                <f-radio-field v-model="inline" :value="true"> Inline </f-radio-field>
                <f-radio-field v-model="inline" :value="false"> Modal </f-radio-field>
            </f-fieldset>
        </f-fieldset>
        <f-fieldset name="selectable-radio">
            <template #label> Välja rader </template>
            <f-radio-field v-model="selectable" :value="''"> Inga val </f-radio-field>
            <f-radio-field v-model="selectable" :value="'single'"> Enkelval </f-radio-field>
            <f-radio-field v-model="selectable" :value="'multi'"> Flerval </f-radio-field>
        </f-fieldset>
        <f-fieldset name="readonly-checkbox">
            <template #label> Visningsläge </template>
            <f-checkbox-field v-model="readonly" :value="true"> Lås redigering </f-checkbox-field>
        </f-fieldset>
    </live-example>
</template>
