<script setup lang="ts">
import { useId, useTemplateRef } from "vue";
import {
    type FCrudDatasetCommitCreate,
    type FCrudDatasetCommitDelete,
    type FCrudDatasetCommitUpdate,
    FCrudDataset,
    FTable,
    defineTableColumns,
    useModal,
} from "@fkui/vue";
import AndraRollIYrkandeFormModal from "./AndraRollIYrkandeFormModal.vue";
import NyRollIYrkandeFormModal from "./NyRollIYrkandeFormModal.vue";
import { visaVarde } from "./model/individ";
import { type RollIYrkande, IDTYP_ETIKETT } from "./model/roll-i-yrkande";
import { YRKANDEROLL_ETIKETT } from "./model/yrkanderoll-typer";

/**
 * Tvåvägs-bindning för raderna i tabellen
 */
const roller = defineModel<RollIYrkande[]>({ required: true });

/**
 * Tvåvägs-bindning för valda rader (när selectable används).
 */
const selectedRows = defineModel<RollIYrkande[]>("selectedRows", {
    default: () => [],
});

/**
 * Visar och redigerar de personer och organisationer som är kopplade till ett yrkande, via modaler.
 */
const { rubrik = "Personer och organisationer i yrkandet", selectable = undefined } = defineProps<{
    /** Ange egen rubrik på modulen. Default är "Personer och organisationer i yrkandet" */
    rubrik?: string;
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
        header: "Typ",
        type: "text",
        value: (row: RollIYrkande) => IDTYP_ETIKETT[row.individ.idTyp],
    },
    {
        header: "Personnummer/organisationsnummer",
        type: "text",
        value: (row: RollIYrkande) => visaVarde(row.individ),
    },
    {
        header: "Namn",
        type: "text",
        value: (row: RollIYrkande) => row.namn ?? "",
    },
    {
        header: "Roll",
        type: "text",
        value: (row: RollIYrkande) => YRKANDEROLL_ETIKETT[row.yrkanderoll],
    },
    {
        type: "button",
        header: "Ändra",
        icon: "pen",
        size: "shrink",
        screenreaderText(row: RollIYrkande) {
            return `Ändra roll för ${beskrivning(row)}`;
        },
        onClick(row: RollIYrkande) {
            crud.value?.updateItem(row);
        },
    },
    {
        type: "button",
        header: "Ta bort",
        icon: "trashcan",
        size: "shrink",
        screenreaderText(row: RollIYrkande) {
            return `Ta bort ${beskrivning(row)}`;
        },
        onClick(row: RollIYrkande) {
            crud.value?.deleteItem(row);
        },
    },
]);

const crud = useTemplateRef("crud");
const rubrikId = useId();
const { formModal, confirmModal } = useModal();

function beskrivning(koppling: RollIYrkande): string {
    const vem = koppling.namn ?? visaVarde(koppling.individ);
    return `${vem} som ${YRKANDEROLL_ETIKETT[koppling.yrkanderoll].toLowerCase()}`;
}

async function onCreate(commit: FCrudDatasetCommitCreate<RollIYrkande>): Promise<void> {
    try {
        const nyKoppling = await formModal<RollIYrkande>(NyRollIYrkandeFormModal, {
            props: {
                heading: "Lägg till person eller organisation",
                confirmText: "Lägg till",
                kopplingar: roller.value,
            },
        });
        commit(nyKoppling, `${beskrivning(nyKoppling)} har lagts till`);
    } catch {
        /* user cancelled */
    }
}

async function onUpdate(koppling: RollIYrkande, commit: FCrudDatasetCommitUpdate<RollIYrkande>): Promise<void> {
    try {
        const andrad = await formModal<RollIYrkande>(AndraRollIYrkandeFormModal, {
            props: { heading: "Ändra roll", confirmText: "Spara", value: koppling, kopplingar: roller.value },
        });
        commit(andrad, `${beskrivning(andrad)} har ändrats`);
    } catch {
        /* user cancelled */
    }
}

async function onDelete(koppling: RollIYrkande, commit: FCrudDatasetCommitDelete): Promise<void> {
    const confirmed = await confirmModal({
        heading: "Ta bort koppling",
        content: `Vill du verkligen ta bort ${beskrivning(koppling)}?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, avbryt",
    });
    if (!confirmed) {
        return;
    }

    commit(`${beskrivning(koppling)} har tagits bort`);
}
</script>

<template>
    <h2 :id="rubrikId">{{ rubrik }}</h2>
    <f-crud-dataset ref="crud" v-model="roller" :on-create :on-update :on-delete>
        <f-table
            v-model:selected-rows="selectedRows"
            :rows="roller"
            :columns
            :selectable
            :aria-labelledby="rubrikId"
            key-attribute="id"
            data-test="roller-tabell"
        ></f-table>
        <template #add-button> Lägg till person eller organisation </template>
    </f-crud-dataset>
</template>
