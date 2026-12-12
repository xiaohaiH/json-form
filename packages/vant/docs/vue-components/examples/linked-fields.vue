<template>
    <div class="space-y-4">
        <p class="m-0 px-1 text-xs leading-6 text-[var(--van-text-color-2)]">
            依次选择省、市、区, 切换上级后自动更新下级选项
        </p>
        <VanCellGroup inset>
            <HForm ref="formRef" :config="config" :model="formData" label-width="88px" @submit="submit">
                <div class="flex flex-wrap gap-3 px-4 py-4">
                    <VanButton round native-type="button" type="primary" size="small" @click="submit">
                        提交
                    </VanButton>
                    <VanButton round native-type="button" size="small" @click="reset">
                        重置
                    </VanButton>
                </div>
            </HForm>
        </VanCellGroup>
        <p v-if="result" role="status" class="m-0 px-1 text-sm text-[var(--van-primary-color)]">
            {{ result }}
        </p>
        <details class="overflow-hidden rounded-xl border border-solid border-[var(--van-border-color)] bg-[var(--van-background-2)]">
            <summary class="cursor-pointer px-4 py-3 text-sm text-[var(--van-text-color-2)]">
                查看表单数据
            </summary>
            <pre class="m-0 overflow-auto border-0 border-t border-solid border-[var(--van-border-color)] px-4 py-3 text-xs leading-6">{{ JSON.stringify(formData, null, 2) }}</pre>
        </details>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { Button as VanButton, CellGroup as VanCellGroup } from 'vant';
import { onBeforeUnmount, reactive, ref } from 'vue';

const formRef = ref();
const formData = reactive({ province: [], city: [], district: [], address: '' });
const result = ref('');
const provinces = [
    { text: '浙江省', value: 'zhejiang' },
    { text: '江苏省', value: 'jiangsu' },
];
const cities = {
    zhejiang: [{ text: '杭州市', value: 'hangzhou' }, { text: '宁波市', value: 'ningbo' }],
    jiangsu: [{ text: '南京市', value: 'nanjing' }, { text: '苏州市', value: 'suzhou' }],
};
const districts = {
    hangzhou: [{ text: '西湖区', value: 'xihu' }, { text: '余杭区', value: 'yuhang' }],
    ningbo: [{ text: '海曙区', value: 'haishu' }],
    nanjing: [{ text: '鼓楼区', value: 'gulou' }],
    suzhou: [{ text: '吴中区', value: 'wuzhong' }],
};

function createOptionsLoader(parentField, data) {
    let requestId = 0;
    let timer;
    onBeforeUnmount(() => clearTimeout(timer));
    return (callback, query) => {
        const currentId = ++requestId;
        const parentValue = query[parentField]?.[0];
        clearTimeout(timer);
        if (!parentValue) {
            callback([]);
            return;
        }
        timer = setTimeout(() => {
            if (currentId === requestId && query[parentField]?.[0] === parentValue) {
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
        t: 'picker',
        label: '省份',
        placeholder: '请选择省份',
        options: provinces,
        rules: [{ required: true, message: '请选择省份', trigger: 'onChange' }],
    },
    {
        field: 'city',
        t: 'picker',
        label: '城市',
        placeholder: query.province?.length ? '请选择城市' : '请先选择省份',
        disabled: !query.province?.length,
        depend: true,
        dependFields: 'province',
        getOptions: loadCities,
        rules: [{ required: true, message: '请选择城市', trigger: 'onChange' }],
    },
    {
        field: 'district',
        t: 'picker',
        label: '区县',
        placeholder: query.city?.length ? '请选择区县' : '请先选择城市',
        disabled: !query.city?.length,
        depend: true,
        dependFields: ['province', 'city'],
        getOptions: loadDistricts,
        rules: [{ required: true, message: '请选择区县', trigger: 'onChange' }],
    },
    {
        field: 'address',
        t: 'input',
        label: '详细地址',
        initialValue: '',
        placeholder: '请输入详细地址',
        debounceTime: 0,
        depend: true,
        dependFields: ['province', 'city', 'district'],
        rules: [{ required: true, message: '请输入详细地址', trigger: 'onBlur' }],
    },
]);

async function submit() {
    const valid = await formRef.value.validate().then(() => true, () => false);
    result.value = valid ? '校验通过' : '请补全省市区和详细地址';
}

function reset() {
    formRef.value?.reset();
    result.value = '';
}
</script>
