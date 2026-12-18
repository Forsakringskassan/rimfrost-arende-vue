<script setup lang="ts">
import { useTemplateRef } from "vue";
import {
    type FCrudDatasetCommitCreate,
    type FCrudDatasetCommitDelete,
    type FCrudDatasetCommitUpdate,
    FCrudDataset,
    FSortFilterDataset,
    FTable,
    defineTableColumns,
    useModal,
} from "@fkui/vue";
import AndraStallningstagenKostnadFormModal from "./AndraStallningstagenKostnadFormModal.vue";
import NyStallningstagenKostnadFormModal from "./NyStallningstagenKostnadFormModal.vue";
import { PERIODISERING_ETIKETT } from "./model/periodisering.ts";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad.ts";
import { KOSTNADSTYP_ETIKETT } from "./model/stallningstagna-kostnadstyper.ts";

/**
 * Tvåvägs-bindning för raderna i tabellen
 */
const kostnader = defineModel<StallningstagenKostnad[]>({ required: true });

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<StallningstagenKostnad[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar flera ställningstagna kostnader i en tabell.
 *
 * Används när handläggaren behöver ändra, ta bort eller lägga till ställningstagna kostnader.
 */
const {
    rubrik = "Ställningstagna kostnader",
    selectable = undefined,
    sortable,
} = defineProps<{
    /** Ange egen rubrik på modulen. Default är "Ställningstagna kostnader" */
    rubrik?: string;
    /** Aktiverar FSortFilterDataset (sökruta + sortering). */
    sortable?: boolean;
    /**
     * Gör raderna valbara.
     * - `"single"` — endast en rad
     * - `"multi"` — flera rader
     * - undefined — avstängt
     */
    selectable?: "single" | "multi" | undefined;
}>();

const columns = defineTableColumns([
    {
        key: "bedomdIKostnadTyp",
        header: "Kostnadstyp",
        type: "text",
        value: (row: StallningstagenKostnad) => KOSTNADSTYP_ETIKETT[row.bedomdIKostnadTyp],
    },
    {
        key: "bedomdKostnadBelopp",
        header: "Belopp",
        type: "text:currency",
    },
    {
        key: "bedomdKostnadFrom",
        header: "Från och med",
        type: "text:date",
    },
    {
        key: "bedomdkostnadTom",
        header: "Till och med",
        type: "text:date",
    },
    {
        key: "periodisering",
        header: "Periodisering",
        type: "text",
        value: (row: StallningstagenKostnad) => PERIODISERING_ETIKETT[row.periodisering],
    },
    {
        key: "bedomdKostnadDatum",
        header: "Datum",
        type: "text:date",
    },
    {
        type: "button",
        header: "Ändra",
        icon: "pen",
        size: "shrink",
        screenreaderText() {
            return "Ändra rad";
        },
        onClick(row: StallningstagenKostnad) {
            crud.value?.updateItem(row);
        },
    },
    {
        type: "button",
        header: "Ta bort",
        icon: "trashcan",
        size: "shrink",
        screenreaderText() {
            return "Ta bort rad";
        },
        onClick(row: StallningstagenKostnad) {
            crud.value?.deleteItem(row);
        },
    },
]);

const crud = useTemplateRef("crud");
const { formModal, confirmModal } = useModal();

// attgora: Låt konsumenten välja vilka attribut som ska vara sorterbara
const sortableAttributes = {
    bedomdKostnadBelopp: "Belopp",
    bedomdKostnadFrom: "Från och med",
    bedomdkostnadTom: "Till och med",
    bedomdKostnadDatum: "Datum",
};

async function onCreate(commit: FCrudDatasetCommitCreate<StallningstagenKostnad>): Promise<void> {
    try {
        const dagensDatum: string = new Date().toISOString().slice(0, 10);
        const nyKostnad = await formModal<StallningstagenKostnad>(NyStallningstagenKostnadFormModal, {
            props: {
                heading: "Lägg till kostnad",
                confirmText: "Lägg till",
                datum: dagensDatum,
            },
        });
        commit(nyKostnad, `${nyKostnad.bedomdIKostnadTyp} med belopp ${nyKostnad.bedomdKostnadBelopp} har lagts till`);
    } catch {
        /* user cancelled */
    }
}

async function onUpdate(
    kostnad: StallningstagenKostnad,
    commit: FCrudDatasetCommitUpdate<StallningstagenKostnad>,
): Promise<void> {
    try {
        const modified = await formModal<StallningstagenKostnad>(AndraStallningstagenKostnadFormModal, {
            props: { heading: "Ändra kostnad", confirmText: "Spara", value: kostnad },
        });
        commit(modified, `${modified.bedomdIKostnadTyp} med belopp ${modified.bedomdKostnadBelopp} har ändrats`);
    } catch {
        /* user cancelled */
    }
}

async function onDelete(kostnad: StallningstagenKostnad, commit: FCrudDatasetCommitDelete): Promise<void> {
    const confirmed = await confirmModal({
        heading: "Ta bort kostnad",
        content: `Vill du verkligen radera ${kostnad.bedomdIKostnadTyp} med belopp ${kostnad.bedomdKostnadBelopp}kr?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, avbryt",
    });
    if (!confirmed) {
        return;
    }

    commit(`${kostnad.bedomdIKostnadTyp} med belopp ${kostnad.bedomdKostnadBelopp} har tagits bort`);
}
</script>

<template>
    <h2 id="rubrik">{{ rubrik }}</h2>
    <f-crud-dataset ref="crud" v-model="kostnader" :on-create :on-update :on-delete>
        <f-sort-filter-dataset v-if="sortable" :data="kostnader" :sortable-attributes show-sort show-filter>
            <template #default="{ sortFilterResult }">
                <f-table
                    ref="sortable-table"
                    v-model:selected-rows="selectedRows"
                    :rows="sortFilterResult"
                    :columns
                    :selectable
                ></f-table>
            </template>
        </f-sort-filter-dataset>
        <f-table v-else v-model:selected-rows="selectedRows" :rows="kostnader" :columns :selectable></f-table>
        <template #add-button> Lägg till ny <span class="sr-only">kostnad</span> </template>
    </f-crud-dataset>
</template>
