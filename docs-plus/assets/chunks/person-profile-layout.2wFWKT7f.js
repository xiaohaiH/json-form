const e=`<template>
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
    result.value = valid ? \`校验通过, 本示例不发送请求: \${JSON.stringify(formData)}\` : '请补全省市区和详细地址';
}

function reset() {
    formRef.value?.reset();
    result.value = '';
}
<\/script>
`,n=`<template>
    <div class="space-y-4">
        <p class="m-0 text-sm text-[var(--vp-c-text-2)]">
            人员为选填项, 可直接填写个人信息, 也可选择人员后自动回填并继续编辑
        </p>
        <HForm ref="formRef" :config="config" :model="formData" label-width="88px" @submit.prevent="submit">
            <ElFormItem>
                <ElButton type="primary" :disabled="loading" @click="submit">
                    校验并提交
                </ElButton>
                <ElButton @click="reset">
                    清空表单
                </ElButton>
                <ElButton v-if="error" @click="retryCount += 1">
                    重试查询
                </ElButton>
            </ElFormItem>
        </HForm>
        <p role="status" aria-live="polite" class="m-0 text-sm text-[var(--vp-c-text-2)]">
            {{ loading ? '正在查询个人信息, 仍可编辑或切换人员' : loaded ? '回填完成, 可以继续编辑后提交' : '人员选填, 可以直接填写个人信息' }}
        </p>
        <p v-if="error" role="alert" class="m-0 text-sm text-red-6">
            {{ error }}
        </p>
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
import { reactive, ref, watch } from 'vue';

const formRef = ref();
const loading = ref(false);
const loaded = ref(false);
const error = ref('');
const result = ref('');
const retryCount = ref(0);
const emptyProfile = () => ({ name: '', age: undefined, department: '', phone: '', email: '' });
const formData = reactive({ personId: undefined, ...emptyProfile() });
const people = {
    zhang: { name: '张三', age: 28, department: '研发部', phone: '13800000001', email: 'zhang@qq.com' },
    li: { name: '李四', age: 32, department: '产品部', phone: '13800000002', email: 'li@163.com' },
    wang: { name: '王五', age: 25, department: '设计部', phone: '13800000003', email: 'wang@gmail.com' },
};
let failOnce = true;
const emailDomains = ['qq.com', '163.com', 'gmail.com', '2925.com', '168.com'];

function getEmailSuggestions(value) {
    const [name, domain = '', ...extra] = value.split('@');
    if (extra.length || !/^[\\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
    return emailDomains
        .filter((item) => item.startsWith(domain.toLowerCase()))
        .map((item) => ({ value: \`\${name}@\${item}\` }));
}

function fetchPerson(personId, signal) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            signal.removeEventListener('abort', cancel);
            if (personId === 'wang' && failOnce) {
                failOnce = false;
                reject(new Error('模拟查询失败, 请点击重试查询'));
                return;
            }
            const profile = people[personId];
            if (!profile) {
                reject(new Error('未找到该人员'));
                return;
            }
            resolve({ ...profile });
        }, personId === 'zhang' ? 1200 : 400);
        function cancel() {
            clearTimeout(timer);
            reject(new DOMException('请求已取消', 'AbortError'));
        }
        signal.addEventListener('abort', cancel, { once: true });
    });
}

const config = defineOption([
    {
        field: 'personId',
        t: 'select',
        label: '人员',
        placeholder: '选填, 选择后自动回填',
        options: [
            { label: '张三 (慢请求)', value: 'zhang' },
            { label: '李四 (快请求)', value: 'li' },
            { label: '王五 (首次查询失败)', value: 'wang' },
        ],
    },
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        initialValue: '',
        rules: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        placeholder: '姓名...',
    },
    {
        field: 'age',
        t: 'input-number',
        label: '年龄',
        min: 0,
        max: 120,
        precision: 0,
        controls: false,
        align: 'left',
        placeholder: '年龄...',
        contentProps: { class: 'w-full!' },
    },
    { field: 'department', t: 'input', label: '部门', initialValue: '', placeholder: '部门...' },
    {
        field: 'phone',
        t: 'input',
        label: '手机号',
        initialValue: '',
        rules: [{ pattern: /^1\\d{10}$/, message: '请输入 11 位手机号', trigger: 'blur' }],
        placeholder: '手机号...',
    },
    {
        field: 'email',
        t: 'autocomplete',
        label: '邮箱',
        initialValue: '',
        placeholder: '请输入邮箱账号并选择后缀',
        remoteFilter: true,
        triggerOnFocus: false,
        debounce: 0,
        contentProps: { class: 'w-full!' },
        getOptions(callback, _query, { filterValue = '' }) {
            callback(getEmailSuggestions(filterValue));
        },
        rules: [
            { type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change'] },
            { pattern: /^[\\w%+-]+(?:\\.[\\w%+-]+)*@(?:qq|163|gmail|2925|168)\\.com$/i, message: '仅支持 qq.com、163.com、gmail.com、2925.com、168.com 邮箱', trigger: ['blur', 'change'] },
        ],
    },
]);

watch([() => formData.personId, retryCount], async ([personId], _oldValues, onCleanup) => {
    const controller = new AbortController();
    onCleanup(() => controller.abort());
    const initialProfile = emptyProfile();
    Object.assign(formData, initialProfile);
    loaded.value = false;
    loading.value = Boolean(personId);
    error.value = '';
    result.value = '';
    formRef.value?.clearValidate();
    if (!personId) return;

    try {
        const profile = await fetchPerson(personId, controller.signal);
        if (controller.signal.aborted || formData.personId !== personId) return;
        const updates = Object.fromEntries(Object.entries(profile).filter(([key]) => formData[key] === initialProfile[key]));
        Object.assign(formData, updates);
        loaded.value = true;
    }
    catch (cause) {
        if (!controller.signal.aborted) {
            error.value = cause instanceof Error ? cause.message : String(cause);
        }
    }
    finally {
        if (!controller.signal.aborted) loading.value = false;
    }
}, { flush: 'sync' });

async function submit() {
    if (loading.value) return;
    const valid = await formRef.value?.validate().catch(() => false);
    result.value = valid ? \`校验通过, 本示例不发送请求: \${JSON.stringify(formData)}\` : '请检查个人信息';
}

function reset() {
    formRef.value?.reset();
    result.value = '';
}
<\/script>
`,t=`<template>
    <div class="space-y-4">
        <HForm ref="formRef" :config="config" :model="formData" label-width="88px" @submit.prevent="submit">
            <ElFormItem class="mb-0! mt-6">
                <ElButton @click="reset">
                    重置
                </ElButton>
                <ElButton type="primary" @click="submit">
                    校验并提交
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
import { h, onBeforeUnmount, reactive, ref } from 'vue';

const formRef = ref();
const result = ref('');
const avatarError = ref('');
const formData = reactive({
    name: '',
    gender: undefined,
    age: undefined,
    department: '',
    phone: '',
    email: '',
    avatar: '',
    address: '',
    emergencyContact: '',
    emergencyPhone: '',
    remarks: '',
});
let previewUrl = '';
const emailDomains = ['qq.com', '163.com', 'gmail.com', '2925.com', '168.com'];

function getEmailSuggestions(value) {
    const [name, domain = '', ...extra] = value.split('@');
    if (extra.length || !/^[\\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
    return emailDomains
        .filter((item) => item.startsWith(domain.toLowerCase()))
        .map((item) => ({ value: \`\${name}@\${item}\` }));
}

function releasePreview() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = '';
}

function chooseAvatar(event, plain) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        avatarError.value = '请选择 JPG、PNG 或 WebP 图片';
        return;
    }
    if (file.size > 2 * 1024 * 1024) {
        avatarError.value = '头像大小不能超过 2MB';
        return;
    }
    releasePreview();
    previewUrl = URL.createObjectURL(file);
    plain.change(previewUrl);
    avatarError.value = '';
}

function removeAvatar(plain) {
    plain.change('');
    releasePreview();
    avatarError.value = '';
}

onBeforeUnmount(releasePreview);

const config = defineOption([
    {
        'field': 'personal-section',
        't': 'group',
        'tag': 'section',
        'data-section': 'personal',
        'class': 'grid grid-cols-1 gap-x-6 gap-y-5 min-[560px]:grid-cols-[minmax(0,1fr)_184px]',
        'config': [
            {
                'field': 'personal-fields',
                't': 'group',
                'tag': 'div',
                'data-section': 'personal-fields',
                'class': 'grid min-w-0 grid-cols-1 gap-y-5',
                'config': [
                    {
                        field: 'name',
                        t: 'input',
                        label: '姓名',
                        initialValue: '',
                        class: 'mb-0! min-w-0',
                        placeholder: '请输入姓名',
                        rules: [{ required: true, whitespace: true, message: '请输入姓名', trigger: 'blur' }],
                    },
                    {
                        field: 'gender',
                        t: 'select',
                        label: '性别',
                        placeholder: '请选择性别',
                        class: 'mb-0! min-w-0',
                        options: [{ label: '男', value: 'male' }, { label: '女', value: 'female' }],
                        contentProps: { class: 'w-full!' },
                    },
                    {
                        field: 'age',
                        t: 'input-number',
                        label: '年龄',
                        placeholder: '请输入年龄',
                        min: 0,
                        max: 120,
                        precision: 0,
                        class: 'mb-0! min-w-0',
                        controls: false,
                        align: 'left',
                        contentProps: { class: 'w-full!' },
                    },
                    { field: 'department', t: 'input', label: '部门', placeholder: '请输入部门', initialValue: '', class: 'mb-0! min-w-0' },
                ],
            },
            {
                field: 'avatar',
                t: 'custom-render',
                initialValue: '',
                renderFormItem: false,
                render: ({ plain }) => () => h('aside', { 'class': 'relative flex justify-center', 'aria-label': '头像区域' }, [
                    h('div', { class: 'relative h-44 w-44 min-[560px]:h-full' }, [
                        h('label', { class: 'grid box-border h-full w-full cursor-pointer place-items-center overflow-hidden rounded-2 border border-dashed border-[var(--vp-c-divider)] bg-[var(--vp-c-bg)] transition-colors hover:border-[var(--vp-c-brand-1)] focus-within:outline focus-within:outline-2 focus-within:outline-[var(--vp-c-brand-1)]' }, [
                            plain.checked.value
                                ? h('img', { src: plain.checked.value, alt: '人员头像预览', class: 'h-full w-full object-cover' })
                                : h('span', { 'class': 'relative h-6 w-6', 'aria-hidden': 'true', 'data-avatar-placeholder': '' }, [
                                        h('span', { class: 'absolute left-0 top-1/2 h-px w-6 bg-[var(--vp-c-text-2)]' }),
                                        h('span', { class: 'absolute left-1/2 top-0 h-6 w-px bg-[var(--vp-c-text-2)]' }),
                                    ]),
                            h('input', { 'type': 'file', 'accept': 'image/jpeg,image/png,image/webp', 'class': 'sr-only', 'aria-label': '上传头像', 'onChange': (event) => chooseAvatar(event, plain) }),
                        ]),
                        plain.checked.value && h(ElButton, { 'circle': true, 'size': 'small', 'class': 'absolute right-2 top-2', 'aria-label': '移除头像', 'onClick': () => removeAvatar(plain) }, () => '×'),
                        avatarError.value && h('p', { role: 'alert', class: 'pointer-events-none absolute inset-x-2 bottom-2 m-0 rounded-1 bg-[var(--vp-c-bg)] p-1 text-center text-sm text-red-6' }, avatarError.value),
                    ]),
                ]),
            },
        ],
    },
    {
        'field': 'other-section',
        't': 'group',
        'tag': 'section',
        'data-section': 'other',
        'class': 'mt-5 space-y-5',
        'config': [
            {
                field: 'phone',
                t: 'input',
                label: '手机号',
                placeholder: '请输入手机号',
                initialValue: '',
                class: 'mb-0!',
                rules: [{ pattern: /^1\\d{10}$/, message: '请输入 11 位手机号', trigger: 'blur' }],
            },
            {
                field: 'email',
                t: 'autocomplete',
                label: '邮箱',
                placeholder: '请输入邮箱账号并选择后缀',
                initialValue: '',
                class: 'mb-0!',
                remoteFilter: true,
                triggerOnFocus: false,
                debounce: 0,
                contentProps: { class: 'w-full!' },
                getOptions(callback, _query, { filterValue = '' }) {
                    callback(getEmailSuggestions(filterValue));
                },
                rules: [
                    { type: 'email', message: '请输入正确的邮箱地址', trigger: ['blur', 'change'] },
                    { pattern: /^[\\w%+-]+(?:\\.[\\w%+-]+)*@(?:qq|163|gmail|2925|168)\\.com$/i, message: '仅支持 qq.com、163.com、gmail.com、2925.com、168.com 邮箱', trigger: ['blur', 'change'] },
                ],
            },
            { field: 'address', t: 'input', label: '联系地址', placeholder: '请输入联系地址', initialValue: '', class: 'mb-0!' },
            { field: 'emergencyContact', t: 'input', label: '紧急联系人', placeholder: '请输入紧急联系人姓名', initialValue: '', class: 'mb-0!' },
            {
                field: 'emergencyPhone',
                t: 'input',
                label: '联系电话',
                placeholder: '请输入紧急联系人手机号',
                initialValue: '',
                class: 'mb-0!',
                rules: [{ pattern: /^1\\d{10}$/, message: '请输入 11 位手机号', trigger: 'blur' }],
            },
            { field: 'remarks', t: 'input', label: '备注', placeholder: '请输入备注', type: 'textarea', rows: 3, initialValue: '', class: 'mb-0!' },
        ],
    },
]);

async function submit() {
    const valid = await formRef.value?.validate().catch(() => false);
    result.value = valid ? '校验通过, 本示例不发送请求; 头像仅用于本地预览' : '请检查姓名和联系方式';
}

function reset() {
    formRef.value?.reset();
    releasePreview();
    avatarError.value = '';
    result.value = '';
}
<\/script>
`;export{e as L,n as P,t as a};
