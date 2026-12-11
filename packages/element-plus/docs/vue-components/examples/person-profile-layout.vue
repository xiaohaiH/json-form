<template>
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
    if (extra.length || !/^[\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
    return emailDomains
        .filter((item) => item.startsWith(domain.toLowerCase()))
        .map((item) => ({ value: `${name}@${item}` }));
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
                rules: [{ pattern: /^1\d{10}$/, message: '请输入 11 位手机号', trigger: 'blur' }],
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
                    { pattern: /^[\w%+-]+(?:\.[\w%+-]+)*@(?:qq|163|gmail|2925|168)\.com$/i, message: '仅支持 qq.com、163.com、gmail.com、2925.com、168.com 邮箱', trigger: ['blur', 'change'] },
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
                rules: [{ pattern: /^1\d{10}$/, message: '请输入 11 位手机号', trigger: 'blur' }],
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
</script>
