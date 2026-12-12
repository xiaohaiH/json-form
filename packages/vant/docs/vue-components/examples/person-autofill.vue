<template>
    <div class="space-y-4">
        <p class="m-0 px-1 text-xs leading-6 text-[var(--van-text-color-2)]">
            选择人员载入资料, 也可直接填写
        </p>
        <VanCellGroup inset>
            <HForm ref="formRef" :config="config" :model="formData" label-width="88px" @submit="submit">
                <div class="flex flex-wrap gap-3 px-4 py-4">
                    <VanButton round native-type="button" type="primary" size="small" :disabled="loading" @click="submit">
                        提交
                    </VanButton>
                    <VanButton round native-type="button" size="small" @click="reset">
                        清空表单
                    </VanButton>
                    <VanButton v-if="error" round native-type="button" size="small" @click="retryCount += 1">
                        重试查询
                    </VanButton>
                </div>
            </HForm>
        </VanCellGroup>
        <p role="status" aria-live="polite" class="m-0 px-1 text-xs leading-6 text-[var(--van-text-color-2)]">
            {{ loading ? '正在查询个人信息, 仍可编辑或切换人员' : loaded ? '回填完成, 可以继续编辑后提交' : '人员选填, 可以直接填写个人信息' }}
        </p>
        <p v-if="error" role="alert" class="m-0 px-1 text-sm text-red-6">
            {{ error }}
        </p>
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
import { reactive, ref, watch } from 'vue';

const formRef = ref();
const loading = ref(false);
const loaded = ref(false);
const error = ref('');
const result = ref('');
const retryCount = ref(0);
const emptyProfile = () => ({ name: '', age: undefined, department: '', phone: '', email: '' });
const formData = reactive({ personId: [], ...emptyProfile() });
const people = {
    zhang: { name: '张三', age: 28, department: '研发部', phone: '13800000001', email: 'zhang@qq.com' },
    li: { name: '李四', age: 32, department: '产品部', phone: '13800000002', email: 'li@163.com' },
    wang: { name: '王五', age: 25, department: '设计部', phone: '13800000003', email: 'wang@gmail.com' },
};
let failOnce = true;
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
        t: 'picker',
        label: '人员',
        placeholder: '选填, 选择后自动回填',
        options: [
            { text: '张三 (慢请求)', value: 'zhang' },
            { text: '李四 (快请求)', value: 'li' },
            { text: '王五 (首次查询失败)', value: 'wang' },
        ],
    },
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        initialValue: '',
        rules: [{ required: true, message: '请输入姓名', trigger: 'onBlur' }],
        debounceTime: 0,
        placeholder: '姓名...',
    },
    {
        field: 'age',
        t: 'input',
        type: 'digit',
        label: '年龄',
        debounceTime: 0,
        placeholder: '年龄...',
    },
    { field: 'department', t: 'input', label: '部门', initialValue: '', placeholder: '部门...', debounceTime: 0 },
    {
        field: 'phone',
        t: 'input',
        label: '手机号',
        initialValue: '',
        rules: [{ pattern: /^1\d{10}$/, message: '请输入 11 位手机号', validateEmpty: false, trigger: 'onBlur' }],
        debounceTime: 0,
        placeholder: '手机号...',
    },
    {
        field: 'email',
        t: 'input',
        type: 'email',
        label: '邮箱',
        initialValue: '',
        placeholder: '请输入邮箱(选填)',
        debounceTime: 0,
        rules: [{ pattern: /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/, message: '请输入有效邮箱地址', validateEmpty: false }],
    },
]);

watch([() => formData.personId?.[0], retryCount], async ([personId], _oldValues, onCleanup) => {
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
        if (controller.signal.aborted || formData.personId?.[0] !== personId) return;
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
    const valid = await formRef.value.validate().then(() => true, () => false);
    result.value = valid ? '校验通过' : '请检查个人信息';
}

function reset() {
    formRef.value?.reset();
    result.value = '';
}
</script>
