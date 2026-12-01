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
    message.value = '删除完成';
  }, 1200);
};
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">危险操作</h3>
      <UPopconfirm
        variant="danger"
        title="清空回收站？"
        description="回收站中的 128 个文件将被永久删除。"
        confirm-text="清空"
        @confirm="message = '已清空'"
      >
        <UButton variant="danger" size="sm">清空回收站</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">受控与手动触发</h3>
      <UButton size="sm" @click="manualOpen = true">打开确认面板</UButton>
      <UPopconfirm
        v-model:open="manualOpen"
        trigger="manual"
        title="提交审核？"
        description="提交后将暂时无法编辑。"
        @confirm="message = '已提交'"
      >
        <UButton size="sm">提交审核</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">加载态与禁用</h3>
      <UPopconfirm
        title="同步所有数据？"
        description="同步可能需要几分钟。"
        :loading="loading"
        @confirm="startLoading"
      >
        <UButton size="sm" variant="secondary">开始同步</UButton>
      </UPopconfirm>
      <UPopconfirm disabled title="不可用" description="当前没有权限执行该操作。">
        <UButton size="sm" disabled>禁用触发</UButton>
      </UPopconfirm>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">自定义插槽</h3>
      <UPopconfirm icon="none">
        <template #title>自定义标题</template>
        <template #description>说明与图标都可以替换。</template>
        <template #actions>
          <UButton size="sm" variant="ghost">稍后</UButton>
          <UButton size="sm" variant="primary">继续</UButton>
        </template>
        <UButton size="sm">自定义面板</UButton>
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
