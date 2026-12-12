<template>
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
</script>
