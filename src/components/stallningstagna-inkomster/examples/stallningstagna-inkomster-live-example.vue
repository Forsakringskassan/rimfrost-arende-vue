<script setup lang="ts">
import { computed, ref } from "vue";
import { FCheckboxField, FFieldset, FRadioField, FTextField } from "@fkui/vue";
import { LiveExample } from "@forsakringskassan/docs-live-example";
import {
    type StallningstagenInkomst,
    StallningstagnaInkomster,
} from "@forsakringskassan/rimfrost-arende-vue";

const mockStallningstagnaInkomster: StallningstagenInkomst[] = [
    {
        bedomdInkomstTyp: "pgi",
        bedomdInkomstBelopp: 420_000,
        bedomdInkomstFrom: "2026-01-01",
        bedomdInkomstTom: "2026-12-31",
        periodisering: "ar",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "bgi",
        bedomdInkomstBelopp: 35_000,
        bedomdInkomstFrom: "2026-06-01",
        bedomdInkomstTom: "2026-12-31",
        periodisering: "manad",
        bedomdInkomstDatum: "2026-11-24",
    },
    {
        bedomdInkomstTyp: "hushallsinkomst",
        bedomdInkomstBelopp: 52_000,
        bedomdInkomstFrom: "2026-01-01",
        bedomdInkomstTom: "2026-06-30",
        periodisering: "manad",
        bedomdInkomstDatum: "2026-11-24",
    },
];

const rubrik = ref("Ställningstagna inkomster");
const selectedRows = ref<StallningstagenInkomst[]>([]);
const selectable = ref("");
const readonly = ref(false);
const inline = ref(false);
const sortable = ref(false);

const livedata = {
    mockStallningstagnaInkomster,
    rubrik,
    selectedRows,
    selectable,
    sortable,
    inline,
    readonly,
};

const components = { StallningstagnaInkomster };

const rubrikTemplate = computed(() => {
    return rubrik.value !== "Ställningstagna inkomster" ? `rubrik="${rubrik.value}"` : ``;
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
    return /* HTML */ `<stallningstagna-inkomster
        v-model="mockStallningstagnaInkomster"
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
            <template #label> Sorterbar och filtrerbar </template>
            <f-checkbox-field v-model="sortable" :value="true"> Ja </f-checkbox-field>
        </f-fieldset>
        <f-fieldset name="inline-radio">
            <template #label> Redigeringsmetod </template>
            <f-radio-field v-model="inline" :value="false"> Via modaler </f-radio-field>
            <f-radio-field v-model="inline" :value="true"> Inline </f-radio-field>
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
