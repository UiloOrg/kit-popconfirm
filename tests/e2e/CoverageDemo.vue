<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UPopconfirm } from '@uilo/kit-popconfirm';

const plainConfirmed = ref(0);
const plainCanceled = ref(0);
const standardConfirmed = ref(0);
const standardCanceled = ref(0);
</script>

<template>
  <section id="coverage-popconfirm">
    <section id="coverage-popconfirm-plain">
      <UPopconfirm
        title="确认继续？"
        description="纯文本触发元素关闭后恢复焦点。"
        @confirm="plainConfirmed += 1"
        @cancel="plainCanceled += 1"
      >
        <span class="coverage-popconfirm-plain-trigger">纯文本触发</span>
      </UPopconfirm>
      <p id="coverage-popconfirm-plain-log">确认={{ plainConfirmed }}｜取消={{ plainCanceled }}</p>
    </section>
    <section id="coverage-popconfirm-standard">
      <UPopconfirm
        title="确认执行？"
        description="覆盖取消与键盘关闭。"
        @confirm="standardConfirmed += 1"
        @cancel="standardCanceled += 1"
      >
        <UButton size="sm" variant="secondary">标准触发</UButton>
      </UPopconfirm>
      <p id="coverage-popconfirm-standard-log">
        确认={{ standardConfirmed }}｜取消={{ standardCanceled }}
      </p>
    </section>
  </section>
</template>
