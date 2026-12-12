const n=`<template>
    <div class="resource-demo space-y-4">
        <VanCellGroup inset>
            <HForm ref="formRef" :model="model" :config="config" :disabled="disabled" :readonly="readonly" @submit.prevent="submit" />
        </VanCellGroup>
        <p role="status" class="m-0 px-1 text-xs leading-5 text-[var(--van-text-color-2)]">
            {{ uploadMessage }}
        </p>
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex gap-2">
                <VanButton size="small" native-type="button" :disabled="disabled || readonly" @click="reset">
                    重置
                </VanButton>
                <VanButton size="small" native-type="button" type="primary" :disabled="disabled || readonly" @click="submit">
                    校验选择
                </VanButton>
            </div>
            <div class="flex gap-3 text-xs text-[var(--van-text-color-2)]">
                <label class="flex items-center gap-1"><input v-model="readonly" type="checkbox">只读</label>
                <label class="flex items-center gap-1"><input v-model="disabled" type="checkbox">禁用</label>
            </div>
        </div>
        <p v-if="result" role="status" class="m-0 text-sm text-[var(--van-text-color-2)]">
            {{ result }}
        </p>
        <details class="rounded-2 bg-[var(--van-background-2)] px-3 py-2">
            <summary class="cursor-pointer text-sm text-[var(--van-text-color-2)]">
                查看表单数据
            </summary>
            <pre class="m-0 mt-3 overflow-auto text-xs leading-6 text-[var(--van-text-color)]">{{ JSON.stringify({ files: model.files.map((item) => ({ name: item.file?.name })), room: model.room }, null, 2) }}</pre>
        </details>
        <VanPopup v-model:show="pickerOpen" position="bottom" round closeable teleport="body" class="room-picker" aria-labelledby="room-picker-title" :close-on-click-overlay="false" @opened="searchRef?.focus()" @keydown.esc.stop="pickerOpen = false">
            <header class="room-picker-header">
                <h3 id="room-picker-title">
                    选择会议室
                </h3>
                <p>按名称、位置或设施搜索, 确认后才更新表单</p>
            </header>
            <VanSearch ref="searchRef" v-model="keyword" aria-label="搜索会议室" placeholder="搜索名称、位置或设施" />
            <div role="radiogroup" aria-label="会议室列表" class="room-options">
                <label v-for="room in filteredRooms" :key="room.id" class="room-option" :class="{ 'is-selected': draftId === room.id }">
                    <input v-model="draftId" type="radio" name="meeting-room" :value="room.id" :disabled="pickerLocked">
                    <span>
                        <strong>{{ room.name }}</strong>
                        <small>{{ room.location }}</small>
                        <small>{{ room.capacity }} 人 · {{ room.features.join(' / ') }}</small>
                    </span>
                </label>
                <p v-if="!filteredRooms.length" role="status" class="room-no-results">
                    未找到会议室, 请更换关键词
                </p>
            </div>
            <footer class="room-picker-footer">
                <VanButton size="small" native-type="button" @click="pickerOpen = false">
                    取消
                </VanButton>
                <VanButton size="small" native-type="button" type="primary" :disabled="!draftId || pickerLocked" @click="confirmRoom">
                    确认选择
                </VanButton>
            </footer>
        </VanPopup>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { Button as VanButton, CellGroup as VanCellGroup, Popup as VanPopup, Search as VanSearch } from 'vant';
import { computed, h, nextTick, reactive, ref, shallowRef, watch } from 'vue';

// 与桌面文档使用相同资源数据, 字段保存可提交的对象结构
const rooms = [
    { id: 'room-a301', name: 'A301 会议室', location: '科技园 A 座 · 3 楼', capacity: 12, features: ['视频会议', '投影'] },
    { id: 'room-b201', name: 'B201 讨论室', location: '科技园 B 座 · 2 楼', capacity: 6, features: ['白板', '显示屏'] },
    { id: 'room-c501', name: 'C501 培训室', location: '科技园 C 座 · 5 楼', capacity: 24, features: ['视频会议', '音响'] },
];
const model = reactive({ files: [], room: null });
const formRef = ref();
const searchRef = ref();
const disabled = ref(false);
const readonly = ref(false);
const result = ref('');
const uploadMessage = ref('图片仅在本地预览, 不发送上传请求');
const pickerOpen = ref(false);
const keyword = ref('');
const draftId = ref('');
const editing = shallowRef();
const pickerLocked = computed(() => !editing.value || editing.value.globalDisabled.value || editing.value.globalReadonly.value);
const filteredRooms = computed(() => {
    const text = keyword.value.trim().toLowerCase();
    return rooms.filter((room) => \`\${room.name} \${room.location} \${room.features.join(' ')}\`.toLowerCase().includes(text));
});
watch(keyword, () => {
    draftId.value = '';
});
watch(pickerLocked, (locked) => {
    if (locked) pickerOpen.value = false;
});
function openPicker(plain) {
    if (plain.globalDisabled.value || plain.globalReadonly.value) return;
    editing.value = plain;
    keyword.value = '';
    nextTick(() => {
        draftId.value = plain.checked.value?.id || '';
        pickerOpen.value = true;
    });
}
function confirmRoom() {
    if (pickerLocked.value) return;
    const room = rooms.find((item) => item.id === draftId.value);
    if (!room) return;
    editing.value.change({ ...room, features: [...room.features] });
    pickerOpen.value = false;
    result.value = '';
    nextTick(() => formRef.value?.clearValidate('room'));
}
function removeRoom(plain) {
    if (plain.globalDisabled.value || plain.globalReadonly.value) return;
    plain.change(null);
    result.value = '';
    nextTick(() => formRef.value?.validate('room').catch(() => {}));
}
const config = defineOption([
    {
        field: 'files',
        t: 'upload',
        label: '图片',
        initialValue: [],
        // 使用 Uploader 原生触发区, 让文件输入覆盖整个方框
        uploadProps: {
            uploadIcon: 'plus',
            accept: 'image/jpeg,image/png,image/webp',
            maxCount: 2,
            previewSize: 104,
            beforeRead(file) {
                const files = Array.isArray(file) ? file : [file];
                const valid = files.every((item) => ['image/jpeg', 'image/png', 'image/webp'].includes(item.type) && item.size <= 2 * 1024 * 1024);
                uploadMessage.value = valid ? '已在本地读取, 未发送请求' : '仅支持 2MB 以内的 JPG、PNG、WebP 图片';
                return valid;
            },
        },
    },
    {
        field: 'room',
        name: 'room',
        t: 'custom-render',
        label: '会议室',
        initialValue: null,
        required: true,
        // Vant 的 Field 显示值不承载对象, 校验读取绑定的结构化字段
        rules: [{ validator: () => Boolean(model.room?.id), message: '请选择会议室' }],
        render: ({ plain }) => () => {
            const room = plain.checked.value;
            const locked = plain.globalDisabled.value || plain.globalReadonly.value;
            if (!room) {
                return h('button', {
                    type: 'button',
                    class: 'resource-empty',
                    disabled: locked,
                    onClick: () => openPicker(plain),
                }, [h('span', { 'class': 'resource-icon', 'aria-hidden': 'true' }, '▦'), h('span', [h('strong', '选择会议室'), h('small', '查看位置、人数与设施')])]);
            }
            return h('div', { class: 'resource-card' }, [
                h('div', { class: 'resource-summary' }, [
                    h('span', { 'class': 'resource-icon', 'aria-hidden': 'true' }, '▦'),
                    h('div', { class: 'resource-info' }, [h('strong', room.name), h('small', room.location), h('small', \`\${room.capacity} 人 · \${room.features.join(' / ')}\`)]),
                ]),
                h('div', { class: 'resource-actions' }, [
                    h('button', { type: 'button', disabled: locked, onClick: () => openPicker(plain) }, '更换'),
                    h('button', { type: 'button', disabled: locked, onClick: () => removeRoom(plain) }, '移除'),
                ]),
            ]);
        },
    },
]);
async function submit() {
    if (disabled.value || readonly.value) return;
    try {
        await formRef.value.validate();
        result.value = \`校验通过, 已选择 \${model.room.name}\`;
    }
    catch { result.value = '请选择会议室后再校验'; }
}
function reset() {
    if (disabled.value || readonly.value) return;
    pickerOpen.value = false;
    formRef.value.reset();
    result.value = '';
    nextTick(() => formRef.value?.clearValidate());
}
<\/script>

<style>
.resource-demo .van-uploader__preview {
    margin: 0 8px 8px 0;
}
.resource-demo .van-uploader__preview-image {
    border-radius: 8px;
}
.resource-demo .van-uploader__upload {
    box-sizing: border-box;
    display: flex;
    width: 104px;
    height: 104px;
    align-items: center;
    justify-content: center;
    border: 1px dashed var(--van-text-color-3);
    border-radius: 8px;
    margin: 0;
    background: transparent;
}
.resource-demo .van-uploader__upload-icon {
    color: var(--van-text-color-3);
    font-size: 26px;
}
.resource-demo .van-uploader__upload:not(.van-uploader__upload--readonly):is(:hover, :focus-within) {
    border-color: var(--van-primary-color);
}
.resource-empty,
.resource-card {
    box-sizing: border-box;
    width: 100%;
    border: 1px solid var(--preview-border);
    border-radius: 10px;
    padding: 12px;
    background: var(--preview-background);
    color: var(--van-text-color);
    line-height: 1.6;
}
.resource-empty {
    display: flex;
    min-height: 96px;
    align-items: center;
    gap: 10px;
    border-style: dashed;
    text-align: left;
    cursor: pointer;
}
.resource-empty:hover:not(:disabled) {
    border-color: var(--van-primary-color);
}
.resource-summary {
    display: flex;
    align-items: flex-start;
    gap: 10px;
}
.resource-icon {
    display: flex;
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    background: color-mix(in srgb, var(--van-primary-color) 12%, transparent);
    color: var(--van-primary-color);
    font-size: 24px;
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
    color: var(--van-text-color-2);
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
    color: var(--van-primary-color);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
}
.resource-actions button:last-child {
    color: var(--van-danger-color);
}
.resource-actions button:disabled,
.resource-empty:disabled {
    cursor: not-allowed;
    opacity: 0.55;
}
.resource-actions button:focus-visible,
.resource-empty:focus-visible {
    outline: 2px solid var(--van-primary-color);
    outline-offset: 2px;
}
.room-picker {
    display: flex;
    max-height: 85vh;
    flex-direction: column;
    background: var(--van-background-2);
}
.room-picker-header {
    flex-shrink: 0;
    padding: 20px 44px 4px 20px;
}
.room-picker-header h3 {
    margin: 0;
    color: var(--van-text-color);
    font-size: 16px;
}
.room-picker-header p {
    margin: 8px 0 0;
    color: var(--van-text-color-2);
    font-size: 12px;
    line-height: 1.6;
}
.room-picker .van-search {
    flex-shrink: 0;
    background: transparent;
}
.room-options {
    min-height: 0;
    overflow: auto;
    padding: 0 16px 8px;
}
.room-option {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 8px;
    border: 1px solid var(--preview-border);
    border-radius: 8px;
    padding: 12px;
    cursor: pointer;
}
.room-option.is-selected {
    border-color: var(--van-primary-color);
    background: color-mix(in srgb, var(--van-primary-color) 8%, transparent);
}
.room-option input {
    flex-shrink: 0;
    margin-top: 4px;
    accent-color: var(--van-primary-color);
}
.room-option strong {
    display: block;
    color: var(--van-text-color);
    font-size: 14px;
    font-weight: 500;
}
.room-option small {
    display: block;
    margin-top: 2px;
    color: var(--van-text-color-2);
    font-size: 12px;
    line-height: 1.6;
}
.room-no-results {
    padding: 24px 0;
    color: var(--van-text-color-2);
    text-align: center;
}
.room-picker-footer {
    display: flex;
    flex-shrink: 0;
    justify-content: flex-end;
    gap: 12px;
    border-top: 1px solid var(--preview-border);
    padding: 12px 16px;
    padding-bottom: max(12px, env(safe-area-inset-bottom));
}
</style>
`;export{n as S};
