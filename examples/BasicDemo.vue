<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const result = ref('');

const confirm = (): void => {
  result.value = '已删除';
};

const cancel = (): void => {
  result.value = '已取消';
};
</script>

<template>
  <div class="example-row">
    <UPopconfirm
      title="确认删除这个文件？"
      description="删除后无法恢复。"
      confirm-text="删除"
      @confirm="confirm"
      @cancel="cancel"
    >
      <UButton variant="danger" size="sm">删除文件</UButton>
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
