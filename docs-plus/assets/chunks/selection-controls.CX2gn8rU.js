const e=`<template>
    <HForm :config="config" :model="formData" label-width="76px" />
    <p class="mt-4 text-sm text-[var(--vp-c-text-2)]">
        普通下拉框包含 2 个城市; 虚拟下拉框包含 10000 个模拟城市, 可滚动或输入名称筛选
    </p>
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{ JSON.stringify(formData, null, 2) }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const cities = [{ label: '北京', value: 'beijing' }, { label: '上海', value: 'shanghai' }];
const virtualCities = Array.from({ length: 10000 }, (_, index) => ({
    label: \`模拟城市 \${index + 1}\`,
    value: \`city-\${index + 1}\`,
}));
const regions = [{ label: '华北', value: 'north', children: cities }];
const departments = [{ label: '研发部', value: 'rd', children: [{ label: '前端组', value: 'frontend' }] }];
const formData = reactive({ city: 'beijing', cityV2: 'city-5000', region: [], department: '' });
const config = defineOption([
    { field: 'city', t: 'select', label: '城市', options: cities },
    { field: 'cityV2', t: 'select-v2', label: '虚拟城市', options: virtualCities, filterable: true, placeholder: '搜索模拟城市' },
    { field: 'region', t: 'cascader', label: '地区', options: regions },
    { field: 'department', t: 'tree-select', label: '部门', data: departments },
]);
<\/script>
`;export{e as S};
