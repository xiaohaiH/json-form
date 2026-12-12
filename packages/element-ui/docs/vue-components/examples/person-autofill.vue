<template>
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
                { field: 'phone', t: 'input', label: '手机号', placeholder: '请输入手机号', rules: [{ pattern: /^1[3-9]\d{9}$/, message: '请输入有效手机号', trigger: 'blur' }] },
                {
                    field: 'email',
                    t: 'autocomplete',
                    label: '邮箱',
                    placeholder: '请输入邮箱账号并选择后缀',
                    remoteFilter: true,
                    triggerOnFocus: false,
                    debounce: 0,
                    getOptions: (callback, query, { filterValue = '' }) => callback(this.emailSuggestions(filterValue)),
                    rules: [{ type: 'email', message: '请输入有效邮箱', trigger: ['blur', 'change'] }, { pattern: /^[\w%+-]+(?:\.[\w%+-]+)*@(?:qq|163|gmail|2925|168)\.com$/i, message: '仅支持 qq.com、163.com、gmail.com、2925.com、168.com 邮箱', trigger: ['blur', 'change'] }],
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
            if (!name || extra.length || !/^[\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
            return ['qq.com', '163.com', 'gmail.com', '2925.com', '168.com'].filter((item) => item.startsWith(domain.toLowerCase())).map((item) => ({ value: `${name}@${item}` }));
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
</script>
