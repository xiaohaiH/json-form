# Upload 上传组件

`Upload` 组件是一个基于 Element Plus 上传组件的封装组件, 提供了文件上传功能和增强配置

## 适用场景

用于上传附件、头像和图片等文件, 并将文件列表同步为字段值; 只需输入 URL 或文件标识时使用普通 [Input](./input.md) 即可

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import UploadAndRenderSource from '../../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="UploadAndRenderSource" anchor-id="upload-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'avatar',
        t: 'upload',
        label: '头像',
        action: '/api/upload',
        accept: 'image/*',
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElUpload 自带的 Props](https://element-plus.org/zh-CN/component/upload.html#%E5%B1%9E%E6%80%A7) 外, `Upload` 组件还支持以下特定属性:

### httpRequest

- 类型: `(option: UploadRequestOptions) => Promise<unknown> | XMLHttpRequest | void`
- 默认: `-`

自定义文件上传请求; 支持调用 `onSuccess`、`onError` 回调或返回 Promise, 同一次请求只处理一次完成结果, 避免回调与 Promise 同时触发时重复处理

### beforeUpload

- 类型: `UploadHooks['beforeUpload']`
- 默认: `-`

上传前的钩子函数(做了大小限制以及重复文件处理)

### buttonText

- 类型: `string`
- 默认: `'上传图片'`

上传按钮显示的文字

### buttonAttrs

- 类型: 请参考 [`https://element-plus.org/zh-CN/component/button.html#button-attributes`](https://element-plus.org/zh-CN/component/button.html#button-attributes)
- 默认: `-`

上传按钮的属性

### fileMaxSize

- 类型: `number`
- 默认: `-`

上传文件的最大大小

### fileMaxSizeToast

- 类型: `(file: File, size: number) => void`
- 默认: ``(file: File, size: number) => ElMessage.error(`上传文件(\${file.name})大小不能超过\${~~((size / 1024 / 1024) \* 100) / 100}M\`)``

超过限制的文件大小时的提示语

### fileRepeatToast

- 类型: `(file: File) => void`
- 默认: ``(file: File) => ElMessage.error(\`不能重复上传文件(\${file.name})\`)``

上传相同文件时的提示语

### onExceedToast

- 类型: `(files: File[], override?: boolean) => void`
- 默认: 显示"文件数量超过限制"的错误提示

未传入 Element Plus 的 `onExceed` 且文件超过 `limit` 时调用; 启用 `override` 时, 第二个参数为 `true`, 表示组件将尝试覆盖现有文件

### override

- 类型: `boolean`
- 默认: `-`

是否开启覆盖上传 - 当 limit 为 1 时生效

## 插槽

- 插槽项请参考 [`ElUpload.slots`](https://element-plus.org/zh-CN/component/upload.html#%E6%8F%92%E6%A7%BD)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'avatar',
        t: 'upload',
        label: '头像',
        itemSlots: {
            default: () => h('div', '选择文件'),
            tip: () => h('div', '仅支持上传图片'),
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入; 使用 `h` 时从 `vue` 导入; `/api/upload` 等地址需替换为实际上传接口

### 基础文件上传 + 图片上传

```ts
defineOption([
    {
        field: 'file',
        t: 'upload',
        label: '文件',
        action: '/api/upload',
        accept: '.pdf,.doc,.docx',
        limit: 5,
    },
    {
        field: 'image',
        t: 'upload',
        label: '图片',
        action: '/api/upload/image',
        accept: 'image/*',
        listType: 'picture-card',
        limit: 1,
        fileMaxSize: 2 * 1024 * 1024 // 2MB
    },
]);
```

### 自定义上传 + 拖拽上传

```ts
defineOption([
    {
        field: 'document',
        t: 'upload',
        label: '文档',
        async httpRequest(options) {
            const formData = new FormData();
            formData.append('file', options.file);

            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();
            if (result.success) {
                options.onSuccess(result.data);
            }
            else {
                options.onError(new Error(result.message));
            }
        },
    },
    {
        field: 'files',
        t: 'upload',
        label: '文件',
        action: '/api/upload',
        drag: true,
        multiple: true,
        buttonText: '点击或拖拽文件到此处上传',
        itemSlots: {
            default: () => h('div', { class: 'mx-10 text-30px' }, '+'),
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElUpload` 组件所有的 `Props`
3. 可以通过 `fileMaxSize` 设置文件大小限制
4. 通过 `limit` 属性限制上传文件数量

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
