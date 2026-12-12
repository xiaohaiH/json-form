# Cascader 级联选择

使用 Vant Cascader、Popup 和 Field 选择树形选项

## 适用场景

`t: 'cascader'` 适合多级分类选择; Vant 行政区划编码表使用 [Area](./area.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="380" anchor-id="cascader-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'region', t: 'cascader', label: '地区', placeholder: '请选择地区', options: [{ text: '浙江', value: 'zhejiang', children: [{ text: '杭州', value: 'hangzhou' }] }] },
]);
```

## Props

原生接口见 [Vant Cascader](https://vant.pro/vant/#/zh-CN/cascader), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                          | 说明                                             |
| ----------------------------- | ------------------------------------------------ |
| `options`、`getOptions`       | 树形选项, 默认键名 `text`、`value`、`children`   |
| `cascaderProps`、`cascaderOn` | 底层属性与事件, 自定义键名使用 `fieldNames`      |
| `checkStrictly`               | 默认未开启, 开启后可选任意层级                   |
| `emitPath`                    | 默认未开启, 开启后返回路径数组, 否则返回当前标识 |
| `showAllLevels`               | 默认未开启, 开启后展示完整路径                   |
| `isLink`                      | 默认 `true`                                      |
| `popupProps`、`popupOn`       | 弹窗属性与事件                                   |
| `onRowClick`                  | 自定义打开操作, 参数含 `open`、`close`           |

## 插槽

`cascaderSlots` 支持 `title`、`option`、`optionsTop`、`optionsBottom`; Field 通过 `slots` 扩展, 不替换内部 `extra`

## 进阶示例

同时设置 `emitPath: true` 与 `showAllLevels: true` 可保存路径并展示全路径; 数据库只存最后一级编码时保持标量值

## 注意事项

这是 Cascader 的选择完成机制, 不提供 Picker 的 `valueTrigger`; 不要将默认值形状与 `emitPath` 设置混用

## 相关文档

- [Picker](./picker.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
