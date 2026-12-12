import{_ as a}from"./chunks/sfc-playground.vue_vue_type_script_setup_true_lang.B-UAmXZQ.js";import{S as i}from"./chunks/basic-form.B5DbGc2E.js";import{S as s}from"./chunks/quick-start.BpzAszti.js";import{S as d}from"./chunks/form-slots.BYaJgrZK.js";import{S as u}from"./chunks/shared-props.BEu_8ani.js";import{S as p}from"./chunks/shared-slots.C34ktP82.js";import{S as m}from"./chunks/choice-controls.Bg6HnZqy.js";import{S as c}from"./chunks/single-radio.D9EKYTwn.js";import{S as f}from"./chunks/selection-controls.C8-8Phet.js";import{S as v}from"./chunks/date-controls.DB-fUuV-.js";import{S as h}from"./chunks/keyboard-controls.CmYxOPo4.js";import{S as b}from"./chunks/upload-and-render.DUQN9j17.js";import{S as g}from"./chunks/signature.BQPnt1os.js";import{S as x}from"./chunks/nested-groups.DWr0N5WB.js";import{c as y,o as k,j as n,J as o,ah as l,a as r,k as t}from"./chunks/framework.Bfo0TIl-.js";const V=`<template>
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
<\/script>
`,P=`<template>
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
        rules: [{ pattern: /^1\\d{10}$/, message: '请输入 11 位手机号', validateEmpty: false, trigger: 'onBlur' }],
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
        rules: [{ pattern: /^[^\\s@]+@[^\\s@][^\\s.@]*\\.[^\\s@]+$/, message: '请输入有效邮箱地址', validateEmpty: false }],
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
<\/script>
`,S=`<template>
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
            { field: 'phone', t: 'input', type: 'tel', label: '手机号', placeholder: '请输入手机号', initialValue: '', border: false, debounceTime: 0, rules: [{ pattern: /^1\\d{10}$/, message: '请输入 11 位手机号', validateEmpty: false }] },
            {
                field: 'email',
                t: 'input',
                type: 'email',
                label: '邮箱',
                placeholder: '请输入邮箱(选填)',
                initialValue: '',
                border: false,
                debounceTime: 0,
                rules: [{ pattern: /^[^\\s@]+@[^\\s@][^\\s.@]*\\.[^\\s@]+$/, message: '请输入有效邮箱地址', validateEmpty: false }],
            },
            { field: 'address', t: 'input', label: '联系地址', placeholder: '请输入联系地址', initialValue: '', border: false, debounceTime: 0 },
            { field: 'emergencyContact', t: 'input', label: '紧急联系人', placeholder: '请输入联系人姓名', initialValue: '', border: false, debounceTime: 0 },
            { field: 'emergencyPhone', t: 'input', type: 'tel', label: '联系电话', placeholder: '请输入联系人手机号', initialValue: '', border: false, debounceTime: 0, rules: [{ pattern: /^1\\d{10}$/, message: '请输入 11 位手机号', validateEmpty: false }] },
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
<\/script>
`,H=JSON.parse('{"title":"示例","description":"","frontmatter":{},"headers":[],"relativePath":"examples/index.md","filePath":"examples/index.md"}'),j={name:"examples/index.md"},L=Object.assign(j,{setup(T){return(w,e)=>(k(),y("div",null,[e[0]||(e[0]=n("h1",{id:"示例",tabindex:"-1"},[r("示例 "),n("a",{class:"header-anchor",href:"#示例","aria-label":"Permalink to “示例”"},"​")],-1)),e[1]||(e[1]=n("p",null,"汇总本站全部 Vue SFC 示例; 与指南、组件页共用同一份完整源码, 可以直接编辑和运行; 示例不调用真实业务接口",-1)),e[2]||(e[2]=n("h2",{id:"基础表单",tabindex:"-1"},[r("基础表单 "),n("a",{class:"header-anchor",href:"#基础表单","aria-label":"Permalink to “基础表单”"},"​")],-1)),e[3]||(e[3]=n("p",null,[r("将一个输入字段写入外部 "),n("code",null,"model"),r(", 不使用默认 "),n("code",null,"v-model")],-1)),o(a,{source:t(i),"anchor-id":"examples-basic-sfc-source"},null,8,["source"]),e[4]||(e[4]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/guide/introduction.html"},"查看简介")],-1)),e[5]||(e[5]=n("h2",{id:"提交、校验与重置",tabindex:"-1"},[r("提交、校验与重置 "),n("a",{class:"header-anchor",href:"#提交、校验与重置","aria-label":"Permalink to “提交、校验与重置”"},"​")],-1)),e[6]||(e[6]=n("p",null,"填写表单后提交查看校验结果, 点击重置恢复初始值",-1)),o(a,{source:t(s),"anchor-id":"examples-quick-start-sfc-source"},null,8,["source"]),e[7]||(e[7]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/guide/quick-start.html"},"查看快速上手")],-1)),e[8]||(e[8]=n("h2",{id:"表单插槽",tabindex:"-1"},[r("表单插槽 "),n("a",{class:"header-anchor",href:"#表单插槽","aria-label":"Permalink to “表单插槽”"},"​")],-1)),e[9]||(e[9]=n("p",null,[r("用 "),n("code",null,"prepend"),r(" 展示前置说明, 默认插槽承载提交与重置按钮")],-1)),o(a,{source:t(d),"anchor-id":"examples-form-slots-sfc-source"},null,8,["source"]),e[10]||(e[10]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/guide/form.html"},"查看 HForm")],-1)),e[11]||(e[11]=n("h2",{id:"通用字段属性-props",tabindex:"-1"},[r("通用字段属性 (Props) "),n("a",{class:"header-anchor",href:"#通用字段属性-props","aria-label":"Permalink to “通用字段属性 (Props)”"},"​")],-1)),e[12]||(e[12]=n("p",null,"初始值、函数配置与动态隐藏",-1)),o(a,{source:t(u),"anchor-id":"examples-shared-props-sfc-source"},null,8,["source"]),e[13]||(e[13]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/shares/share-props.html"},"查看通用字段属性 (Props)")],-1)),e[14]||(e[14]=n("h2",{id:"字段与透传插槽",tabindex:"-1"},[r("字段与透传插槽 "),n("a",{class:"header-anchor",href:"#字段与透传插槽","aria-label":"Permalink to “字段与透传插槽”"},"​")],-1)),e[15]||(e[15]=n("p",null,[r("区分 Field "),n("code",null,"slots"),r(" 和控件专属 "),n("code",null,"stepperSlots"),r(", 用 "),n("code",null,"plain.change"),r(" 更新值")],-1)),o(a,{source:t(p),"anchor-id":"examples-shared-slots-sfc-source"},null,8,["source"]),e[16]||(e[16]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/shares/share-slots.html"},"查看通用字段插槽 (Slots)")],-1)),e[17]||(e[17]=n("h2",{id:"勾选、开关与数值",tabindex:"-1"},[r("勾选、开关与数值 "),n("a",{class:"header-anchor",href:"#勾选、开关与数值","aria-label":"Permalink to “勾选、开关与数值”"},"​")],-1)),e[18]||(e[18]=n("p",null,"Checkbox、CheckboxGroup、RadioGroup、Switch、Stepper、Rate 和 Slider",-1)),o(a,{source:t(m),"anchor-id":"examples-choice-sfc-source"},null,8,["source"]),e[19]||(e[19]=l('<p><a href="/json-form/docs-vant/options/components/checkbox.html">查看 Checkbox</a> - <a href="/json-form/docs-vant/options/components/radio-group.html">查看 RadioGroup</a> - <a href="/json-form/docs-vant/options/components/stepper.html">查看 Stepper</a></p><h2 id="单个-radio-的上下文" tabindex="-1">单个 Radio 的上下文 <a class="header-anchor" href="#单个-radio-的上下文" aria-label="Permalink to “单个 Radio 的上下文”">​</a></h2><p>单个 Radio 显式放在 <code>VanRadioGroup</code> 内; 普通单选列表优先使用上一节的 <code>radio-group</code></p>',3)),o(a,{source:t(c),"anchor-id":"examples-single-radio-sfc-source"},null,8,["source"]),e[20]||(e[20]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/components/radio.html"},"查看 Radio")],-1)),e[21]||(e[21]=n("h2",{id:"选择与分类",tabindex:"-1"},[r("选择与分类 "),n("a",{class:"header-anchor",href:"#选择与分类","aria-label":"Permalink to “选择与分类”"},"​")],-1)),e[22]||(e[22]=n("p",null,"Picker 提交数组, Cascader 默认提交末级标识, Area 提交编码, TreeSelect 根据值形状区分单选与多选",-1)),o(a,{source:t(f),"min-height":380,"anchor-id":"examples-selection-sfc-source"},null,8,["source"]),e[23]||(e[23]=l('<p><a href="/json-form/docs-vant/options/components/picker.html">查看 Picker</a> - <a href="/json-form/docs-vant/options/components/cascader.html">查看 Cascader</a> - <a href="/json-form/docs-vant/options/components/area.html">查看 Area</a> - <a href="/json-form/docs-vant/options/components/tree-select.html">查看 TreeSelect</a></p><h2 id="日期与时间" tabindex="-1">日期与时间 <a class="header-anchor" href="#日期与时间" aria-label="Permalink to “日期与时间”">​</a></h2><p>展示 Vant 4 独立日期、时间和组合选择器; Vant 3 DatetimePicker 不在本预览中运行</p>',3)),o(a,{source:t(v),"min-height":380,"anchor-id":"examples-dates-sfc-source"},null,8,["source"]),e[24]||(e[24]=l('<p><a href="/json-form/docs-vant/options/components/date-picker.html">查看 DatePicker</a> - <a href="/json-form/docs-vant/options/components/time-picker.html">查看 TimePicker</a> - <a href="/json-form/docs-vant/options/components/date-time-picker-group.html">查看日期时间组合</a></p><h2 id="数字与密码键盘" tabindex="-1">数字与密码键盘 <a class="header-anchor" href="#数字与密码键盘" aria-label="Permalink to “数字与密码键盘”">​</a></h2>',2)),o(a,{source:t(h),"min-height":420,"anchor-id":"examples-keyboards-sfc-source"},null,8,["source"]),e[25]||(e[25]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/components/number-keyboard.html"},"查看 NumberKeyboard"),r(" - "),n("a",{href:"/json-form/docs-vant/options/components/password-input.html"},"查看 PasswordInput")],-1)),e[26]||(e[26]=n("h2",{id:"文件读取与自定义渲染",tabindex:"-1"},[r("文件读取与自定义渲染 "),n("a",{class:"header-anchor",href:"#文件读取与自定义渲染","aria-label":"Permalink to “文件读取与自定义渲染”"},"​")],-1)),e[27]||(e[27]=n("p",null,"方形虚线入口在本地读取最多两张图片, 检查类型和 2MB 大小限制; 会议室资源卡片支持搜索、确认、更换、移除、校验和重置, 不发送上传请求",-1)),o(a,{source:t(b),"anchor-id":"examples-upload-sfc-source"},null,8,["source"]),e[28]||(e[28]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/components/upload.html"},"查看 Upload"),r(" - "),n("a",{href:"/json-form/docs-vant/options/components/custom-render.html"},"查看 CustomRender")],-1)),e[29]||(e[29]=n("h2",{id:"手写签名",tabindex:"-1"},[r("手写签名 "),n("a",{class:"header-anchor",href:"#手写签名","aria-label":"Permalink to “手写签名”"},"​")],-1)),e[30]||(e[30]=n("p",null,"在画布上绘制, 停笔后生成本地图片; 可通过表单重置清空, 不上传签名",-1)),o(a,{source:t(g),"anchor-id":"examples-signature-sfc-source"},null,8,["source"]),e[31]||(e[31]=n("p",null,[n("a",{href:"/json-form/docs-vant/options/components/signature.html"},"查看 Signature")],-1)),e[32]||(e[32]=n("h2",{id:"嵌套与动态分组",tabindex:"-1"},[r("嵌套与动态分组 "),n("a",{class:"header-anchor",href:"#嵌套与动态分组","aria-label":"Permalink to “嵌套与动态分组”"},"​")],-1)),e[33]||(e[33]=n("p",null,"布局组不虚构字段; 动态明细使用稳定 ID, 可添加、删除到空数组再恢复添加, 并通过 Vant 规则校验",-1)),o(a,{source:t(x),"anchor-id":"examples-groups-sfc-source"},null,8,["source"]),e[34]||(e[34]=l('<p><a href="/json-form/docs-vant/options/components/group.html">查看 Group</a> - <a href="/json-form/docs-vant/options/components/cell-group.html">查看 CellGroup</a> - <a href="/json-form/docs-vant/options/components/dynamic-group.html">查看 DynamicGroup</a></p><h2 id="省市区联动" tabindex="-1">省市区联动 <a class="header-anchor" href="#省市区联动" aria-label="Permalink to “省市区联动”">​</a></h2><p>先选省份再选城市和区县, 切换上级会清空下级及详细地址; 延迟加载带请求序号和上级值检查, 快速切换不会被旧响应覆盖; Picker 每一列的值都是数组</p>',3)),o(a,{source:t(V),"min-height":380,"anchor-id":"examples-linked-fields-sfc-source"},null,8,["source"]),e[35]||(e[35]=n("h2",{id:"选择人员后回填整张表单",tabindex:"-1"},[r("选择人员后回填整张表单 "),n("a",{class:"header-anchor",href:"#选择人员后回填整张表单","aria-label":"Permalink to “选择人员后回填整张表单”"},"​")],-1)),e[36]||(e[36]=n("p",null,"人员选填, 不选择也能直接编辑个人信息; 张三查询较慢, 李四较快, 王五首次失败后可重试; 选择、清空或重置会取消旧查询, 请求期间手动编辑的字段不会被回填覆盖",-1)),o(a,{source:t(P),"min-height":380,"anchor-id":"examples-person-autofill-sfc-source"},null,8,["source"]),e[37]||(e[37]=n("h2",{id:"人员资料布局",tabindex:"-1"},[r("人员资料布局 "),n("a",{class:"header-anchor",href:"#人员资料布局","aria-label":"Permalink to “人员资料布局”"},"​")],-1)),e[38]||(e[38]=n("p",null,"左侧姓名、性别、年龄和部门, 右侧虚线加号头像框; 手机号、邮箱和其他信息在下方全宽展示; 无额外分区标题或外框, 窄屏自动上下排列, 头像只在本地预览",-1)),o(a,{source:t(S),"min-height":380,"anchor-id":"examples-profile-sfc-source"},null,8,["source"]),e[39]||(e[39]=n("h2",{id:"继续阅读",tabindex:"-1"},[r("继续阅读 "),n("a",{class:"header-anchor",href:"#继续阅读","aria-label":"Permalink to “继续阅读”"},"​")],-1)),e[40]||(e[40]=n("ul",null,[n("li",null,[n("a",{href:"/json-form/docs-vant/options/guide/implementation.html"},"实现原理")]),n("li",null,[n("a",{href:"/json-form/docs-vant/options/advanced/composables.html"},"进阶组合式 API")])],-1))]))}});export{H as __pageData,L as default};
