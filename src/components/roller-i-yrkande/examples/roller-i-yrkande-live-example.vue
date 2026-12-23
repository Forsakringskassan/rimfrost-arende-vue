<script setup lang="ts">
import { computed, ref } from "vue";
import { FCheckboxField, FFieldset, FRadioField, FTextField } from "@fkui/vue";
import { LiveExample } from "@forsakringskassan/docs-live-example";
import { type RollIYrkande, RollerIYrkande } from "@forsakringskassan/rimfrost-arende-vue";

const roller: RollIYrkande[] = [
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e01",
        individ: { idTyp: "PERSONNUMMER", varde: "19800113-9297" },
        yrkanderoll: "BAS_SOKANDE",
        namn: "Anna Andersson",
    },
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e02",
        individ: { idTyp: "PERSONNUMMER", varde: "19800113-9297" },
        yrkanderoll: "BAS_DEN_SOM_SAKFRAGAN_AVSER",
        namn: "Anna Andersson",
    },
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e04",
        individ: { idTyp: "ORGANISATIONSNUMMER", varde: "556677-8899" },
        yrkanderoll: "BAS_OMBUD",
        namn: "Djurkliniken AB",
    },
];

const standardRubrik = "Personer och organisationer i yrkandet";
const rubrik = ref(standardRubrik);
const selectedRows = ref<RollIYrkande[]>([]);
const selectable = ref("");
const readonly = ref(false);

const livedata = { roller, rubrik, selectedRows, selectable, readonly };

const components = { RollerIYrkande };

const rubrikTemplate = computed(() => {
    return rubrik.value !== standardRubrik ? `rubrik="${rubrik.value}"` : ``;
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

const template = computed(() => {
    return /* HTML */ `<roller-i-yrkande
        v-model="roller"
        ${selectableTemplate.value}
        ${readonlyTemplate.value}
        ${rubrikTemplate.value}
    />`;
});
</script>

<template>
    <live-example :components :template :livedata>
        <f-text-field v-model="rubrik" v-validation.maxLength="100">
            <template #default> Ändra rubrik </template>
        </f-text-field>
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
