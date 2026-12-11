# Autocomplete 自动补全输入框

`Autocomplete` 封装 Element Plus 自动补全输入框, 支持自由输入与候选建议

## 适用场景

适合用户已知部分关键词、但需要从候选项中快速选择的场景, 例如收件人、城市或商品名称; 候选项固定且数量较少时可直接使用 `options`; 需要按输入内容请求数据时使用 `getOptions` 和 `remoteFilter`

如果用户只能从固定选项中选择, 请使用 [`Select`](./select.md); 如果需要自由输入并显示建议, 使用本组件

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import InputAssistSource from '../../vue-components/examples/input-assist.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="InputAssistSource" anchor-id="autocomplete-sfc-source" />

## Props

除 [通用字段属性](../shares/share-props.md) 和 [ElAutocomplete Props](https://element-plus.org/zh-CN/component/autocomplete.html#attributes) 外, 还支持以下属性:

### valueKey

- 类型: `string`
- 默认: `'value'`

候选对象中用作显示文本的字段名

### remoteFilter

- 类型: `boolean`
- 默认: `false`

是否在输入内容变化时调用 `getOptions`; 开启后, 第三个参数中的 `filterValue` 就是当前输入内容

### filterMethod

- 类型: `(value: string, item: unknown, valueKey: string) => boolean`
- 默认: 按 `valueKey` 对候选文本进行包含匹配

本地 `options` 的自定义过滤函数; 仅在 `remoteFilter` 为 `false` 时使用

### blurOnSelected

- 类型: `boolean`
- 默认: `true`

选中候选项后是否自动失焦

### clearable

- 类型: `boolean`
- 默认: `true`

是否显示清空按钮

## 插槽

通过 `itemSlots` 透传 [ElAutocomplete 插槽](https://element-plus.org/zh-CN/component/autocomplete.html#slots); 使用字段级 `slots` 在控件前后补充内容; 两者的基础参数见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 远程建议

远程建议需要同时设置 `remoteFilter: true` 和 `getOptions`; 普通函数必须调用 `callback` 返回候选项

`searchRecipients` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`; 默认通过 `value` 读取候选文本

```ts
const config = defineOption([
    {
        field: 'recipient',
        t: 'autocomplete',
        remoteFilter: true,
        async getOptions(callback, _query, { filterValue }) {
            const recipients = await searchRecipients<{ value: string }[]>(filterValue ?? '');
            callback(recipients);
        },
    },
]);
```

`getOptions` 的完整参数说明见 [通用字段属性](../shares/share-props.md#异步数据源-getoptions)

## 注意事项

- 开启 `remoteFilter` 时, 需通过 `getOptions` 回调交回候选项
- 候选文本默认从 `value` 读取, 自定义字段名时同步设置 `valueKey`

## 相关文档

- [HForm](../guide/form.md): 了解 `model`、配置和提交流程
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
- [Input](./input.md): 只需要自由文本输入时使用
- [Select](./select.md): 只能从固定选项中选择时使用
