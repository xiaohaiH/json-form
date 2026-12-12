# Upload 文件读取与上传

以 Vant Uploader 提供选择、本地预览和可选上传回调

## 适用场景

使用 `t: 'upload'` 选择图片或文件; 当前预览只读取本地图片, 不发送请求

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="upload-sfc-source" />

## Props

原生接口见 [Vant Uploader](https://vant.pro/vant/#/zh-CN/uploader), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                              | 说明                                                                            |
| --------------------------------- | ------------------------------------------------------------------------------- |
| `uploadProps`、`uploadOn`         | Uploader 属性与事件; `accept`、`maxCount`、`beforeRead`、`maxSize` 等属于这一层 |
| `afterRead(file, detail, option)` | 文件读取后的回调, 第三个参数为适配层的上传操作对象                              |
| `uploadRequest(option)`           | 可选上传方法, 可返回 Promise 或使用 `success`、`fail`                           |
| `uploadingMessage`                | 默认 `上传中`, 支持字符串或函数                                                 |
| `failedMessage`                   | 上传失败提示, 支持字符串或函数                                                  |

`option` 包含 `file`、`files`、`success`、`fail`; 业务应选择一种完成通道, 避免重复结束同一次上传

## 插槽

`uploadSlots.default` 自定义选择区域, `previewDelete` 自定义删除按钮, `previewCover` 自定义预览覆盖层; Field 使用 `slots`

## 进阶示例

完整 SFC 使用 `uploadProps.beforeRead` 同时限制 MIME 类型与大小; 只有 `accept` 不能确保文件合法, 服务端仍需独立验证; 接入真实请求时在 `uploadRequest` 实现业务接口, 不把文件读取等同于上传完成

## 注意事项

字段值是文件列表, 不是单个 URL; 服务器响应可通过文件项的 `response` 保存; 不在文档写死真实上传地址或密钥

## 相关文档

- [CustomRender](./custom-render.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
