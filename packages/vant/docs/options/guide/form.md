# HForm 表单容器

`HForm` 将配置渲染成 Vant Form 与字段组件, 支持两种数据模式、校验、搜索和重置; 它不提供 ElementPlus 的表单项 API

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/form-slots.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="form-sfc-source" />

## Props

| 属性                   | 说明                                                             |
| ---------------------- | ---------------------------------------------------------------- |
| `model`                | 响应式数据对象; 使用 `:model`, 不使用默认 `v-model`              |
| `config`               | `defineOption` 产生的数组、对象或函数配置                        |
| `backfill`             | 搜索场景的回填数据, 不与 `model` 混用                            |
| `realtime`             | `backfill` 模式下控制实时搜索                                    |
| `shallowWatchModel`    | 浅监听 `model`, 批量回填时可避免逐字段触发依赖重置; 默认 `false` |
| `disabled`、`readonly` | 向支持这些状态的字段传递表单级状态; Input 的只读限制见其页面     |
| `validator`、`toast`   | core 搜索流程的自定义校验与提示, 不等同于 Vant 的字段 `rules`    |

Vant Form 的 `label-width`、`label-align`、`input-align`、`validate-trigger` 等通过属性透传; 校验规则写在各字段的 `rules` 上, 不提供 ElementPlus 式的表单级规则映射

## 事件

| 事件     | 参数与触发时机                                                  |
| -------- | --------------------------------------------------------------- |
| `submit` | Vant 校验通过后触发, 参数为 `wrapper.getQuery()` 返回的数据对象 |
| `failed` | Vant 校验失败事件, 按 Vant 原生格式透传                         |
| `search` | core 搜索流程触发, 不等同于 Vant `submit`                       |

不要在 `HForm` 自定义 `submit` 事件上使用 `.prevent`; 它的参数是数据对象而不是 DOM Event; 原生表单默认提交由 Vant 处理

## 方法

| 方法                                               | 说明                                                     |
| -------------------------------------------------- | -------------------------------------------------------- |
| `validate(names?)`                                 | 返回 `Promise<void>`; 成功完成, 失败拒绝, 可校验指定字段 |
| `validateField(names?)`                            | 当前实现是 Vant `validate` 的别名                        |
| `clearValidate(names?)`、`resetValidation(names?)` | 清除 Vant 校验状态                                       |
| `submit()`                                         | 调用 Vant Form 提交流程                                  |
| `reset()`                                          | 重置字段到初始值或默认值, 并清除校验                     |
| `getQuery()`                                       | 读取 core 管理的表单数据副本                             |
| `getValues()`                                      | 读取 Vant 注册字段值; 非 Field 组件不一定包含在内        |
| `getValidationStatus()`                            | 获取 Vant 字段校验状态                                   |
| `scrollToField(name, options?)`                    | 滚动到指定 Vant 字段                                     |

```ts
async function validate() {
    try {
        await formRef.value.validate();
        // 校验成功后处理业务, 不根据返回值真假判断
    }
    catch {
        // 字段提示由 Vant 展示
    }
}
```

## 插槽

- `prepend`: 在字段之前, 参数为 `{ props, wrapper }`
- 默认插槽: 在字段之后, 参数同上, 常用于提交与重置按钮

按钮需要明确 `native-type`; 表单插槽与字段配置中的 `slots` 不是同一层

## 注意事项

Input 默认有 `300ms` 防抖; 对即时提交、校验和受控回填示例设置 `debounceTime: 0`, 避免用户刚输入就点击按钮时业务逻辑读取到旧值

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [实现原理](./implementation.md)
- [示例汇总](/examples/index)
