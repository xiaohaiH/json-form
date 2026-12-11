<template>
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
    if (extra.length || !/^[\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
    return emailDomains
        .filter((item) => item.startsWith(domain.toLowerCase()))
        .map((item) => ({ value: `${name}@${item}` }));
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
        rules: [{ pattern: /^1\d{10}$/, message: '请输入 11 位手机号', trigger: 'blur' }],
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
            { pattern: /^[\w%+-]+(?:\.[\w%+-]+)*@(?:qq|163|gmail|2925|168)\.com$/i, message: '仅支持 qq.com、163.com、gmail.com、2925.com、168.com 邮箱', trigger: ['blur', 'change'] },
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
    result.value = valid ? `校验通过, 本示例不发送请求: ${JSON.stringify(formData)}` : '请检查个人信息';
}

function reset() {
    formRef.value?.reset();
    result.value = '';
}
</script>
