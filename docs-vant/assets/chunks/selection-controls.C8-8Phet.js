const e=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm :model="model" :config="config" />
        </VanCellGroup>
        <details class="overflow-hidden rounded-xl border border-solid border-[var(--van-border-color)] bg-[var(--van-background-2)]">
            <summary class="cursor-pointer px-4 py-3 text-sm text-[var(--van-text-color-2)]">
                查看表单数据
            </summary>
            <pre class="m-0 overflow-auto border-0 border-t border-solid border-[var(--van-border-color)] px-4 py-3 text-xs leading-6">{{ JSON.stringify(model, null, 2) }}</pre>
        </details>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { CellGroup as VanCellGroup } from 'vant';
import { reactive } from 'vue';

const model = reactive({ city: [], region: '', areaCode: '', products: [] });
const config = defineOption([
    {
        field: 'city',
        t: 'picker',
        label: '城市',
        placeholder: '请选择城市',
        options: [{ text: '北京', value: 'beijing' }, { text: '上海', value: 'shanghai' }],
        pickerProps: { title: '选择城市' },
    },
    {
        field: 'region',
        t: 'cascader',
        label: '级联地区',
        placeholder: '请选择地区',
        showAllLevels: true,
        options: [{ text: '浙江省', value: 'zhejiang', children: [{ text: '杭州市', value: 'hangzhou' }, { text: '宁波市', value: 'ningbo' }] }],
    },
    {
        field: 'areaCode',
        t: 'area',
        label: '行政区划',
        placeholder: '请选择区县',
        options: {
            province_list: { 330000: '浙江省' },
            city_list: { 330100: '杭州市' },
            county_list: { 330106: '西湖区', 330110: '余杭区' },
        },
    },
    {
        field: 'products',
        t: 'tree-select',
        label: '商品分类',
        placeholder: '可选择多个商品',
        options: [{ text: '水果', children: [{ text: '苹果', id: 'apple' }, { text: '梨', id: 'pear' }] }, { text: '饮品', children: [{ text: '茶', id: 'tea' }] }],
    },
]);
<\/script>
`;export{e as S};
