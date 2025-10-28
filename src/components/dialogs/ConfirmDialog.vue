<template>
  <div v-if="modelValue" class="confirm-dialog">
    <div class="dialog-header">
      <span>{{ title }}</span>
      <button class="close-btn" @click="$emit('cancel')">
        <FontAwesomeIcon :icon="Icons.Close" />
      </button>
    </div>

    <hr />

    <p>{{ text }}</p>

    <div class="buttons">
      <button class="dialog-button cancel" @click="$emit('cancel')">Annuller</button>
      <button class="dialog-button confirm" @click="$emit('confirm')">Bekræft</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {Icons} from "@/components/icons/icons";
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";

defineProps<{
  modelValue: boolean
  title: string
  text: string
}>()

defineEmits(['confirm', 'cancel'])
</script>

<style lang="scss">
@import '@/assets/styles/buttons';

.confirm-dialog {
  position: fixed;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 9999;
  border: 1px solid var(--color-black);
  border-radius: 10px;
  padding: 16px;
  background: var(--color-white);
  min-width: 350px;
  color: var(--color-black);
  font-family: sans-serif;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  margin-bottom: 8px;
}

.close-btn {
  background: transparent;
  border: none;
  font-size: 1.2em;
  cursor: pointer;
}

hr {
  margin: 8px 0;
}

.buttons {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>
