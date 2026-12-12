# Signature 手写签名

使用 Vant Signature 生成本地签名图片, 可作为 Field 或独立区域渲染

## 适用场景

使用 `t: 'signature'` 收集手写内容; 当前预览采用 Vant 4, 不发送图片至服务器

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/signature.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="signature-sfc-source" />

## Props

原生接口见 [Vant Signature](https://vant.pro/vant/#/zh-CN/signature), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                                              | 默认值或说明                                        |
| ------------------------------------------------- | --------------------------------------------------- |
| `renderField`                                     | 默认 `true`, 设为 `false` 不渲染 Field 包装         |
| `signatureProps`、`signatureOn`、`signatureSlots` | Vant Signature 的属性、事件与插槽                   |
| `submitAtEnd`                                     | 默认 `true`, 停笔时自动生成签名, 需要 Vant >= 4.8.6 |
| `valueFormat(option)`                             | 格式化保存值, 默认保留提交对象, 可返回 Promise      |
| `format(value)`                                   | 格式化回显的图片地址                                |

## 插槽

`signatureSlots.tips` 自定义画布提示; 有 Field 包装时可使用通用 `slots`; 配置 `renderField: false` 后不要依赖 Field 插槽

## 进阶示例

完整 SFC 用 `valueFormat: ({ image }) => image` 只存图片字符串, 并用 `format` 将该值回显; 这两个转换必须配套, 不应把复杂对象直接作为图片 URL

## 注意事项

签名依赖真实 Canvas, 仅通过文档构建不能验证绘制交互; `submitAtEnd` 不等于提交整张表单, 生成图片也不等于完成上传; 隐藏页签或容器宽度变化后应检查画布实际尺寸

## 相关文档

- [Upload](./upload.md)
- [HForm](../guide/form.md)
- [示例汇总](/examples/index)
