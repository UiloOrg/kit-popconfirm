<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const manualOpen = ref(false);
const loading = ref(false);
const message = ref('');

const startLoading = (): void => {
  loading.value = true;
  window.setTimeout(() => {
    loading.value = false;
    message.value = 'Deleted';
  }, 1200);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Danger</h3>
      <UPopconfirm
        variant="danger"
        title="Empty the trash?"
        description="128 files will be permanently deleted."
        confirm-text="Empty"
        @confirm="message = 'Trash emptied'"
      >
        <UButton variant="danger" size="sm">Empty trash</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Controlled and manual</h3>
      <UButton size="sm" @click="manualOpen = true">Open panel</UButton>
      <UPopconfirm
        v-model:open="manualOpen"
        trigger="manual"
        title="Submit for review?"
        description="You cannot edit while it is under review."
        @confirm="message = 'Submitted'"
      >
        <UButton size="sm">Submit</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Loading and disabled</h3>
      <UPopconfirm
        title="Sync all data?"
        description="Syncing may take a few minutes."
        :loading="loading"
        @confirm="startLoading"
      >
        <UButton size="sm" variant="secondary">Start sync</UButton>
      </UPopconfirm>
      <UPopconfirm disabled title="Unavailable" description="You do not have permission.">
        <UButton size="sm" disabled>Disabled trigger</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Custom slots</h3>
      <UPopconfirm icon="none">
        <template #title>Custom title</template>
        <template #description>Both the icon and the content can be replaced.</template>
        <template #actions>
          <UButton size="sm" variant="ghost">Later</UButton>
          <UButton size="sm" variant="primary">Continue</UButton>
        </template>
        <UButton size="sm">Custom panel</UButton>
      </UPopconfirm>
    </section>

    <p v-if="message" class="hint">{{ message }}</p>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  flex: 1 1 100%;
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
