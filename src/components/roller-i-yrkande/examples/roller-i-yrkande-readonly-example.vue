<script setup lang="ts">
import { ref } from "vue";
import { type RollIYrkande, RollerIYrkande } from "@forsakringskassan/rimfrost-arende-vue";

const roller = ref<RollIYrkande[]>([
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e01",
        individ: { idTyp: "PERSONNUMMER", varde: "19850101-1236" },
        yrkanderoll: "BAS_SOKANDE",
        namn: "Anna Andersson",
    },
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e02",
        individ: { idTyp: "PERSONNUMMER", varde: "19850101-1236" },
        yrkanderoll: "BAS_DEN_SOM_SAKFRAGAN_AVSER",
        namn: "Anna Andersson",
    },
    {
        id: "0b9f5c3e-6d1a-4f6e-9a51-2c1f6b7d8e04",
        individ: { idTyp: "ORGANISATIONSNUMMER", varde: "556677-8899" },
        yrkanderoll: "BAS_OMBUD",
        namn: "Djurkliniken AB",
    },
]);
</script>

<template>
    <roller-i-yrkande v-model="roller" readonly />
</template>
