<script setup lang="ts">
import { computed, ref } from "vue";
import { FFieldset, FRadioField, FTextField } from "@fkui/vue";
import { LiveExample } from "@forsakringskassan/docs-live-example";
import VisaStallningstagnaKostnader from "../VisaStallningstagnaKostnader.vue";
import { stallningstagnaKostnader } from "../kostnad-data.ts";

const selectable = ref<"single" | "multi" | undefined>();

const mockStallningstagnaKostnader = stallningstagnaKostnader;

const selectedRows = ref([]);

const rubrik = ref("Ställningstagna kostnader");

const livedata = {
    mockStallningstagnaKostnader,
    selectedRows,
    rubrik,
};

const components = { VisaStallningstagnaKostnader };

const template = computed(() => {
    const selectableTemplate = selectable.value
        ? `selectable="${selectable.value}"
    v-model:selected-rows="selectedRows"`
        : ``;

    const rubrikTemplate =
        rubrik.value !== "Ställningstagna kostnader" ? `rubrik="${rubrik.value}"` : ``;

    return /* HTML */ `<visa-stallningstagna-kostnader
        :kostnader="mockStallningstagnaKostnader"
        ${selectableTemplate}
        ${rubrikTemplate}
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
            <f-radio-field v-model="selectable" :value="'single'"> Enkelval </f-radio-field>
            <f-radio-field v-model="selectable" :value="'multi'"> Flerval </f-radio-field>
            <f-radio-field v-model="selectable" :value="undefined"> Inga val </f-radio-field>
        </f-fieldset>
    </live-example>
</template>
