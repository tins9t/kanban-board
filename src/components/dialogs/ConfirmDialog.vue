<template>
  <v-dialog :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" class="confirm-dialog">
    <v-card class="confirm-card">
      <v-card-title class="confirm-header">
        {{ title }}
        <v-btn icon @click="$emit('cancel')">
          <FontAwesomeIcon :icon="Icons.Close" />
        </v-btn>
      </v-card-title>

      <v-divider></v-divider>

      <v-card-text>
        <p>{{ text }}</p>
      </v-card-text>

      <v-card-actions class="confirm-actions">
        <v-btn color="cancel" @click="$emit('cancel')">Annuller</v-btn>
        <v-btn color="confirm" @click="$emit('confirm')">Bekræft</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { Icons } from '@/components/icons/icons'

defineProps<{
  modelValue: boolean
  title: string
  text: string
}>()

defineEmits(['update:modelValue', 'confirm', 'cancel'])
</script>

<style lang="scss">

.confirm-dialog .v-overlay__content {
  display: flex;
  justify-content: center;
  align-items: center;
}

.confirm-card {
  width: 100%;
  max-width: 500px;
  border-radius: 12px;
}

.confirm-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  padding: 16px;
}

.confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-bottom: 16px;
}
</style>