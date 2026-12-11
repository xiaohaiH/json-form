import { describe, expect, it } from 'vitest';
import { formPropsPrivate } from '../components/wrapper/types';
import { defineOption } from '../src/assist';

describe('element-ui 适配层', () => {
    it('导出 defineOption 函数', () => {
        expect(defineOption).toBeTypeOf('function');
    });

    it('保留通用表单属性, 使用 model 而非 modelValue', () => {
        expect(formPropsPrivate).toHaveProperty('config');
        expect(formPropsPrivate).toHaveProperty('model');
        expect(formPropsPrivate).not.toHaveProperty('modelValue');
    });
});
