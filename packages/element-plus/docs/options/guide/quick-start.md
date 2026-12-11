# 快速上手

本页用一个姓名和状态表单演示完整的基本流程: 定义数据、定义配置、渲染表单、校验后读取结果

开始前请完成 [安装和样式引入](./introduction.md#使用前准备)

## 创建第一个表单

下面是一个完整、可编辑的 Vue 单文件组件; 输入姓名和年龄、选择状态后点击"提交"; 未填写必填项时会显示 Element Plus 校验提示

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import QuickStartSource from '../../vue-components/examples/quick-start.vue?raw';
</script>

<SfcPlayground :source="QuickStartSource" anchor-id="quick-start-sfc-source" />

## 理解这四部分

1. `formData` 是表单数据; 传给 `model` 后, 用户输入会直接同步到这个对象
2. `config` 是字段定义; 每项的 `field` 分别对应 `formData` 中同名的数据字段
3. `t` 选择 Element Plus 控件, 例如 `input` 和 `select`; 其余属性会传递给表单项或控件
4. `HForm` 的 `validate()` 使用 Element Plus 的校验规则; 通过后再读取 `formData.value` 提交给接口

## 常见问题

### 为什么没有显示 Element Plus 样式?

确认应用入口已经引入 `element-plus/dist/index.css`; 请见 [使用前准备](./introduction.md#使用前准备)

### 我应该传 `model` 还是 `backfill`?

新增、编辑等需要和外部数据实时同步的表单, 请传 `model`, 这也是本页示例使用的方式

筛选表单可以传 `backfill`, 再通过 `@search` 接收用户主动搜索后的数据; 只有 `backfill` 流程支持 `realtime` 自动触发搜索; 更多区别见 [HForm](./form.md#数据传递方式)

### 如何添加更多字段?

在 `config` 中继续添加字段即可; 控件名称和专属属性请查阅左侧"配置项"; 各类字段通用的配置见 [通用字段属性](../shares/share-props.md)
