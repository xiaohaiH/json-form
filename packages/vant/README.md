# @xiaohaih/json-form-vant

[![npm version](https://img.shields.io/npm/v/@xiaohaih/json-form-vant.svg)](https://www.npmjs.com/package/@xiaohaih/json-form-vant)
[![npm downloads](https://img.shields.io/npm/dm/@xiaohaih/json-form-vant.svg)](https://www.npmjs.com/package/@xiaohaih/json-form-vant)

基于 Vue 3 与 Vant 的 JSON 驱动表单适配层, 通过配置管理字段、数据源、依赖、校验和动态分组; core 负责状态, 适配层负责 Vant 控件的属性、事件和插槽

## 文档与示例

- [使用文档](https://xiaohaih.github.io/json-form/docs-vant/index.html)
- [可编辑交互示例](https://xiaohaih.github.io/json-form/docs-vant/examples/index.html)
- [独立示例应用](https://xiaohaih.github.io/json-form/example-vant-vue3/index.html)

文档交互预览使用 Vant 4; 包保留部分 Vant 3 兼容入口, 不意味着 Vant 4 新组件可以在 Vant 3 中运行; Vant 2 不在本包的支持范围

## 安装

```bash
pnpm add @xiaohaih/json-form-vant vue vant
```

在应用入口引入 `vant/lib/index.css`, 已配置按需样式加载时沿用原配置

## 快速开始

完整示例无需全局组件注册; 建议先从文档的"简介 → 快速上手 → HForm"开始阅读

```vue
<template>
    <HForm ref="formRef" :model="model" :config="config" @submit="submitted">
        <VanButton native-type="submit" type="primary">
            校验并提交
        </VanButton>
        <VanButton native-type="button" @click="formRef?.reset()">
            重置
        </VanButton>
    </HForm>
    <p role="status">
        {{ result }}
    </p>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { Button as VanButton } from 'vant';
import { reactive, ref } from 'vue';

const formRef = ref();
const result = ref('本示例不发送请求');
const model = reactive({ name: '', email: '' });
const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
        debounceTime: 0,
        rules: [{ required: true, message: '请输入姓名' }],
    },
    {
        field: 'email',
        t: 'input',
        type: 'email',
        label: '邮箱',
        placeholder: '请输入邮箱(选填)',
        debounceTime: 0,
        rules: [{ pattern: /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/, message: '请输入有效邮箱地址', validateEmpty: false }],
    },
]);

function submitted() {
    result.value = `校验通过: ${JSON.stringify(model)}`;
}
</script>
```

`HForm` 使用 `:model`, 不是默认 `v-model`; 原生提交按钮会先经过 Vant Field 校验, 校验成功才触发 `submit`; 手动调用 `await formRef.value.validate()` 成功时返回 `void`, 失败时拒绝, 不要按布尔值判断

## 支持的组件

| 分类       | 配置标识                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------- |
| 输入与键盘 | `input`、`number-keyboard`、`password-input`                                                      |
| 勾选与数值 | `checkbox`、`checkbox-group`、`radio`、`radio-group`、`switch`、`stepper`、`slider`、`rate`       |
| 选择       | `picker` / `select`、`cascader`、`area`、`tree-select`                                            |
| 日期时间   | Vant 4 使用 `date-picker`、`time-picker`、`date-time-picker-group`; Vant 3 使用 `datetime-picker` |
| 其他       | `upload`、`signature`、`custom-render`                                                            |
| 分组       | `group`、`cell-group`、`dynamic-group`                                                            |

本包不提供 ElementPlus 的 `input-number`、`autocomplete` 或 `color-picker`; 数值步进用 `stepper`

## 配置要点

- 推荐 `defineOption([...])` 数组配置; 函数配置根据当前 `query` 产生禁用、隐藏或依赖关系
- Picker 使用 `options: [{ text, value }]`, 单列值也是数组; RadioGroup、CheckboxGroup 默认使用 `{ label, value }`
- 控件属性使用各自的 `pickerProps`、`stepperProps`、`uploadProps` 等, 不存在覆盖所有控件的通用 `contentProps`
- Field 插槽使用 `slots`, 控件透传插槽使用 `pickerSlots` 等; 回调参数通常包含 `{ props, plain }`
- Input 默认 `300ms` 防抖, 即时提交或回填场景可设置 `debounceTime: 0`
- `required` 标记不能代替 `rules`; Vant 规则触发器使用 `onBlur`、`onChange` 和 `onSubmit`
- 布局分组不必指定 `field`, 动态分组需要实际数组字段和稳定的 `uniqueKey`

更多接口、已知边界与可运行示例见 [完整文档](https://xiaohaih.github.io/json-form/docs-vant/index.html)

## 本地开发

在仓库根目录运行:

```bash
pnpm build:core
pnpm build:vant
pnpm --filter @xiaohaih/json-form-vant docs:dev
pnpm build:docs:vant-v3
pnpm --filter @xiaohaih/json-form-vant test
```

文档中的完整 SFC 位于 `docs/vue-components/examples/`, 通过 `docs/examples/index.md` 汇总; 不提交 `dist/` 和一次性验证脚本

## 相关链接

- [项目主页](https://github.com/xiaohaiH/json-form/tree/master/packages/vant)
- [核心模块](https://github.com/xiaohaiH/json-form/tree/master/packages/core/README.md)
- [ElementPlus 版本](https://github.com/xiaohaiH/json-form/tree/master/packages/element-plus/README.md)
- [ElementUI 版本](https://github.com/xiaohaiH/json-form/tree/master/packages/element-ui/README.md)

## 许可证

MIT License
