import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h, nextTick } from 'vue';

import UPopconfirm from '../src/UPopconfirm.vue';

const mountPopconfirm = (
  props: Record<string, unknown> = {},
  slots: Record<string, unknown> = {},
) =>
  mount(UPopconfirm, {
    props,
    slots: {
      default: () => h('button', { type: 'button' }, '触发'),
      ...slots,
    },
    global: { stubs: { teleport: true } },
    attachTo: document.body,
  });

const openPanel = async (wrapper: ReturnType<typeof mountPopconfirm>) => {
  await wrapper.find('.u-popconfirm__trigger').trigger('click');
  await nextTick();
  return wrapper.find('.u-popconfirm');
};

describe('UPopconfirm', () => {
  it('点击触发元素打开面板并建立 ARIA 关联', async () => {
    const wrapper = mountPopconfirm({ title: '确认删除？', description: '删除后无法恢复。' });
    expect(wrapper.find('.u-popconfirm').exists()).toBe(false);

    const panel = await openPanel(wrapper);
    expect(panel.exists()).toBe(true);
    expect(panel.attributes('role')).toBe('alertdialog');
    expect(panel.attributes('aria-labelledby')).toBe(
      panel.find('.u-popconfirm__title').attributes('id'),
    );
    expect(panel.attributes('aria-describedby')).toBe(
      panel.find('.u-popconfirm__description').attributes('id'),
    );
  });

  it('确认后派发事件并关闭', async () => {
    const wrapper = mountPopconfirm({ title: '确认删除？' });
    await openPanel(wrapper);
    await wrapper.find('[data-popconfirm-confirm]').trigger('click');
    expect(wrapper.emitted('confirm')).toHaveLength(1);
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
    expect(wrapper.find('.u-popconfirm').exists()).toBe(false);
  });

  it('取消后派发事件并关闭', async () => {
    const wrapper = mountPopconfirm({ title: '确认删除？' });
    await openPanel(wrapper);
    await wrapper.find('[data-popconfirm-cancel]').trigger('click');
    expect(wrapper.emitted('cancel')).toHaveLength(1);
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
  });

  it('受控时不在内部关闭', async () => {
    const wrapper = mountPopconfirm({ open: true, title: '确认删除？' });
    await nextTick();
    await wrapper.find('[data-popconfirm-confirm]').trigger('click');
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false]);
    expect(wrapper.find('.u-popconfirm').exists()).toBe(true);
  });

  it('禁用时点击触发元素不打开', async () => {
    const wrapper = mountPopconfirm({ disabled: true, title: '确认删除？' });
    await wrapper.find('.u-popconfirm__trigger').trigger('click');
    expect(wrapper.find('.u-popconfirm').exists()).toBe(false);
  });

  it('manual 模式只由 open 控制', async () => {
    const wrapper = mountPopconfirm({ trigger: 'manual', title: '确认删除？' });
    await wrapper.find('.u-popconfirm__trigger').trigger('click');
    expect(wrapper.find('.u-popconfirm').exists()).toBe(false);
  });

  it('面板内 Esc 关闭并恢复焦点', async () => {
    const wrapper = mountPopconfirm({ title: '确认删除？' });
    await openPanel(wrapper);
    await wrapper.find('.u-popconfirm').trigger('keydown', { key: 'Escape' });
    expect(wrapper.find('.u-popconfirm').exists()).toBe(false);
    await nextTick();
    expect(document.activeElement).toBe(wrapper.find('.u-popconfirm__trigger button').element);
  });

  it('危险操作初始聚焦取消按钮', async () => {
    const wrapper = mountPopconfirm({ title: '清空？', variant: 'danger' });
    await openPanel(wrapper);
    await nextTick();
    expect(document.activeElement).toBe(wrapper.find('[data-popconfirm-cancel]').element);
  });

  it('icon 为 none 时不渲染图标', async () => {
    const wrapper = mountPopconfirm({ title: '确认？', icon: 'none' });
    await openPanel(wrapper);
    expect(wrapper.find('.u-popconfirm__icon').exists()).toBe(false);
  });

  it('容器自动回收后再次打开会重建挂载点', async () => {
    const title = `reopen-${Date.now()}`;
    const panels = (): Element[] =>
      Array.from(document.querySelectorAll('.u-popconfirm__title')).filter(
        (element) => element.textContent === title,
      );
    const wrapper = mount(UPopconfirm, {
      props: { title },
      slots: { default: () => h('button', { type: 'button' }, '触发') },
      attachTo: document.body,
    });
    const trigger = wrapper.find('.u-popconfirm__trigger');

    await trigger.trigger('click');
    await nextTick();
    expect(panels()).toHaveLength(1);
    const firstContainer = panels()[0]?.closest('.uilo-overlay-container');

    const openPanelEl = panels()[0]?.closest('.u-popconfirm') as HTMLElement;
    (openPanelEl.querySelector('[data-popconfirm-confirm]') as HTMLElement).click();
    await nextTick();
    expect(wrapper.emitted('confirm')).toHaveLength(1);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(panels()).toHaveLength(0);
    expect(firstContainer?.isConnected).toBe(false);

    await trigger.trigger('click');
    await nextTick();
    expect(panels()).toHaveLength(1);
    expect(panels()[0]?.closest('.uilo-overlay-container')).not.toBe(firstContainer);

    wrapper.unmount();
  });

  it('自定义标题、说明与操作插槽', async () => {
    const wrapper = mountPopconfirm(
      { defaultOpen: true },
      {
        title: () => h('span', { 'data-test': 'title' }, '自定义标题'),
        description: () => h('span', { 'data-test': 'description' }, '自定义说明'),
        actions: () => h('button', { 'data-test': 'action' }, '继续'),
      },
    );
    await nextTick();
    expect(wrapper.find('[data-test="title"]').text()).toBe('自定义标题');
    expect(wrapper.find('[data-test="description"]').text()).toBe('自定义说明');
    expect(wrapper.find('[data-test="action"]').text()).toBe('继续');
  });
});
