import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { mountPlain } from './fixtures';

describe('usePlain 深层路径', () => {
    it('读取和更新数组对象中的字段', async () => {
        const query = { users: [{ name: 'Alice' }] };
        const wrapper = mountPlain({ field: 'users.0.name', query });

        expect(wrapper.vm.checked).toBe('Alice');
        wrapper.vm.change('Bob');
        await nextTick();

        expect(wrapper.vm.query.users[0].name).toBe('Bob');
        wrapper.unmount();
    });

    it('依赖字段变化时重置当前值', async () => {
        const query = { country: 'CN', city: 'Shanghai' };
        const wrapper = mountPlain({
            field: 'city',
            query,
            depend: true,
            dependFields: 'country',
            defaultValue: 'Beijing',
        });

        await wrapper.setProps({ query: { country: 'US', city: 'Shanghai' } });
        await nextTick();
        await nextTick();

        expect(wrapper.vm.checked).toBe('Beijing');
        wrapper.unmount();
    });
});
