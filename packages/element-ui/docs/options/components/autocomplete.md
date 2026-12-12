# Autocomplete 自动补全

基于 Element UI `ElAutocomplete`, 让用户输入文本并选择建议

## 适用场景

姓名、历史记录或业务后缀建议; 只允许选择已有选项时使用 [Select](./select.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import InputAssistSource from '../../vue-components/examples/input-assist.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="InputAssistSource" anchor-id="autocomplete-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'receiver', t: 'autocomplete', label: '收件人', placeholder: '请输入姓名', options: [{ value: '张三' }, { value: '李四' }], triggerOnFocus: false },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElAutocomplete 属性](https://element.eleme.cn/#/zh-CN/component/input)

| 属性           | 默认值    | 说明                                         |
| -------------- | --------- | -------------------------------------------- |
| valueKey       | value     | 建议显示与选择时读取的属性                   |
| clearable      | true      | 清除按钮                                     |
| remoteFilter   | undefined | 开启 getOptions 远程筛选                     |
| filterMethod   | 包含匹配  | 本地筛选函数, 接收 `(value, item, valueKey)` |
| triggerOnFocus | 原生 true | 聚焦时是否显示建议                           |
| debounce       | 原生 300  | 输入建议请求防抖, 单位 ms                    |

## 插槽

`itemSlots` 透传 `default`、`prefix`、`suffix`、`prepend`、`append`; 建议项 default 组件可声明接收 `item`; 不照搬 ElementPlus 新版 header/footer 插槽

## 进阶示例

远程筛选配置 `remoteFilter: true`, 使用 `getOptions: (callback, query, { filterValue }) => callback(data)` 写入结果, 不仅返回数组

## 注意事项

`select` 回调由适配层扩展为 `(item, { props, plain })`

## 相关文档

- [Select](./select.md)
- [通用字段属性](../shares/share-props.md)
