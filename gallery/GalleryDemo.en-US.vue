<script setup lang="ts">
import { UPopconfirm } from '@uilo/kit-popconfirm';
</script>

<template>
  <div class="gallery-demo">
    <UPopconfirm
      inline
      open
      variant="danger"
      title="Delete this item?"
      confirm-text="Delete"
      cancel-text="Cancel"
    >
      <span />
    </UPopconfirm>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo :deep(.u-popconfirm) {
  min-width: 0;
  padding: var(--uilo-space-2);
}

.gallery-demo :deep(.u-popconfirm__actions) {
  margin-top: var(--uilo-space-2);
}
</style>
