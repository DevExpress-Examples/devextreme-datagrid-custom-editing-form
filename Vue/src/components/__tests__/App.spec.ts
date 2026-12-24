import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import App from '../../App.vue';

describe('App', () => {
  it('renders the DevExtreme widget', () => {
    const wrapper = mount(App, { attachTo: document.body });

    expect(wrapper.find('.dx-widget').exists()).toBe(true);
    wrapper.unmount();
  });
});
