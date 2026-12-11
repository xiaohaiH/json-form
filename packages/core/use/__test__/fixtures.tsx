import { mount } from '@vue/test-utils';
import { defineComponent, h, reactive } from 'vue';
import { usePlain } from '../plain';
import { plainProps } from '../plain/types';
import { useWrapper } from '../wrapper';
import { wrapperProps } from '../wrapper/types';

export const PlainHarness = defineComponent({
    props: plainProps,
    setup(props) {
        return usePlain(props);
    },
    render() {
        return h('div');
    },
});

export const WrapperHarness = defineComponent({
    props: wrapperProps,
    setup(props) {
        const expose = useWrapper(props);
        return {
            ...expose,
            child: () => h(PlainHarness, {
                field: 'field',
                query: expose.query.value,
                initialValue: 'initial',
            }),
        };
    },
    render() {
        return h('div', [this.child()]);
    },
});

export function mountPlain(props: Record<string, any> = {}) {
    const query = reactive<Record<string, any>>(props.query || {});
    return mount(PlainHarness, {
        props: {
            field: 'field',
            ...props,
            query,
        } as any,
    });
}

export function mountWrapper(props: Record<string, any> = {}) {
    return mount(WrapperHarness, { props: props as any });
}
