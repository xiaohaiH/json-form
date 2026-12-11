import { describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { mountWrapper } from './fixtures';

describe('useWrapper 基础行为', () => {
    it('使用 model 初始化并同步 query', () => {
        const model = { field: 'value' };
        const wrapper = mountWrapper({ model });

        expect(wrapper.vm.query).toEqual(model);
        expect(wrapper.vm.getQuery()).toEqual(model);
        wrapper.unmount();
    });

    it('search 调用 onSearch 并返回当前 query', async () => {
        const onSearch = vi.fn();
        const wrapper = mountWrapper({ model: { field: 'value' }, onSearch });

        await wrapper.vm.search();
        await nextTick();

        expect(onSearch).toHaveBeenCalledWith({ field: 'value' });
        wrapper.unmount();
    });

    it('reset 清空当前字段并保留可观察的 query 引用', async () => {
        const model = { field: 'value' };
        const wrapper = mountWrapper({ model });

        await nextTick();
        wrapper.vm.reset();
        await nextTick();

        expect(wrapper.vm.query).toEqual({ field: 'initial' });
        wrapper.unmount();
    });
});
