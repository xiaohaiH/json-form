# DynamicGroup 动态分组

`DynamicGroup` 用于编辑对象数组: 数组中每一项都会按同一份子配置渲染一组字段, 例如联系人、地址或教育经历; 它适合"可添加、可删除的重复表单项"; 固定数量字段请使用普通 `Group`

## 适用场景

这是进阶组件; 开始前应先理解 [HForm](../guide/form.md) 的 `model`, 以及 [通用字段属性](../shares/share-props.md) 中的字段、默认值和联动规则

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import NestedGroupsSource from '../../vue-components/examples/nested-groups.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="NestedGroupsSource" anchor-id="dynamic-group-sfc-source" />

上例用固定分组填写订单信息, 用动态分组编辑商品明细; 第一项商品写入 `formData.items[0].name` 和 `formData.items[0].quantity`; 可展开下方"查看表单数据"观察 JSON 的变化

- 使用默认控件尺寸, label 显示在字段左侧; 宽屏时商品名称、数量和删除按钮同排, 窄屏时自然换行
- `slots.prepend` 显示商品数量、空状态和"添加商品"文字链接, 向 `checked` 数组追加一行; `checked` 即 `formData.items`
- `itemSlots.append` 渲染每行末尾的删除按钮, 通过 `checked.splice(index, 1)` 删除对应商品
- `createItem()` 为初始行和新增行生成递增且不重复的 `id`, 与 `uniqueKey: 'id'` 配合; 不使用数组下标作为唯一键
- 允许删除全部商品; 数组为空时仍可通过"添加商品"继续新增
- 点击"提交"时调用 `HForm.validate()` 校验订单编号、客户名称、商品名称和数量, 同时检查至少有一项商品; 通过后仅提示校验成功, 不发送请求
- 点击"重置"时调用 `HForm.reset()`, 清除校验提示并恢复各字段的 `initialValue`: 订单编号恢复为 `SO-001`, 客户名称清空, 商品明细恢复为一行空白商品; 数组初始值使用函数生成, 避免复用已编辑的数据

## Props

字段值与默认值遵循 [通用字段属性](../shares/share-props.md); 动态分组还支持以下属性

### config

- 类型: `配置数组 | ({ item, index, checked, query, plain }) => 配置数组`
- 默认: `-`

每一行的子字段配置; 函数形式可根据当前行的 `item` 或下标 `index` 返回不同配置

### uniqueKey

- 类型: `string`
- 默认: `-`

数组项的稳定唯一键; 数组会删除、排序, 或子字段依赖同一数组其他项时建议设置, 例如 `uniqueKey: 'id'`

## 插槽

### itemSlots

支持 `prepend`、`append`, 分别渲染在每一行字段前后; 函数参数含有当前数组 `checked`、行号 `index` 和字段状态 `plain`, 可用于放置"删除本行"按钮

### slots

支持 `prepend`、`append`, 适合放置"新增一行"按钮; 动态分组的插槽参数包含数组状态, 与普通字段不同; 普通字段插槽见 [通用字段插槽](../shares/share-slots.md)

## 注意事项

- 数组初始值必须是对象数组; 每个对象应包含子字段需要的键
- 子字段的 `field` 写相对字段名, 例如 `name`, 组件会自动拼接数组下标
- 联动到其他数组项时应设置 `uniqueKey`, 避免删除前一项后依赖错位

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段值、默认值与联动
- [通用字段插槽](../shares/share-slots.md): 普通字段的插槽参数
- [Group](./group.md): 固定分组与布局
