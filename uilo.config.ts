import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UPopconfirm',
      slug: 'popconfirm',
      siteId: 'kit',
      sitePath: 'components/popconfirm',
      category: { 'zh-CN': '浮层', 'en-US': 'Overlay' },
      since: '0.2.0',
      examplesOrder: ['BasicDemo', 'FeaturesDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
