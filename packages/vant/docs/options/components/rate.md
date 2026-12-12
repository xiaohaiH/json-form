# Rate 评分

通过 Vant Rate 填写评分值

## 适用场景

使用 `t: 'rate'` 表示服务评价等数值评分

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="rate-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([{ field: 'score', t: 'rate', label: '评分', initialValue: 3, rateProps: { count: 5, allowHalf: true } }]);
```

## Props

原生接口见 [Vant Rate](https://vant.pro/vant/#/zh-CN/rate)

`rateProps`、`rateOn`、`rateSlots` 透传 Vant Rate 的属性、事件与插槽; `count`、`allowHalf`、`size` 和颜色相关属性放在 `rateProps`

## 插槽

Field 使用 `slots`; 底层使用 `rateSlots`, 具体插槽以安装版本的 Vant Rate 文档为准, 不臆造通用 `itemSlots`

## 进阶示例

展示不可编辑评分时设置 `readonly: true`; 不必为了只读新建一个业务字段类型

## 注意事项

字段值为数值而非星星文案; 如需附加文案可使用 Field `extra` 插槽

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
