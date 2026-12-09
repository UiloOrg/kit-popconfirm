<script lang="ts">
/** 确认操作的危险级别。
 * @en Confirmation danger level. */
export type PopconfirmVariant = 'default' | 'danger';

/** 图标类型。
 * @en Icon type. */
export type PopconfirmIcon = 'warning' | 'danger' | 'info' | 'none';

/** 触发方式。
 * @en Trigger mode. */
export type PopconfirmTrigger = 'click' | 'manual';

/** 气泡确认属性。
 * @en Popconfirm props. */
export interface Props {
  /** 是否显示；传入时受控。
   * @en Whether the panel is open; controlled when provided. */
  open?: boolean;
  /**
   * 非受控时的初始显示状态。
   * @default false
   * @en Initial open state when uncontrolled.
   */
  defaultOpen?: boolean;
  /** 标题。
   * @en Title. */
  title?: string;
  /** 说明文本。
   * @en Description. */
  description?: string;
  /** 确认按钮文案；默认取当前语言的“确认”。
   * @en Confirm button label; defaults to the locale "confirm" label. */
  confirmText?: string;
  /** 取消按钮文案；默认取当前语言的“取消”。
   * @en Cancel button label; defaults to the locale "cancel" label. */
  cancelText?: string;
  /**
   * 危险级别；`danger` 使用危险按钮并把初始焦点放在取消。
   * @default 'default'
   * @en Danger level; `danger` uses a destructive button and focuses cancel first.
   */
  variant?: PopconfirmVariant;
  /**
   * 图标类型。
   * @default 'warning'
   * @en Icon type.
   */
  icon?: PopconfirmIcon;
  /**
   * 出现位置。
   * @default 'top'
   * @en Placement.
   */
  placement?: Placement;
  /**
   * 触发方式；`manual` 只由 `open` 控制。
   * @default 'click'
   * @en Trigger mode; `manual` is controlled only by `open`.
   */
  trigger?: PopconfirmTrigger;
  /**
   * 是否禁用触发与操作。
   * @default false
   * @en Disable triggering and actions.
   */
  disabled?: boolean;
  /**
   * 确认按钮加载态。
   * @default false
   * @en Loading state for the confirm button.
   */
  loading?: boolean;
  /** 挂载位置；默认使用全局 overlay 容器。
   * @en Mount target; defaults to the global overlay container. */
  appendTo?: OverlayTarget;
  /**
   * 内联渲染在文档流中，用于文档或嵌入式预览。
   * @default false
   * @en Render inline in the document flow for docs or embedded previews.
   */
  inline?: boolean;
  /** 面板的无障碍名称；标题存在时由标题关联。
   * @en Accessible name for the panel; linked to the title when present. */
  label?: string;
}

/** 气泡确认事件。
 * @en Popconfirm events. */
export interface Emits {
  /** 显示状态变化。
   * @en Emitted when the open state changes. */
  'update:open': [open: boolean];
  /** 点击确认。
   * @en Emitted when confirm is clicked. */
  confirm: [];
  /** 点击取消。
   * @en Emitted when cancel is clicked. */
  cancel: [];
}

/** 气泡确认插槽。
 * @en Popconfirm slots. */
export interface Slots {
  /** 触发元素。
   * @en Trigger element. */
  default: () => unknown;
  /** 自定义标题。
   * @en Custom title. */
  title: () => unknown;
  /** 自定义说明。
   * @en Custom description. */
  description: () => unknown;
  /** 自定义图标。
   * @en Custom icon. */
  icon: () => unknown;
  /** 自定义操作区，替代默认确认与取消按钮。
   * @en Custom action area replacing the default buttons. */
  actions: () => unknown;
}
</script>

<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { useAnchorStyle, useDismiss, useOverlayContainer } from '@uilo/kit-overlay';
import { useId } from '@uilo/kit-use-id';
import { computed, nextTick, ref, watch } from 'vue';

import type { OverlayTarget, Placement } from '@uilo/kit-overlay';

