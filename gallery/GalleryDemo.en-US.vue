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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: calc(200 * var(--uilo-unit));
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-lg);
  background-color: var(--uilo-color-bg-subtle);
}

.gallery-demo :deep(.u-popconfirm__trigger) {
  display: none;
}

.gallery-demo :deep(.u-popconfirm.is-inline) {
  width: calc(186 * var(--uilo-unit));
  min-width: 0;
  margin-bottom: 0;
  padding: var(--uilo-space-2);
  border-radius: var(--uilo-radius-md);
  box-shadow: var(--uilo-shadow-md);
}

.gallery-demo :deep(.u-popconfirm__title) {
  font-size: var(--uilo-font-size-12);
  white-space: nowrap;
}

.gallery-demo :deep(.u-popconfirm__description) {
  font-size: var(--uilo-font-size-12);
}

.gallery-demo :deep(.u-popconfirm__actions) {
  margin-top: var(--uilo-space-2);
}

.gallery-demo :deep(.u-popconfirm__actions .u-button) {
  height: var(--uilo-size-24);
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}
</style>
