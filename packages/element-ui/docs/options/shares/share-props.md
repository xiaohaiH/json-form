# 通用字段属性 (Props)

字段配置由 core 字段状态、Element UI 表单项属性和实际控件属性组成; 字段级配置不是整个表单的 Props, 容器用法见 [HForm](../guide/form.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SharedPropsSource from '../../vue-components/examples/shared-props.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="SharedPropsSource" anchor-id="shared-props-sfc-source" />

## 字段与数据

| 属性         | 类型     | 说明                                                |
| ------------ | -------- | --------------------------------------------------- |
| t            | string   | 已注册的字段类型, 例如 `input`、`select`            |
| field        | string   | 提交字段, 支持 `user.name` 等路径                   |
| fields       | string[] | 多值控件分别绑定多个字段                            |
| label        | string   | ElFormItem 的标签                                   |
| prop         | string   | ElFormItem 校验路径, 未设置时使用 field             |
| initialValue | 值或函数 | 初始化和重置的字段值, 优先于 defaultValue           |
| defaultValue | 值或函数 | 字段为空时的默认值                                  |
| emptyValues  | 数组     | 哪些输入视为空值, 默认包含空字符串、null、undefined |
| emptyValue   | 值       | 空值归一化结果, 默认 undefined                      |
| hide         | boolean  | 是否隐藏字段, 动态状态推荐由计算配置返回布尔值      |
| disabled     | boolean  | 传递给实际控件的禁用状态                            |
| readonly     | boolean  | 只读状态, 具体展示取决于控件实现                    |

推荐数组配置并显式写 `field`; 对象配置以键作为字段名; `as` 和 `datum` 属于旧兼容写法, 新示例不使用

Vue 2 不会自动让普通对象的新属性变为响应式; 在 `data()` 预声明字段, 程序新增属性时使用 `this.$set`; 不直接通过数组下标赋值替换行

## 数据源与联动

| 属性                     | 类型               | 默认值或说明                                                             |
| ------------------------ | ------------------ | ------------------------------------------------------------------------ |
| options                  | 数组               | 静态选项, 默认空数组                                                     |
| getOptions               | 函数               | 接收 `(callback, query, option)`; 调用 callback 写入选项, 可返回 Promise |
| depend                   | boolean            | 启用字段值依赖                                                           |
| dependFields             | string 或 string[] | 依赖字段, 改变后重置当前值                                               |
| optionsDepend            | boolean            | 依赖变化后刷新选项                                                       |
| optionsDependFields      | string 或 string[] | 选项依赖字段, 未提供时复用 dependFields                                  |
| resetByDependValueChange | boolean 或函数     | 是否因依赖变化重置值, 默认 true                                          |

`getOptions` 返回 Promise 表示异步任务是否结束, 返回数组不能代替 `callback(data)`; 自动补全远程筛选还需要 `remoteFilter: true`, 筛选词从第三个参数的 `filterValue` 读取

需要异步请求竞态保护时, 在业务代码中比较请求序号或取消请求; 不假设库会替任意请求自动取消网络调用; 见 [省市区联动示例](/examples/index#省市区联动)

## 属性分配与事件

原生 ElFormItem 属性如 `rules`、`required`、`labelWidth` 放在字段顶层; 控件属性如 `placeholder`、`clearable` 也可在顶层填写; 存在同名冲突时用 `contentProps` 明确传给控件, 不使用旧文档中的 `staticProps` 或 ElementPlus 专有的配置项

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
        contentProps: { maxlength: 30 },
        rules: [{ required: true, message: '请填写姓名', trigger: 'blur' }],
        on: { change: (value: string) => console.warn('姓名改变', value) },
    },
]);
```

Vue 2 事件使用 `on` 对象, 键保留 Element UI 原始事件名称, 例如 `change`、`visible-change`; 不将 `onChange` 作为顶层事件写法

## 校验

- 原生 `rules` 交给 ElForm, 提交时通过 `HForm.validate()` 执行
- 字段 `validator` 与表单 `validator` 属于 core 搜索流程, 返回错误字符串代表失败, 不与原生规则混用为同一机制

## 相关文档

- [通用字段插槽](./share-slots.md)
- [HForm](../guide/form.md)
- [实现原理](../guide/implementation.md)
