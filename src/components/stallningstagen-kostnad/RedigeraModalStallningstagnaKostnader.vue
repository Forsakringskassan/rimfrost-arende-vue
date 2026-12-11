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
import { PERIODISERING_ETIKETT } from "./model/periodisering";
import { type StallningstagenKostnad } from "./model/stallningstagen-kostnad";
import { KOSTNADSTYP_ETIKETT } from "./model/stallningstagna-kostnadstyper";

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
        header: "Fr.o.m",
        type: "text:date",
    },
    {
        key: "bedomdkostnadTom",
        header: "T.o.m",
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
        type: "menu",
        header: "Åtgärd",
        screenreaderText: (row: StallningstagenKostnad) =>
            `Visa åtgärder för ${row.bedomdIKostnadTyp} med from ${row.bedomdKostnadFrom}`,
        actions: [
            {
                label: "Ändra",
                icon: "pen",
                onClick: (row: StallningstagenKostnad) => {
                    crud.value?.updateItem(row);
                },
            },
            {
                label: "Ta bort",
                icon: "trashcan",
                onClick: (row: StallningstagenKostnad) => {
                    crud.value?.deleteItem(row);
                },
            },
        ],
    },
]);

const crud = useTemplateRef("crud");
const { formModal, confirmModal } = useModal();

// TODO: Låt konsumenten välja vilka attribut som ska vara sorterbara
const sortableAttributes = {
    bedomdKostnadBelopp: "Belopp",
    bedomdKostnadFrom: "Fr.o.m",
    bedomdkostnadTom: "T.o.m",
    bedomdKostnadDatum: "Datum",
};

async function onCreate(commit: FCrudDatasetCommitCreate<StallningstagenKostnad>): Promise<void> {
    try {
        const dagensDatum: string = new Date().toISOString();
        const nyKostnad = await formModal<StallningstagenKostnad>(NyStallningstagenKostnadFormModal, {
            props: {
                heading: "Lägg till kostnad",
                confirmText: "Lägg till",
                datum: dagensDatum,
            },
        });
        console.log("Post model to backend", nyKostnad);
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
        console.log("Post model to backend", modified);
        commit(modified, `${modified.bedomdIKostnadTyp} med belopp ${modified.bedomdKostnadBelopp} har ändrats`);
    } catch {
        /* user cancelled */
    }
}

async function onDelete(kostnad: StallningstagenKostnad, commit: FCrudDatasetCommitDelete): Promise<void> {
    const confirmed = await confirmModal({
        heading: "Ta bort kostnad",
        content: `Vill du verkligen radera ${kostnad.bedomdIKostnadTyp} med belopp ${kostnad.bedomdKostnadBelopp}?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, avbryt",
    });
    if (!confirmed) {
        return;
    }

    console.log("Delete model from backend", kostnad);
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
        <f-table v-else :rows="kostnader" :columns></f-table>
    </f-crud-dataset>
</template>
