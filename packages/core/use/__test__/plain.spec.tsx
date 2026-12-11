import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mountPlain } from './fixtures';

describe('usePlain 基础行为', () => {
    it('读取并更新字段值', async () => {
        const query = { field: 'before' };
        const wrapper = mountPlain({ query });

        expect(wrapper.vm.checked).toBe('before');
        wrapper.vm.change('after');
        await nextTick();

        expect(query.field).toBe('after');
        wrapper.unmount();
    });

    it('字段为空时使用默认值', async () => {
        const query: Record<string, any> = {};
        const wrapper = mountPlain({ query, defaultValue: 'default' });
        await nextTick();

        expect(query.field).toBe('default');
        expect(wrapper.vm.checked).toBe('default');
        wrapper.unmount();
    });

    it('支持多字段值的读取和写入', async () => {
        const query = { first: 'A', second: 'B' };
        const wrapper = mountPlain({ field: undefined, fields: ['first', 'second'], query });

        expect(wrapper.vm.checked).toEqual(['A', 'B']);
        wrapper.vm.change(['C', 'D']);
        await nextTick();

        expect(query).toEqual({ first: 'C', second: 'D' });
        wrapper.unmount();
    });

    it('字段配置在更新中暂时无效时不会抛出异常', () => {
        const query = { 1: 'value', fallback: 'fallback' };
        const wrapper = mountPlain({ field: 'fallback', fields: [1] as unknown as string[], query });

        expect(wrapper.vm.checked).toEqual(['value']);
        wrapper.unmount();
    });
});
