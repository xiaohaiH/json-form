const n=`<template>
    <div class="resource-demo space-y-4">
        <HForm ref="form" :model="formData" :config="config" :disabled="disabled" :readonly="readonly" label-width="80px" @submit.prevent="submit" />
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex gap-2">
                <ElButton :disabled="disabled || readonly" @click="reset">
                    重置
                </ElButton>
                <ElButton type="primary" :disabled="disabled || readonly" @click="submit">
                    校验选择
                </ElButton>
            </div>
            <div class="flex gap-3 text-xs text-[var(--vp-c-text-2)]">
                <label class="flex cursor-pointer items-center gap-1"><input v-model="readonly" type="checkbox">只读</label>
                <label class="flex cursor-pointer items-center gap-1"><input v-model="disabled" type="checkbox">禁用</label>
            </div>
        </div>
        <p v-if="result" role="status" class="m-0 text-sm text-[var(--vp-c-text-2)]">
            {{ result }}
        </p>
        <details class="resource-data rounded-2 bg-[var(--vp-c-bg-soft)] px-3 py-2">
            <summary class="cursor-pointer text-sm text-[var(--vp-c-text-2)]">
                查看表单数据
            </summary>
            <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
        </details>
        <ElDialog :visible="pickerOpen" title="选择会议室" custom-class="room-dialog" width="560px" append-to-body :close-on-click-modal="false" @update:visible="pickerOpen = $event" @opened="focusSearch">
            <div class="space-y-3">
                <p class="m-0 text-xs leading-5 text-[var(--vp-c-text-2)]">
                    按名称、位置或设施搜索, 确认后才更新表单
                </p>
                <ElInput ref="search" v-model="keyword" aria-label="搜索会议室" placeholder="搜索名称、位置或设施" clearable />
                <div role="radiogroup" aria-label="会议室列表" class="max-h-60 overflow-auto space-y-2">
                    <label v-for="room in filteredRooms" :key="room.id" class="flex cursor-pointer items-start gap-3 border border-solid rounded-lg p-3 transition-colors" :class="draftId === room.id ? 'border-[var(--vp-c-brand-1)] bg-[var(--vp-c-brand-soft)]' : 'border-[var(--vp-c-divider)] hover:bg-[var(--vp-c-bg-soft)]'">
                        <input v-model="draftId" type="radio" name="meeting-room" :value="room.id" :disabled="pickerLocked" class="mt-1 shrink-0 accent-[var(--vp-c-brand-1)]">
                        <span class="min-w-0 flex-1">
                            <strong class="block text-sm font-medium text-[var(--vp-c-text-1)]">{{ room.name }}</strong>
                            <span class="mt-1 block text-xs leading-5 text-[var(--vp-c-text-2)]">{{ room.location }}</span>
                            <span class="block text-xs leading-5 text-[var(--vp-c-text-2)]">{{ room.capacity }} 人 · {{ room.features.join(' / ') }}</span>
                        </span>
                    </label>
                    <p v-if="!filteredRooms.length" role="status" class="m-0 py-8 text-center text-sm text-[var(--vp-c-text-2)]">
                        未找到会议室, 请更换关键词
                    </p>
                </div>
            </div>
            <template #footer>
                <ElButton @click="pickerOpen = false">
                    取消
                </ElButton>
                <ElButton type="primary" :disabled="!draftId || pickerLocked" @click="confirmRoom">
                    确认选择
                </ElButton>
            </template>
        </ElDialog>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';
import { Button as ElButton, Dialog as ElDialog, Input as ElInput } from 'element-ui';

// 静态候选资源与其他文档站一致, 不发起预订或上传请求
const rooms = [
    { id: 'room-a301', name: 'A301 会议室', location: '科技园 A 座 · 3 楼', capacity: 12, features: ['视频会议', '投影'] },
    { id: 'room-b201', name: 'B201 讨论室', location: '科技园 B 座 · 2 楼', capacity: 6, features: ['白板', '显示屏'] },
    { id: 'room-c501', name: 'C501 培训室', location: '科技园 C 座 · 5 楼', capacity: 24, features: ['视频会议', '音响'] },
];
export default {
    components: { ElButton, ElDialog, ElInput, HForm },
    data() {
        // 保留已绑定的方法, 让字段渲染对象调用外层选择面板
        const vm = { openPicker: this.openPicker, removeRoom: this.removeRoom };
        return {
            rooms,
            formData: { files: [], room: null },
            disabled: false,
            readonly: false,
            result: '',
            pickerOpen: false,
            keyword: '',
            draftId: '',
            config: defineOption([
                {
                    field: 'files',
                    t: 'upload',
                    label: '图片',
                    action: '#',
                    autoUpload: false,
                    accept: 'image/*',
                    listType: 'picture-card',
                    initialValue: [],
                    itemSlots: { default: { render: (h) => h('span', { class: 'upload-plus', attrs: { 'role': 'img', 'aria-label': '选择图片' } }, '+') } },
                },
                {
                    field: 'room',
                    t: 'custom-render',
                    label: '会议室',
                    initialValue: null,
                    rules: [{ type: 'object', required: true, message: '请选择会议室', trigger: 'change' }],
                    // Vue 2 使用组件选项对象接收 plain, 不直接修改对象字段
                    render: {
                        props: ['plain'],
                        render(h) {
                            const room = this.plain.checked.value;
                            const locked = this.plain.globalDisabled.value || this.plain.globalReadonly.value;
                            if (!room) {
                                return h('button', {
                                    class: 'resource-empty',
                                    attrs: { type: 'button', disabled: locked },
                                    on: { click: () => vm.openPicker(this.plain) },
                                }, [h('span', { class: 'resource-icon', attrs: { 'aria-hidden': 'true' } }, '▦'), h('span', [h('strong', '选择会议室'), h('small', '查看位置、人数与设施')])]);
                            }
                            return h('div', { class: 'resource-card' }, [
                                h('div', { class: 'resource-summary' }, [
                                    h('span', { class: 'resource-icon', attrs: { 'aria-hidden': 'true' } }, '▦'),
                                    h('div', { class: 'resource-info' }, [h('strong', room.name), h('small', room.location), h('small', \`\${room.capacity} 人 · \${room.features.join(' / ')}\`)]),
                                ]),
                                h('div', { class: 'resource-actions' }, [
                                    h('button', { attrs: { type: 'button', disabled: locked }, on: { click: () => vm.openPicker(this.plain) } }, '更换'),
                                    h('button', { attrs: { type: 'button', disabled: locked }, on: { click: () => vm.removeRoom(this.plain) } }, '移除'),
                                ]),
                            ]);
                        },
                    },
                },
            ]),
        };
    },
    computed: {
        filteredRooms() {
            const text = this.keyword.trim().toLowerCase();
            return this.rooms.filter((room) => \`\${room.name} \${room.location} \${room.features.join(' ')}\`.toLowerCase().includes(text));
        },
        pickerLocked() {
            const plain = this._resourcePlain;
            return !this.pickerOpen || !plain || plain.globalDisabled.value || plain.globalReadonly.value;
        },
    },
    watch: {
        keyword() { this.draftId = ''; },
        pickerLocked(locked) { if (locked) this.pickerOpen = false; },
    },
    methods: {
        openPicker(plain) {
            if (plain.globalDisabled.value || plain.globalReadonly.value) return;
            // 避免将包含 Ref 的字段上下文放进 Vue 2 深层响应式数据
            this._resourcePlain = plain;
            this.keyword = '';
            this.$nextTick(() => {
                this.draftId = plain.checked.value?.id || '';
                this.pickerOpen = true;
            });
        },
        focusSearch() { this.$refs.search.focus(); },
        confirmRoom() {
            if (this.pickerLocked) return;
            const room = this.rooms.find((item) => item.id === this.draftId);
            if (!room) return;
            this._resourcePlain.change({ ...room, features: [...room.features] });
            this.pickerOpen = false;
            this.result = '';
            this.$nextTick(() => this.$refs.form.clearValidate('room'));
        },
        removeRoom(plain) {
            if (plain.globalDisabled.value || plain.globalReadonly.value) return;
            plain.change(null);
            this.result = '';
            this.$nextTick(() => this.$refs.form.validateField('room', () => {}));
        },
        async submit() {
            if (this.disabled || this.readonly) return;
            try {
                await this.$refs.form.validate();
                this.result = \`校验通过, 已选择 \${this.formData.room.name}\`;
            }
            catch { this.result = '请选择会议室后再校验'; }
        },
        reset() {
            if (this.disabled || this.readonly) return;
            this.pickerOpen = false;
            this.$refs.form.reset();
            this.result = '';
            this.$nextTick(() => this.$refs.form.clearValidate());
        },
    },
};
<\/script>

<style>
.resource-demo .el-upload--picture-card,
.resource-demo .el-upload-list--picture-card .el-upload-list__item {
    width: 104px;
    height: 104px;
    border-radius: 8px;
}
.resource-demo .el-upload--picture-card {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px dashed var(--vp-c-text-3);
    background: transparent;
    line-height: 1;
}
.resource-demo .el-upload--picture-card:hover {
    border-color: var(--vp-c-brand-1);
}
.upload-plus {
    color: var(--vp-c-text-3);
    font-size: 30px;
    font-weight: 300;
}
.resource-empty,
.resource-card {
    box-sizing: border-box;
    width: 100%;
    border: 1px solid var(--vp-c-divider);
    border-radius: 10px;
    padding: 12px;
    background: var(--vp-c-bg-soft);
    color: var(--vp-c-text-1);
    line-height: 1.6;
}
.resource-empty {
    display: flex;
    min-height: 96px;
    align-items: center;
    gap: 12px;
    border-style: dashed;
    text-align: left;
    cursor: pointer;
}
.resource-empty:hover:not(:disabled) {
    border-color: var(--vp-c-brand-1);
}
.resource-summary {
    display: flex;
    align-items: flex-start;
    gap: 12px;
}
.resource-icon {
    display: flex;
    width: 40px;
    height: 40px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: var(--vp-c-brand-soft);
    color: var(--vp-c-brand-1);
    font-size: 26px;
}
.resource-info {
    min-width: 0;
}
.resource-empty strong,
.resource-info strong {
    display: block;
    font-size: 14px;
    font-weight: 600;
}
.resource-empty small,
.resource-info small {
    display: block;
    margin-top: 2px;
    color: var(--vp-c-text-2);
    font-size: 12px;
    overflow-wrap: anywhere;
}
.resource-actions {
    display: flex;
    justify-content: flex-end;
    gap: 16px;
    margin-top: 8px;
}
.resource-actions button {
    border: 0;
    padding: 2px 0;
    background: transparent;
    color: var(--vp-c-brand-1);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
}
.resource-actions button:last-child {
    color: var(--vp-c-danger-1);
}
.resource-actions button:hover:not(:disabled) {
    text-decoration: underline;
}
.resource-actions button:disabled,
.resource-empty:disabled {
    cursor: not-allowed;
    opacity: 0.55;
}
.resource-actions button:focus-visible,
.resource-empty:focus-visible {
    outline: 2px solid var(--vp-c-brand-1);
    outline-offset: 2px;
}
.resource-data pre {
    border: 0 !important;
    padding: 0 !important;
}
/* 固定标题和操作区, 仅候选列表滚动 */
.room-dialog {
    box-sizing: border-box;
    display: flex;
    max-width: calc(100% - 32px);
    max-height: calc(100vh - 32px);
    flex-direction: column;
    margin: 16px auto !important;
    overflow: hidden;
    border-radius: 12px;
}
.room-dialog .el-dialog__header,
.room-dialog .el-dialog__footer {
    flex-shrink: 0;
}
.room-dialog .el-dialog__body {
    display: flex;
    min-height: 0;
    flex-direction: column;
    overflow: hidden;
    padding: 12px 20px;
}
.room-dialog .el-dialog__body > div {
    display: flex;
    min-height: 0;
    flex-direction: column;
}
.room-dialog .el-input {
    flex-shrink: 0;
}
.room-dialog [role='radiogroup'] {
    min-height: 0;
    overflow: auto;
}
</style>
`;export{n as U};
