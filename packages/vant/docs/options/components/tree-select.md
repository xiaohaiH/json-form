# TreeSelect 分类选择

使用 Vant TreeSelect 左侧分类、右侧选项的结构选择一个或多个条目

## 适用场景

使用 `t: 'tree-select'` 表示商品分类等双栏选择; 它不是 ElementPlus 的任意深度 TreeSelect

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="380" anchor-id="tree-select-sfc-source" />

`options` 使用 `{ text, children: [{ text, id }] }[]`; 单选值为标识, 多选使用标识数组, 例如示例中的 `products: []`

## Props

原生接口见 [Vant TreeSelect](https://vant.pro/vant/#/zh-CN/tree-select), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                              | 默认值或说明                                               |
| --------------------------------- | ---------------------------------------------------------- |
| `treeSelectProps`、`treeSelectOn` | 底层 TreeSelect 属性与事件                                 |
| `separator`                       | 默认 `,`, 展示多选文本时的分隔符                           |
| `format`                          | 接收 `{ source, value, separator }`                        |
| `isLink`                          | 默认 `true`                                                |
| `popupProps`、`popupOn`           | 弹窗属性与事件                                             |
| `onRowClick`                      | 替代默认打开操作                                           |
| `valueTrigger`                    | 类型中虽声明, 当前实现选择右侧条目即同步, 不提供确认工具栏 |

## 插槽

`treeSelectSlots.navText` 自定义导航文字, `treeSelectSlots.content` 自定义右侧内容; Field 支持 `slots`, 不覆盖 `extra`

## 进阶示例

`treeSelectProps: { max: 2 }` 限制多选数量; 初始值使用数组开启多选形状, 使用标量则为单选

## 注意事项

右侧点击立即更新业务值; 不要因为类型中存在 `valueTrigger: 'confirm'` 就假定组件提供确认按钮

## 相关文档

- [Cascader](./cascader.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