const rawProps = withDefaults(defineProps<Props>(), {
  appendTo: undefined,
  open: undefined,
  defaultOpen: false,
  title: '',
  description: '',
  confirmText: '',
  cancelText: '',
  variant: 'default',
  icon: 'warning',
  placement: 'top',
  trigger: 'click',
  disabled: false,
  loading: false,
  inline: false,
  label: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UPopconfirm', rawProps);
const { locale } = useUiloLocale();
defineSlots<Slots>();

const innerOpen = ref(props.defaultOpen);
const controlled = computed(() => props.open !== undefined);
const isOpen = computed(() => (controlled.value ? props.open === true : innerOpen.value));

const setOpen = (next: boolean): void => {
  if (!controlled.value) innerOpen.value = next;
  emit('update:open', next);
};

const baseId = useId('u-popconfirm');
const titleId = `${baseId}-title`;
const descriptionId = `${baseId}-description`;

const triggerEl = ref<HTMLElement | null>(null);
const panelEl = ref<HTMLElement | null>(null);
const version = ref(0);
watch(isOpen, (value) => {
  if (value) version.value += 1;
});

const to = useOverlayContainer('popconfirm', () => props.appendTo);
const resolvedPlacement = computed(() => props.placement);
const panelSize = ref({ width: 0, height: 0 });
watch(
  panelEl,
  (element) => {
    if (!element) {
      panelSize.value = { width: 0, height: 0 };
      return;
    }
    const next = { width: element.offsetWidth, height: element.offsetHeight };
    if (next.width !== panelSize.value.width || next.height !== panelSize.value.height) {
      panelSize.value = next;
    }
  },
  { flush: 'post' },
);
const style = useAnchorStyle(triggerEl, resolvedPlacement, { version, panelSize });

const active = computed(() => isOpen.value && !props.inline);
useDismiss({ active, onDismiss: () => setOpen(false), ignore: [triggerEl, panelEl] });

const onTriggerClick = (): void => {
  if (props.disabled || props.trigger === 'manual') return;
  setOpen(!isOpen.value);
};

const focusPanel = async (): Promise<void> => {
  await nextTick();
  const selector =
    props.variant === 'danger' ? '[data-popconfirm-cancel]' : '[data-popconfirm-confirm]';
  panelEl.value?.querySelector<HTMLElement>(selector)?.focus();
};

const restoreFocus = (): void => {
  const element = triggerEl.value;
  if (!element) return;
  const focusable = element.querySelector<HTMLElement>(
    'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  );
  (focusable ?? element).focus();
};

watch(isOpen, (value) => {
  if (value) void focusPanel();
});

const confirm = (): void => {
  if (props.disabled || props.loading) return;
  emit('confirm');
  setOpen(false);
  restoreFocus();
};

const cancel = (): void => {
  if (props.disabled) return;
  emit('cancel');
  setOpen(false);
  restoreFocus();
};

const onPanelKeydown = (event: KeyboardEvent): void => {
  if (event.key !== 'Escape') return;
  event.stopPropagation();
  setOpen(false);
  restoreFocus();
};
</script>

<template>
  <span
    ref="triggerEl"
    class="u-popconfirm__trigger"
    :class="{ 'is-inline': inline }"
    @click="onTriggerClick"
  >
    <slot />
  </span>
  <Teleport :to="to" :disabled="inline === true">
    <div
      v-if="isOpen || inline"
      ref="panelEl"
      class="u-popconfirm"
      :class="{ 'is-inline': inline, 'is-danger': variant === 'danger' }"
      :style="inline ? undefined : style"
      role="alertdialog"
      :aria-labelledby="title || $slots.title ? titleId : undefined"
      :aria-describedby="description || $slots.description ? descriptionId : undefined"
      :aria-label="!title && !$slots.title ? label || undefined : undefined"
      @keydown="onPanelKeydown"
    >
      <div class="u-popconfirm__body">
        <span v-if="icon !== 'none' || $slots.icon" class="u-popconfirm__icon">
          <slot name="icon">
            <svg
              class="u-popconfirm__icon-svg"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <template v-if="icon === 'info'">
                <circle cx="10" cy="10" r="7.5" />
                <path d="M10 9v4M10 6.5h.01" stroke-linecap="round" />
              </template>
              <template v-else>
                <path d="M10 2.5 18 17H2Z" stroke-linejoin="round" />
                <path d="M10 7.5v4M10 14h.01" stroke-linecap="round" />
              </template>
            </svg>
          </slot>
        </span>
        <div class="u-popconfirm__content">
          <p v-if="title || $slots.title" :id="titleId" class="u-popconfirm__title">
            <slot name="title">{{ title }}</slot>
          </p>
          <p
            v-if="description || $slots.description"
            :id="descriptionId"
            class="u-popconfirm__description"
          >
            <slot name="description">{{ description }}</slot>
          </p>
        </div>
      </div>

      <div class="u-popconfirm__actions">
        <slot name="actions">
          <UButton
            size="sm"
            variant="secondary"
            data-popconfirm-cancel
            :disabled="disabled"
            @click="cancel"
          >
            {{ cancelText || locale.common.cancel }}
          </UButton>
          <UButton
            size="sm"
            :variant="variant === 'danger' ? 'danger' : 'primary'"
            data-popconfirm-confirm
            :disabled="disabled"
            :loading="loading"
            @click="confirm"
          >
            {{ confirmText || locale.common.confirm }}
          </UButton>
        </slot>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.u-popconfirm__trigger {
  display: inline-flex;
}

.u-popconfirm__trigger.is-inline {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-bottom: var(--uilo-space-2);
}

.u-popconfirm {
  position: fixed;
  z-index: var(--uilo-z-floating);
  box-sizing: border-box;
  width: max-content;
  min-width: var(--uilo-size-240);
  max-width: min(var(--uilo-size-320), calc(100vw - var(--uilo-space-4)));
  padding: var(--uilo-space-3);
  color: var(--uilo-color-text-primary);
  font-family: var(--uilo-font-sans);
  background: var(--uilo-color-bg-raised);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-md);
}

.u-popconfirm.is-inline {
  position: static;
  width: 100%;
  max-width: none;
  margin-bottom: var(--uilo-space-2);
}

.u-popconfirm__body {
  display: flex;
  align-items: flex-start;
  gap: var(--uilo-space-2);
}

.u-popconfirm__icon {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
  color: var(--uilo-color-state-warning);
}

.u-popconfirm.is-danger .u-popconfirm__icon {
  color: var(--uilo-color-state-danger);
}

.u-popconfirm__icon-svg {
  width: var(--uilo-size-18);
  height: var(--uilo-size-18);
}

.u-popconfirm__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--uilo-space-1);
  min-width: 0;
}

.u-popconfirm__title {
  margin: 0;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  line-height: var(--uilo-line-height-snug);
}

.u-popconfirm__description {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.u-popconfirm__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--uilo-space-2);
  margin-top: var(--uilo-space-3);
}
</style>
