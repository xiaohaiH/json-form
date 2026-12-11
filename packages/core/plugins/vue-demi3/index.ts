import depsJson from './deps.json';

const RESOLVED_VUE_DEMI_VUE3_ID = '\0json-form:vue-demi-vue3.ts';

const VUE_DEMI_VUE3_SOURCE = `
import * as Vue from 'vue';

export { Vue };
export { ${depsJson.runtime.join(', ')} } from 'vue';
export type * from 'vue';
export const Vue2 = undefined;
export const isVue2 = false;
export const isVue3 = true;
export const install = () => {};
export function set(target, key, value) {
    if (Array.isArray(target)) {
        target.length = Math.max(target.length, key);
        target.splice(key, 1, value);
        return value;
    }

    target[key] = value;
    return value;
}
export function del(target, key) {
    if (Array.isArray(target)) {
        target.splice(key, 1);
        return;
    }
    delete target[key];
}
`;

export function vueDemi3() {
    return {
        name: 'vue-demi-vue3-facade',
        enforce: 'pre',
        resolveId(id: string) {
            if (id === 'vue-demi') {
                return RESOLVED_VUE_DEMI_VUE3_ID;
            }
        },
        load(id: string) {
            if (id === RESOLVED_VUE_DEMI_VUE3_ID) {
                return VUE_DEMI_VUE3_SOURCE;
            }
        },
    };
}
