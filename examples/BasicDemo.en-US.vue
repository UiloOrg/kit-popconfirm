<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const result = ref('');

const confirm = (): void => {
  result.value = 'Deleted';
};

const cancel = (): void => {
  result.value = 'Cancelled';
};
</script>

<template>
  <div class="example-row">
    <UPopconfirm
      title="Delete this file?"
      description="This action cannot be undone."
      confirm-text="Delete"
      @confirm="confirm"
      @cancel="cancel"
    >
      <UButton variant="danger" size="sm">Delete file</UButton>
    </UPopconfirm>
    <span v-if="result" class="hint">{{ result }}</span>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.hint {
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
