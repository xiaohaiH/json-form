import{_ as t}from"./chunks/sfc-playground.vue_vue_type_script_setup_true_lang.JveYagzT.js";import{B as a}from"./chunks/basic-form.XcHzC_Dq.js";import{C as i}from"./chunks/choice-controls.BUTfsfGA.js";import{F as m}from"./chunks/field-controls.bdPHUanX.js";import{F as p}from"./chunks/form-slots.CNZYGSJk.js";import{I as u}from"./chunks/input-assist.C0VjjovA.js";import{N as d}from"./chunks/nested-groups.7JYD1mC-.js";import{Q as c}from"./chunks/quick-start.CxftGr8C.js";import{S as f}from"./chunks/selection-controls.q4ApDa4k.js";import{S as h}from"./chunks/shared-props.BsfF-81v.js";import{S as g}from"./chunks/shared-slots.Cf6ZMBeV.js";import{T as b}from"./chunks/time-and-color-controls.BTP4CxPP.js";import{U as v}from"./chunks/upload-and-render.DfaAL6VA.js";import{c as y,o as k,ah as s,J as r,j as n,k as l,a as o}from"./chunks/framework.DWT2yeo_.js";const x=`<template>
    <div @submit.prevent>
        <HForm ref="form" :model="query" :config="config" label-width="90px" />
        <ElButton type="primary" @click="submit">
            提交
        </ElButton>
        <p role="status">
            {{ message }}
        </p>
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';
import { Button as ElButton } from 'element-ui';

export default {
    components: { ElButton, HForm },
    data() {
        return { query: { province: '', city: '', district: '', address: '' }, cityTask: 0, districtTask: 0, message: '', disposed: false };
    },
    computed: {
        config() {
            return defineOption([
                { field: 'province', t: 'select', label: '省份', placeholder: '请选择省份', options: [{ label: '浙江省', value: 'zhejiang' }, { label: '江苏省', value: 'jiangsu' }], rules: [{ required: true, message: '请选择省份', trigger: 'change' }] },
                {
                    field: 'city',
                    t: 'select',
                    label: '城市',
                    placeholder: this.query.province ? '请选择城市' : '请先选择省份',
                    disabled: !this.query.province,
                    depend: true,
                    dependFields: 'province',
                    optionsDepend: true,
                    getOptions: (callback, query) => this.loadCities(callback, query.province),
                    rules: [{ required: true, message: '请选择城市', trigger: 'change' }],
                },
                {
                    field: 'district',
                    t: 'select',
                    label: '区县',
                    placeholder: this.query.city ? '请选择区县' : '请先选择城市',
                    disabled: !this.query.city,
                    depend: true,
                    dependFields: 'city',
                    optionsDepend: true,
                    getOptions: (callback, query) => this.loadDistricts(callback, query.city),
                    rules: [{ required: true, message: '请选择区县', trigger: 'change' }],
                },
                { field: 'address', t: 'input', label: '详细地址', placeholder: this.query.district ? '请输入详细地址' : '请先选择区县', disabled: !this.query.district, depend: true, dependFields: 'district' },
            ]);
        },
    },
    beforeDestroy() {
        this.disposed = true;
    },
    methods: {
        async loadCities(callback, province) {
            const task = ++this.cityTask;
            const cities = { zhejiang: [{ label: '杭州市', value: 'hangzhou' }, { label: '宁波市', value: 'ningbo' }], jiangsu: [{ label: '南京市', value: 'nanjing' }] };
            await new Promise((resolve) => setTimeout(resolve, 250));
            if (!this.disposed && task === this.cityTask && province === this.query.province) callback(cities[province] || []);
        },
        async loadDistricts(callback, city) {
            const task = ++this.districtTask;
            const districts = { hangzhou: [{ label: '西湖区', value: 'xihu' }], ningbo: [{ label: '鄞州区', value: 'yinzhou' }], nanjing: [{ label: '鼓楼区', value: 'gulou' }] };
            await new Promise((resolve) => setTimeout(resolve, 250));
            if (!this.disposed && task === this.districtTask && city === this.query.city) callback(districts[city] || []);
        },
        async submit() {
            try {
                await this.$refs.form.validate();
                this.message = '校验通过, 不发送请求';
            }
            catch {
                this.message = '请完整选择省、市、区县';
            }
        },
    },
};
<\/script>
`,j=`<template>
    <div @submit.prevent>
        <HForm ref="form" :model="query" :config="config" label-width="90px" />
        <ElButton v-if="canRetry" @click="loadPerson(query.person)">
            重试回填
        </ElButton>
        <ElButton type="primary" @click="submit">
            提交
        </ElButton>
        <ElButton @click="reset">
            重置
        </ElButton>
        <p role="status">
            {{ message }}
        </p>
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';
import { Button as ElButton } from 'element-ui';

export default {
    components: { ElButton, HForm },
    data() {
        return {
            query: { person: '', name: '', department: '', phone: '', email: '' },
            message: '',
            requestId: 0,
            canRetry: false,
            failOnce: true,
            disposed: false,
        };
    },
    computed: {
        config() {
            return defineOption([
                { field: 'person', t: 'select', label: '人员', placeholder: '可选人员, 也可直接填写下方信息', options: [{ label: '张三', value: 'zhang' }, { label: '李四', value: 'li' }, { label: '王五(首次模拟失败)', value: 'wang' }], on: { change: this.loadPerson } },
                { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', rules: [{ required: true, message: '请填写姓名', trigger: 'blur' }] },
                { field: 'department', t: 'input', label: '部门', placeholder: '请输入部门' },
                { field: 'phone', t: 'input', label: '手机号', placeholder: '请输入手机号', rules: [{ pattern: /^1[3-9]\\d{9}$/, message: '请输入有效手机号', trigger: 'blur' }] },
                {
                    field: 'email',
                    t: 'autocomplete',
                    label: '邮箱',
                    placeholder: '请输入邮箱账号并选择后缀',
                    remoteFilter: true,
                    triggerOnFocus: false,
                    debounce: 0,
                    getOptions: (callback, query, { filterValue = '' }) => callback(this.emailSuggestions(filterValue)),
                    rules: [{ type: 'email', message: '请输入有效邮箱', trigger: ['blur', 'change'] }, { pattern: /^[\\w%+-]+(?:\\.[\\w%+-]+)*@(?:qq|163|gmail|2925|168)\\.com$/i, message: '仅支持 qq.com、163.com、gmail.com、2925.com、168.com 邮箱', trigger: ['blur', 'change'] }],
                },
            ]);
        },
    },
    beforeDestroy() {
        this.disposed = true;
        this.requestId++;
    },
    methods: {
        emailSuggestions(value) {
            const [name, domain = '', ...extra] = value.split('@');
            if (!name || extra.length || !/^[\\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
            return ['qq.com', '163.com', 'gmail.com', '2925.com', '168.com'].filter((item) => item.startsWith(domain.toLowerCase())).map((item) => ({ value: \`\${name}@\${item}\` }));
        },
        async loadPerson(person) {
            const request = ++this.requestId;
            this.canRetry = false;
            if (!person) {
                this.message = '已取消回填, 手动填写的内容保留';
                return;
            }
            const baseline = { ...this.query };
            this.message = '正在获取人员资料, 下方字段仍可编辑';
            await new Promise((resolve) => setTimeout(resolve, 500));
            if (this.disposed || request !== this.requestId || person !== this.query.person) return;
            if (person === 'wang' && this.failOnce) {
                this.failOnce = false;
                this.canRetry = true;
                this.message = '模拟请求失败, 可重试或继续手动填写';
                return;
            }
            const profiles = {
                zhang: { name: '张三', department: '研发部', phone: '13800138000', email: 'zhang@qq.com' },
                li: { name: '李四', department: '运营部', phone: '13900139000', email: 'li@163.com' },
                wang: { name: '王五', department: '设计部', phone: '13700137000', email: 'wang@gmail.com' },
            };
            Object.entries(profiles[person]).forEach(([key, value]) => {
                if (this.query[key] === baseline[key]) this.$set(this.query, key, value);
            });
            this.message = '回填完成, 请求期间手动修改的字段未被覆盖';
        },
        async submit() {
            try {
                await this.$refs.form.validate();
                this.message = '校验通过, 不发送请求';
            }
            catch {
                this.message = '请修正姓名、手机号或邮箱';
            }
        },
        reset() {
            this.requestId++;
            this.canRetry = false;
            this.$refs.form.reset();
            this.$nextTick(() => this.$refs.form.clearValidate());
            this.message = '';
        },
    },
};
<\/script>
`,q=`<template>
    <div class="person-profile" @submit.prevent>
        <HForm ref="form" :model="query" :config="config" label-width="80px" />
        <ElButton type="primary" @click="submit">
            提交
        </ElButton>
        <ElButton @click="reset">
            重置
        </ElButton>
        <p role="status">
            {{ message }}
        </p>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';
import { Button as ElButton } from 'element-ui';

const Avatar = {
    props: ['plain'],
    data() {
        return { objectUrl: '', error: '' };
    },
    watch: {
        'plain.checked.value': function (value) {
            if (this.objectUrl && value !== this.objectUrl) {
                URL.revokeObjectURL(this.objectUrl);
                this.objectUrl = '';
            }
        },
    },
    beforeDestroy() {
        if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
    },
    methods: {
        choose(event) {
            const file = event.target.files[0];
            event.target.value = '';
            if (!file) return;
            if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
                this.error = '请选择 2 MB 以内的 JPG、PNG 或 WebP 图片';
                return;
            }
            if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
            this.objectUrl = URL.createObjectURL(file);
            this.plain.change(this.objectUrl);
            this.error = '';
        },
    },
    render(h) {
        return h('div', { class: 'profile-avatar-control' }, [
            h('input', { ref: 'file', class: 'profile-avatar-input', attrs: { type: 'file', accept: 'image/jpeg,image/png,image/webp' }, on: { change: this.choose } }),
            h('button', { class: 'profile-avatar', attrs: { 'type': 'button', 'aria-label': '选择头像' }, on: { click: () => this.$refs.file.click() } }, this.plain.checked.value ? [h('img', { attrs: { src: this.plain.checked.value, alt: '头像预览' } })] : [h('span', { class: 'profile-avatar-plus', attrs: { 'aria-hidden': 'true' } }, '+')]),
            this.error ? h('small', { attrs: { role: 'alert' } }, this.error) : null,
        ]);
    },
};

export default {
    components: { ElButton, HForm },
    data() {
        return { query: { name: '', gender: '', age: undefined, department: '', avatar: '', phone: '', email: '', address: '', remark: '' }, message: '' };
    },
    computed: {
        config() {
            return defineOption([
                {
                    t: 'group',
                    class: 'profile-personal',
                    config: [
                        { t: 'group', class: 'profile-fields', config: [
                            { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', rules: [{ required: true, message: '请填写姓名', trigger: 'blur' }] },
                            { field: 'gender', t: 'select', label: '性别', placeholder: '请选择性别', options: [{ label: '男', value: 'male' }, { label: '女', value: 'female' }, { label: '其他', value: 'other' }] },
                            { field: 'age', t: 'input-number', label: '年龄', placeholder: '请输入年龄', min: 0, max: 120, controlsPosition: 'right' },
                            { field: 'department', t: 'select', label: '部门', placeholder: '请选择部门', options: [{ label: '研发部', value: 'dev' }, { label: '运营部', value: 'ops' }] },
                        ] },
                        { field: 'avatar', t: 'custom-render', renderFormItem: false, render: Avatar },
                    ],
                },
                { field: 'phone', t: 'input', label: '手机号', placeholder: '请输入手机号', rules: [{ pattern: /^1[3-9]\\d{9}$/, message: '请输入有效手机号', trigger: 'blur' }] },
                {
                    field: 'email',
                    t: 'autocomplete',
                    label: '邮箱',
                    placeholder: '请输入邮箱账号并选择后缀',
                    remoteFilter: true,
                    triggerOnFocus: false,
                    debounce: 0,
                    getOptions: (callback, query, { filterValue = '' }) => callback(this.emailSuggestions(filterValue)),
                    rules: [{ type: 'email', message: '请输入有效邮箱', trigger: ['blur', 'change'] }, { pattern: /^[\\w%+-]+(?:\\.[\\w%+-]+)*@(?:qq|163|gmail|2925|168)\\.com$/i, message: '仅支持 qq.com、163.com、gmail.com、2925.com、168.com 邮箱', trigger: ['blur', 'change'] }],
                },
                { field: 'address', t: 'input', label: '地址', placeholder: '请输入地址' },
                { field: 'remark', t: 'input', label: '备注', type: 'textarea', placeholder: '请输入备注' },
            ]);
        },
    },
    methods: {
        emailSuggestions(value) {
            const [name, domain = '', ...extra] = value.split('@');
            if (!name || extra.length || !/^[\\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
            return ['qq.com', '163.com', 'gmail.com', '2925.com', '168.com'].filter((item) => item.startsWith(domain.toLowerCase())).map((item) => ({ value: \`\${name}@\${item}\` }));
        },
        async submit() {
            try {
                await this.$refs.form.validate();
                this.message = '校验通过, 头像仅在本地预览, 不发送请求';
            }
            catch {
                this.message = '请修正表单中的错误';
            }
        },
        reset() {
            this.$refs.form.reset();
            this.$nextTick(() => this.$refs.form.clearValidate());
            this.message = '';
        },
    },
};
<\/script>

<style>
.person-profile .profile-personal {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 150px;
    gap: 24px;
    margin-bottom: 22px;
}
.person-profile .profile-fields .el-form-item:last-child {
    margin-bottom: 0;
}
.person-profile .el-select,
.person-profile .el-autocomplete,
.person-profile .el-input-number {
    width: 100%;
}
.profile-avatar-control {
    min-height: 150px;
    position: relative;
}
.profile-avatar {
    width: 100%;
    height: 100%;
    min-height: 150px;
    padding: 0;
    overflow: hidden;
    border: 1px dashed #c0c4cc;
    background: transparent;
    cursor: pointer;
}
.profile-avatar img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.profile-avatar-plus {
    color: #909399;
    font-size: 36px;
}
.profile-avatar-input {
    display: none;
}
.profile-avatar-control small {
    position: absolute;
    right: 0;
    bottom: 0;
    color: #f56c6c;
    background: white;
}
@media (max-width: 540px) {
    .person-profile .profile-personal {
        grid-template-columns: minmax(0, 1fr);
    }
    .profile-avatar-control {
        width: 150px;
        height: 150px;
        margin-left: 80px;
    }
}
</style>
`,L=JSON.parse('{"title":"示例","description":"","frontmatter":{},"headers":[],"relativePath":"examples/index.md","filePath":"examples/index.md"}'),P={name:"examples/index.md"},N=Object.assign(P,{setup(S){return(w,e)=>(k(),y("div",null,[e[0]||(e[0]=s('<h1 id="示例" tabindex="-1">示例 <a class="header-anchor" href="#示例" aria-label="Permalink to “示例”">​</a></h1><p>这里汇总本站全部 Vue 2.7 SFC 示例; 代码与组件页共用同一份源文件, 可以直接编辑、预览和重置; 示例不发送业务请求</p><p>在线编辑器支持 JavaScript、普通 <code>&lt;script&gt;</code> 和 <code>export default</code>; 不支持 TypeScript、JSX、<code>&lt;script setup&gt;</code>、外部样式或 <code>scoped</code>; 预览在独立 iframe 中运行, Vue 2 不参与文档宿主的 Vue 3 渲染; 第一次打开需要联网加载 Vue 2、Element UI 与 vue-demi</p><h2 id="基础表单" tabindex="-1">基础表单 <a class="header-anchor" href="#基础表单" aria-label="Permalink to “基础表单”">​</a></h2><p>使用 <code>:model</code> 传入已声明字段的响应式对象, 不使用 Vue 3 的 <code>v-model:model</code></p>',5)),r(t,{source:l(a),"anchor-id":"examples-basic-form-sfc-source"},null,8,["source"]),e[1]||(e[1]=n("p",null,[n("a",{href:"/json-form/docs-el/options/guide/introduction.html"},"查看简介")],-1)),e[2]||(e[2]=n("h2",{id:"提交、校验与重置",tabindex:"-1"},[o("提交、校验与重置 "),n("a",{class:"header-anchor",href:"#提交、校验与重置","aria-label":"Permalink to “提交、校验与重置”"},"​")],-1)),e[3]||(e[3]=n("p",null,"尝试直接提交, 再补全姓名和部门; 校验通过后仅展示状态, 重置通过 HForm 的公开方法完成",-1)),r(t,{source:l(c),"anchor-id":"examples-quick-start-sfc-source"},null,8,["source"]),e[4]||(e[4]=n("p",null,[n("a",{href:"/json-form/docs-el/options/guide/quick-start.html"},"查看快速上手")],-1)),e[5]||(e[5]=n("h2",{id:"表单插槽",tabindex:"-1"},[o("表单插槽 "),n("a",{class:"header-anchor",href:"#表单插槽","aria-label":"Permalink to “表单插槽”"},"​")],-1)),e[6]||(e[6]=n("p",null,"通过前置插槽说明用途, 在默认插槽添加查询和重置按钮",-1)),r(t,{source:l(p),"anchor-id":"examples-form-slots-sfc-source"},null,8,["source"]),e[7]||(e[7]=n("p",null,[n("a",{href:"/json-form/docs-el/options/guide/form.html"},"查看 HForm")],-1)),e[8]||(e[8]=n("h2",{id:"通用字段属性-props",tabindex:"-1"},[o("通用字段属性 (Props) "),n("a",{class:"header-anchor",href:"#通用字段属性-props","aria-label":"Permalink to “通用字段属性 (Props)”"},"​")],-1)),e[9]||(e[9]=n("p",null,"默认值、计算配置、禁用状态和条件显示; 切换部门后观察备注字段",-1)),r(t,{source:l(h),"anchor-id":"examples-shared-props-sfc-source"},null,8,["source"]),e[10]||(e[10]=n("p",null,[n("a",{href:"/json-form/docs-el/options/shares/share-props.html"},"查看通用字段属性 (Props)")],-1)),e[11]||(e[11]=n("h2",{id:"字段插槽与透传插槽",tabindex:"-1"},[o("字段插槽与透传插槽 "),n("a",{class:"header-anchor",href:"#字段插槽与透传插槽","aria-label":"Permalink to “字段插槽与透传插槽”"},"​")],-1)),e[12]||(e[12]=n("p",null,[n("code",null,"slots"),o(" 扩展字段, "),n("code",null,"itemSlots"),o(" 透传 Element UI 插槽; 替换默认输入时需主动同步值")],-1)),r(t,{source:l(g),"anchor-id":"examples-shared-slots-sfc-source"},null,8,["source"]),e[13]||(e[13]=n("p",null,[n("a",{href:"/json-form/docs-el/options/shares/share-slots.html"},"查看通用字段插槽 (Slots)")],-1)),e[14]||(e[14]=n("h2",{id:"文本与数字",tabindex:"-1"},[o("文本与数字 "),n("a",{class:"header-anchor",href:"#文本与数字","aria-label":"Permalink to “文本与数字”"},"​")],-1)),r(t,{source:l(m),"anchor-id":"examples-field-controls-sfc-source"},null,8,["source"]),e[15]||(e[15]=n("p",null,[n("a",{href:"/json-form/docs-el/options/components/input.html"},"Input"),o(" - "),n("a",{href:"/json-form/docs-el/options/components/input-number.html"},"InputNumber")],-1)),e[16]||(e[16]=n("h2",{id:"自动补全",tabindex:"-1"},[o("自动补全 "),n("a",{class:"header-anchor",href:"#自动补全","aria-label":"Permalink to “自动补全”"},"​")],-1)),e[17]||(e[17]=n("p",null,"输入姓名片段筛选建议, 选择候选后同步字段值",-1)),r(t,{source:l(u),"anchor-id":"examples-input-assist-sfc-source"},null,8,["source"]),e[18]||(e[18]=n("p",null,[n("a",{href:"/json-form/docs-el/options/components/autocomplete.html"},"Autocomplete")],-1)),e[19]||(e[19]=n("h2",{id:"选择与数值",tabindex:"-1"},[o("选择与数值 "),n("a",{class:"header-anchor",href:"#选择与数值","aria-label":"Permalink to “选择与数值”"},"​")],-1)),e[20]||(e[20]=n("p",null,[o("复选、单选、开关、评分和滑块; Element UI 单选项使用 "),n("code",null,"label"),o(" 表示选中值, 不照搬 ElementPlus 的 "),n("code",null,"value")],-1)),r(t,{source:l(i),"anchor-id":"examples-choice-controls-sfc-source"},null,8,["source"]),e[21]||(e[21]=s('<p><a href="/json-form/docs-el/options/components/checkbox.html">Checkbox</a> - <a href="/json-form/docs-el/options/components/checkbox-group.html">CheckboxGroup</a> - <a href="/json-form/docs-el/options/components/radio.html">Radio</a> - <a href="/json-form/docs-el/options/components/radio-group.html">RadioGroup</a> - <a href="/json-form/docs-el/options/components/switch.html">Switch</a> - <a href="/json-form/docs-el/options/components/rate.html">Rate</a> - <a href="/json-form/docs-el/options/components/slider.html">Slider</a></p><h2 id="下拉与级联" tabindex="-1">下拉与级联 <a class="header-anchor" href="#下拉与级联" aria-label="Permalink to “下拉与级联”">​</a></h2>',2)),r(t,{source:l(f),"anchor-id":"examples-selection-controls-sfc-source"},null,8,["source"]),e[22]||(e[22]=n("p",null,[n("a",{href:"/json-form/docs-el/options/components/select.html"},"Select"),o(" - "),n("a",{href:"/json-form/docs-el/options/components/cascader.html"},"Cascader")],-1)),e[23]||(e[23]=n("h2",{id:"日期、时间与颜色",tabindex:"-1"},[o("日期、时间与颜色 "),n("a",{class:"header-anchor",href:"#日期、时间与颜色","aria-label":"Permalink to “日期、时间与颜色”"},"​")],-1)),e[24]||(e[24]=n("p",null,[o("日期使用 Element UI 的 "),n("code",null,"yyyy-MM-dd"),o(", 不是 ElementPlus 的 "),n("code",null,"YYYY-MM-DD")],-1)),r(t,{source:l(b),"anchor-id":"examples-time-and-color-controls-sfc-source"},null,8,["source"]),e[25]||(e[25]=s('<p><a href="/json-form/docs-el/options/components/date-picker.html">DatePicker</a> - <a href="/json-form/docs-el/options/components/time-picker.html">TimePicker</a> - <a href="/json-form/docs-el/options/components/color-picker.html">ColorPicker</a></p><h2 id="上传与自定义渲染" tabindex="-1">上传与自定义渲染 <a class="header-anchor" href="#上传与自定义渲染" aria-label="Permalink to “上传与自定义渲染”">​</a></h2><p>方形虚线入口选择图片并预览; 会议室资源卡片支持搜索、确认、更换、移除、校验和重置, 展示对象字段的完整交互</p>',3)),r(t,{source:l(v),"anchor-id":"examples-upload-and-render-sfc-source"},null,8,["source"]),e[26]||(e[26]=n("p",null,[n("a",{href:"/json-form/docs-el/options/components/upload.html"},"Upload"),o(" - "),n("a",{href:"/json-form/docs-el/options/components/custom-render.html"},"CustomRender")],-1)),e[27]||(e[27]=n("h2",{id:"嵌套与动态分组",tabindex:"-1"},[o("嵌套与动态分组 "),n("a",{class:"header-anchor",href:"#嵌套与动态分组","aria-label":"Permalink to “嵌套与动态分组”"},"​")],-1)),e[28]||(e[28]=n("p",null,[o("先调用 "),n("code",null,"registerComponent('dynamic-group', HDynamicGroup)"),o(" 注册动态分组; 添加两行、填写商品名称并删除一行, 观察剩余值和稳定 "),n("code",null,"id"),o("; 动态分组不是新增字段类型的自动注册入口")],-1)),r(t,{source:l(d),"anchor-id":"examples-nested-groups-sfc-source"},null,8,["source"]),e[29]||(e[29]=n("p",null,[n("a",{href:"/json-form/docs-el/options/components/group.html"},"Group"),o(" - "),n("a",{href:"/json-form/docs-el/options/components/dynamic-group.html"},"DynamicGroup")],-1)),e[30]||(e[30]=n("h2",{id:"省市区联动",tabindex:"-1"},[o("省市区联动 "),n("a",{class:"header-anchor",href:"#省市区联动","aria-label":"Permalink to “省市区联动”"},"​")],-1)),e[31]||(e[31]=n("p",null,"选择省份后模拟异步加载城市, 选择城市后加载区县; 切换或清空上级会清空失效下级, 未满足前置条件时禁用下级; 快速切换不会回填旧请求的结果",-1)),r(t,{source:l(x),"anchor-id":"examples-linked-fields-sfc-source"},null,8,["source"]),e[32]||(e[32]=n("h2",{id:"选择人员后回填整张表单",tabindex:"-1"},[o("选择人员后回填整张表单 "),n("a",{class:"header-anchor",href:"#选择人员后回填整张表单","aria-label":"Permalink to “选择人员后回填整张表单”"},"​")],-1)),e[33]||(e[33]=n("p",null,"人员为选填项, 可以直接填写个人信息; 选择后模拟请求, 请求期间字段仍可编辑, 已手动修改的字段不会被覆盖; 王五首次请求失败, 可点击重试; 清空人员取消回填但保留手填值",-1)),r(t,{source:l(j),"anchor-id":"examples-person-autofill-sfc-source"},null,8,["source"]),e[34]||(e[34]=n("h2",{id:"人员资料布局",tabindex:"-1"},[o("人员资料布局 "),n("a",{class:"header-anchor",href:"#人员资料布局","aria-label":"Permalink to “人员资料布局”"},"​")],-1)),e[35]||(e[35]=n("p",null,"左侧姓名、性别、年龄和部门, 右侧虚线加号头像框底部与部门对齐; 手机号、邮箱及其余字段在下方占整行; 无外框、分区标题或分隔线; 窄屏自动换行, 头像仅本地预览",-1)),r(t,{source:l(q),"anchor-id":"examples-person-profile-layout-sfc-source"},null,8,["source"]),e[36]||(e[36]=n("h2",{id:"进阶入口",tabindex:"-1"},[o("进阶入口 "),n("a",{class:"header-anchor",href:"#进阶入口","aria-label":"Permalink to “进阶入口”"},"​")],-1)),e[37]||(e[37]=n("ul",null,[n("li",null,[n("a",{href:"/json-form/docs-el/options/guide/implementation.html"},"实现原理"),o(": 配置、字段状态、校验与查询数据之间的关系")]),n("li",null,[n("a",{href:"/json-form/docs-el/options/advanced/composables.html"},"组合式 API"),o(": 为自定义字段或 UI 适配器复用核心能力")])],-1))]))}});export{L as __pageData,N as default};
