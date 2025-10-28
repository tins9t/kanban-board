<template>
  <div v-if="modelValue" class="card-dialog">
    <div class="dialog-header">
      <span class="title">{{ dialogTitle }}</span>
      <button class="close-btn" @click="$emit('cancel')">
        <FontAwesomeIcon :icon="Icons.Close" />
      </button>
    </div>

    <hr />

    <div class="fields">
      <label>
        Kort titel
        <input
            type="text"
            :value="title"
            placeholder="Titel"
            @input="$emit('update:title', ($event.target as HTMLInputElement).value)"
        />
      </label>
      <label>
        Beskrivelse
        <textarea
            :value="description"
            placeholder="Beskrivelse"
            @input="$emit('update:description', ($event.target as HTMLTextAreaElement).value)"
        ></textarea>
      </label>
    </div>

    <div class="buttons">
      <button class="dialog-button cancel" @click="$emit('cancel')">Annuller</button>
      <button class="dialog-button confirm" @click="$emit('save', { title, description })">Gem</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import {FontAwesomeIcon} from "@fortawesome/vue-fontawesome";
import {Icons} from "@/components/icons/icons";

defineProps<{
  modelValue: boolean
  dialogTitle: string
  title: string
  description: string
}>()

defineEmits(['update:modelValue', 'update:title', 'update:description', 'save', 'cancel'])
</script>

<style scoped lang="scss">
@import '@/assets/styles/buttons';

.card-dialog {
  position: fixed;
  top: 30%;
  border: 1px solid var(--color-black);
  border-radius: 12px;
  padding: 16px;
  background: var(--color-white);
  min-width: 350px;
  color: var(--color-black);

  .dialog-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: bold;
    margin-bottom: 8px;

    .title {
      font-size: 1.1em;
    }

    .close-btn {
      background: transparent;
      border: none;
      cursor: pointer;
    }
  }

  hr {
    margin: 8px 0;
  }

  .fields {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;

    label {
      display: flex;
      flex-direction: column;

      input,
      textarea {
        margin-top: 4px;
        padding: 6px 8px;
        border-radius: 4px;
        border: 1px solid var(--color-black);
        font-family: inherit;
        font-size: 0.95em;
      }

      textarea {
        resize: vertical;
        min-height: 60px;
      }
    }
  }

  .buttons {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }
}
</style>
