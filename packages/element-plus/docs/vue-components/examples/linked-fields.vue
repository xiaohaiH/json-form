<template>
    <div class="space-y-4">
        <p class="m-0 text-sm text-[var(--vp-c-text-2)]">
            先选择省份, 再选择城市和区县; 更换上级会清空下级值并重新加载选项, 每次请求模拟 400ms 延迟
        </p>
        <HForm ref="formRef" :config="config" :model="formData" label-width="88px" @submit.prevent="submit">
            <ElFormItem>
                <ElButton type="primary" @click="submit">
                    校验并提交
                </ElButton>
                <ElButton @click="reset">
                    重置
                </ElButton>
            </ElFormItem>
        </HForm>
        <p v-if="result" role="status" class="m-0 text-sm text-[var(--vp-c-brand-1)]">
            {{ result }}
        </p>
        <details class="rounded-2 bg-[var(--vp-c-bg-soft)] px-3 py-2">
            <summary class="cursor-pointer text-sm text-[var(--vp-c-text-2)]">
                查看表单数据
            </summary>
            <pre class="m-0 mt-3 overflow-auto text-sm leading-6 text-[var(--vp-c-text-1)]">{{ JSON.stringify(formData, null, 2) }}</pre>
        </details>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { ElButton, ElFormItem } from 'element-plus';
import { onBeforeUnmount, reactive, ref } from 'vue';

const formRef = ref();
const formData = reactive({ province: undefined, city: undefined, district: undefined, address: '' });
const result = ref('');
const provinces = [
    { label: '浙江省', value: 'zhejiang' },
    { label: '江苏省', value: 'jiangsu' },
];
const cities = {
    zhejiang: [{ label: '杭州市', value: 'hangzhou' }, { label: '宁波市', value: 'ningbo' }],
    jiangsu: [{ label: '南京市', value: 'nanjing' }, { label: '苏州市', value: 'suzhou' }],
};
const districts = {
    hangzhou: [{ label: '西湖区', value: 'xihu' }, { label: '余杭区', value: 'yuhang' }],
    ningbo: [{ label: '海曙区', value: 'haishu' }],
    nanjing: [{ label: '鼓楼区', value: 'gulou' }],
    suzhou: [{ label: '吴中区', value: 'wuzhong' }],
};

function createOptionsLoader(parentField, data) {
    let requestId = 0;
    let timer;
    onBeforeUnmount(() => clearTimeout(timer));
    return (callback, query) => {
        const currentId = ++requestId;
        const parentValue = query[parentField];
        clearTimeout(timer);
        if (!parentValue) {
            callback([]);
            return;
        }
        timer = setTimeout(() => {
            if (currentId === requestId && query[parentField] === parentValue) {
                callback(data[parentValue] || []);
            }
        }, 400);
    };
}

const loadCities = createOptionsLoader('province', cities);
const loadDistricts = createOptionsLoader('city', districts);
const config = defineOption(({ query }) => [
    {
        field: 'province',
        t: 'select',
        label: '省份',
        placeholder: '请选择省份',
        options: provinces,
        rules: [{ required: true, message: '请选择省份', trigger: 'change' }],
    },
    {
        field: 'city',
        t: 'select',
        label: '城市',
        placeholder: query.province ? '请选择城市' : '请先选择省份',
        disabled: !query.province,
        depend: true,
        dependFields: 'province',
        getOptions: loadCities,
        rules: [{ required: true, message: '请选择城市', trigger: 'change' }],
    },
    {
        field: 'district',
        t: 'select',
        label: '区县',
        placeholder: query.city ? '请选择区县' : '请先选择城市',
        disabled: !query.city,
        depend: true,
        dependFields: ['province', 'city'],
        getOptions: loadDistricts,
        rules: [{ required: true, message: '请选择区县', trigger: 'change' }],
    },
    {
        field: 'address',
        t: 'input',
        label: '详细地址',
        initialValue: '',
        placeholder: '请输入详细地址',
        depend: true,
        dependFields: ['province', 'city', 'district'],
        rules: [{ required: true, message: '请输入详细地址', trigger: 'blur' }],
    },
]);

async function submit() {
    const valid = await formRef.value?.validate().catch(() => false);
    result.value = valid ? `校验通过, 本示例不发送请求: ${JSON.stringify(formData)}` : '请补全省市区和详细地址';
}

function reset() {
    formRef.value?.reset();
    result.value = '';
}
</script>
