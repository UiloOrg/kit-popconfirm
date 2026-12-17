import { createApp } from 'vue';

import Demo from '../../examples/FeaturesDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

createApp(Demo).mount('#app');

if (new URLSearchParams(window.location.search).has('coverage')) {
  const container = document.createElement('div');
  container.id = 'coverage';
  document.body.appendChild(container);
  createApp(CoverageDemo).mount(container);
}
