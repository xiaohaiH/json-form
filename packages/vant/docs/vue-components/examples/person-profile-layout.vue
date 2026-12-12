<template>
    <div class="space-y-4">
        <HForm ref="formRef" :model="model" :config="config" label-width="84px">
            <div class="flex flex-wrap gap-3 px-4 py-4">
                <VanButton round native-type="button" type="primary" size="small" @click="submit">
                    提交
                </VanButton>
                <VanButton round native-type="button" size="small" @click="reset">
                    重置
                </VanButton>
            </div>
        </HForm>
        <p v-if="result" role="status" class="m-0 px-1 text-sm text-[var(--van-primary-color)]">
            {{ result }}
        </p>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { Button as VanButton } from 'vant';
import { h, onBeforeUnmount, reactive, ref } from 'vue';

const formRef = ref();
const result = ref('');
const avatarError = ref('');
const model = reactive({ name: '', gender: [], age: '', department: '', avatar: '', phone: '', email: '', address: '', emergencyContact: '', emergencyPhone: '', remarks: '' });
let previewUrl = '';

function releasePreview() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = '';
}
function chooseAvatar(event, plain) {
    const input = event.target;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
        avatarError.value = '请选择 2MB 以内的 JPG、PNG 或 WebP 图片';
        return;
    }
    releasePreview();
    previewUrl = URL.createObjectURL(file);
    plain.change(previewUrl);
    avatarError.value = '';
}
onBeforeUnmount(releasePreview);

const config = defineOption([
    {
        't': 'group',
        'tag': 'section',
        'data-section': 'personal',
        'class': 'grid grid-cols-1 gap-3 min-[360px]:grid-cols-[minmax(0,1fr)_104px]',
        'config': [
            {
                't': 'group',
                'tag': 'div',
                'data-section': 'personal-fields',
                'class': 'grid min-w-0 grid-cols-1 gap-y-2',
                'config': [
                    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', initialValue: '', border: false, debounceTime: 0, rules: [{ required: true, message: '请输入姓名' }] },
                    { field: 'gender', t: 'picker', label: '性别', placeholder: '请选择性别', border: false, options: [{ text: '男', value: 'male' }, { text: '女', value: 'female' }] },
                    { field: 'age', t: 'input', type: 'digit', label: '年龄', placeholder: '请输入年龄', border: false, debounceTime: 0 },
                    { field: 'department', t: 'input', label: '部门', placeholder: '请输入部门', initialValue: '', border: false, debounceTime: 0 },
                ],
            },
            {
                field: 'avatar',
                t: 'custom-render',
                renderField: false,
                initialValue: '',
                render: ({ plain }) => () => h('aside', { 'aria-label': '头像区域', 'class': 'relative flex justify-center' }, [
                    h('label', { class: 'grid relative h-40 w-26 min-[360px]:h-full box-border cursor-pointer place-items-center overflow-hidden rounded border border-dashed border-gray-3 focus-within:outline' }, [
                        plain.checked.value
                            ? h('img', { src: plain.checked.value, alt: '人员头像预览', class: 'w-full h-full object-cover' })
                            : h('span', { 'aria-hidden': 'true', 'class': 'text-3xl text-gray-5' }, '+'),
                        h('input', { 'type': 'file', 'accept': 'image/jpeg,image/png,image/webp', 'class': 'sr-only', 'aria-label': '上传头像', 'onChange': (event) => chooseAvatar(event, plain) }),
                    ]),
                    plain.checked.value && h(VanButton, { 'nativeType': 'button', 'round': true, 'size': 'mini', 'class': 'absolute right-1 top-1', 'aria-label': '移除头像', 'onClick': () => {
                        plain.change('');
                        releasePreview();
                    } }, () => '×'),
                    avatarError.value && h('p', { role: 'alert', class: 'absolute bottom-0 text-xs text-red-6' }, avatarError.value),
                ]),
            },
        ],
    },
    {
        't': 'group',
        'tag': 'section',
        'data-section': 'other',
        'class': 'mt-3',
        'config': [
            { field: 'phone', t: 'input', type: 'tel', label: '手机号', placeholder: '请输入手机号', initialValue: '', border: false, debounceTime: 0, rules: [{ pattern: /^1\d{10}$/, message: '请输入 11 位手机号', validateEmpty: false }] },
            {
                field: 'email',
                t: 'input',
                type: 'email',
                label: '邮箱',
                placeholder: '请输入邮箱(选填)',
                initialValue: '',
                border: false,
                debounceTime: 0,
                rules: [{ pattern: /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/, message: '请输入有效邮箱地址', validateEmpty: false }],
            },
            { field: 'address', t: 'input', label: '联系地址', placeholder: '请输入联系地址', initialValue: '', border: false, debounceTime: 0 },
            { field: 'emergencyContact', t: 'input', label: '紧急联系人', placeholder: '请输入联系人姓名', initialValue: '', border: false, debounceTime: 0 },
            { field: 'emergencyPhone', t: 'input', type: 'tel', label: '联系电话', placeholder: '请输入联系人手机号', initialValue: '', border: false, debounceTime: 0, rules: [{ pattern: /^1\d{10}$/, message: '请输入 11 位手机号', validateEmpty: false }] },
            { field: 'remarks', t: 'input', type: 'textarea', label: '备注', placeholder: '请输入备注', initialValue: '', border: false, debounceTime: 0 },
        ],
    },
]);

async function submit() {
    const valid = await formRef.value.validate().then(() => true, () => false);
    result.value = valid ? '校验通过, 本示例不发送请求; 头像仅在本地预览' : '请检查姓名和联系方式';
}
function reset() {
    formRef.value?.reset();
    releasePreview();
    result.value = '';
    avatarError.value = '';
}
</script>
