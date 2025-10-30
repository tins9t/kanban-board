<template>
  <v-dialog
      :model-value="modelValue"
      @update:model-value="$emit('update:modelValue', $event)"
      class="card-dialog">
  <v-card class="card-dialog-card">
      <v-card-title class="dialog-header">
        {{ dialogTitle }}
        <v-btn icon @click="$emit('cancel')">
          <FontAwesomeIcon :icon="Icons.Close" />
        </v-btn>
      </v-card-title>

      <v-divider />

      <v-card-text class="fields">
        <v-text-field
            :model-value="title"
            label="Kort titel"
            variant="outlined"
            dense
            hide-details
            @update:model-value="$emit('update:title', $event)"
        />
        <v-textarea
            :model-value="description"
            label="Beskrivelse"
            variant="outlined"
            dense
            rows="3"
            hide-details
            @update:model-value="$emit('update:description', $event)"
        />
      </v-card-text>

      <v-card-actions class="buttons">
        <v-spacer />
        <v-btn color="cancel" @click="$emit('cancel')">Annuller</v-btn>
        <v-btn color="confirm" @click="$emit('save', { title, description })">Gem</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { Icons } from '@/components/icons/icons'

defineProps<{
  modelValue: boolean
  dialogTitle: string
  title: string
  description: string
}>()

defineEmits(['update:modelValue', 'update:title', 'update:description', 'save', 'cancel'])
</script>

<style lang="scss">

.card-dialog .v-overlay__content {
  display: flex;
  justify-content: center;
  align-items: center;
}

.card-dialog-card {
  width: 100%;
  max-width: 500px;
  border-radius: 12px;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  padding: 16px;
}

.fields {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.buttons {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px;
}
</style>