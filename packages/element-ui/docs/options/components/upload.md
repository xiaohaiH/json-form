# Upload 上传

基于 Element UI `ElUpload`, 管理文件列表并扩展大小、数量和重复文件提示

## 适用场景

附件与图片上传; 文件选择不等于已经上传, 真实接口与认证由业务配置

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import UploadAndRenderSource from '../../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="UploadAndRenderSource" anchor-id="upload-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'files', t: 'upload', label: '附件', action: '/api/upload', initialValue: [], limit: 2, fileMaxSize: 2 * 1024 * 1024 },
]);
```

:::

在线示例通过方形虚线入口选择图片并预览, 设置 `autoUpload: false` 不发送请求; 会议室卡片演示结构化资源字段的读写

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElUpload 属性](https://element.eleme.cn/#/zh-CN/component/upload)

| 属性                                               | 默认值或说明                                |
| -------------------------------------------------- | ------------------------------------------- |
| buttonText                                         | 上传图片, 默认触发按钮文案                  |
| buttonAttrs                                        | 触发按钮属性                                |
| fileMaxSize                                        | 文件大小上限, 单位字节                      |
| httpRequest                                        | 自定义请求, 支持 Promise 或 Element UI 回调 |
| limit / override                                   | 数量上限与超限替换                          |
| fileMaxSizeToast / fileRepeatToast / onExceedToast | 自定义错误提示                              |
| autoUpload                                         | 是否选择后自动开始上传                      |

## 插槽

`itemSlots` 透传 `trigger`、`default`、`tip`; 当前模板未透传原生 file 插槽; 字段扩展见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

自定义请求时返回 Promise 或按原生约定调用回调; 适配层会避免同一请求的成功或失败回调重复处理; 预览 Blob URL 用完后需要 `URL.revokeObjectURL`

## 注意事项

`fileMaxSize` 不是 MB 数字; 客户端 accept 和大小限制不能替代服务端校验

## 相关文档

- [CustomRender](./custom-render.md)
- [通用字段插槽](../shares/share-slots.md)
