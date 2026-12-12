<template>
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
                { field: 'address', t: 'input', label: '地址', placeholder: '请输入地址' },
                { field: 'remark', t: 'input', label: '备注', type: 'textarea', placeholder: '请输入备注' },
            ]);
        },
    },
    methods: {
        emailSuggestions(value) {
            const [name, domain = '', ...extra] = value.split('@');
            if (!name || extra.length || !/^[\w.%+-]+$/.test(name) || name.startsWith('.') || name.endsWith('.') || name.includes('..')) return [];
            return ['qq.com', '163.com', 'gmail.com', '2925.com', '168.com'].filter((item) => item.startsWith(domain.toLowerCase())).map((item) => ({ value: `${name}@${item}` }));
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
</script>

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
