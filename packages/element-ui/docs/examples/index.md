# 示例

这里汇总本站全部 Vue 2.7 SFC 示例; 代码与组件页共用同一份源文件, 可以直接编辑、预览和重置; 示例不发送业务请求

在线编辑器支持 JavaScript、普通 `<script>` 和 `export default`; 不支持 TypeScript、JSX、`<script setup>`、外部样式或 `scoped`; 预览在独立 iframe 中运行, Vue 2 不参与文档宿主的 Vue 3 渲染; 第一次打开需要联网加载 Vue 2、Element UI 与 vue-demi

<script setup>
import SfcPlayground from '../vue-components/sfc-playground.vue';
import BasicFormSource from '../vue-components/examples/basic-form.vue?raw';
import ChoiceControlsSource from '../vue-components/examples/choice-controls.vue?raw';
import FieldControlsSource from '../vue-components/examples/field-controls.vue?raw';
import FormSlotsSource from '../vue-components/examples/form-slots.vue?raw';
import InputAssistSource from '../vue-components/examples/input-assist.vue?raw';
import LinkedFieldsSource from '../vue-components/examples/linked-fields.vue?raw';
import NestedGroupsSource from '../vue-components/examples/nested-groups.vue?raw';
import PersonAutofillSource from '../vue-components/examples/person-autofill.vue?raw';
import PersonProfileLayoutSource from '../vue-components/examples/person-profile-layout.vue?raw';
import QuickStartSource from '../vue-components/examples/quick-start.vue?raw';
import SelectionControlsSource from '../vue-components/examples/selection-controls.vue?raw';
import SharedPropsSource from '../vue-components/examples/shared-props.vue?raw';
import SharedSlotsSource from '../vue-components/examples/shared-slots.vue?raw';
import TimeAndColorControlsSource from '../vue-components/examples/time-and-color-controls.vue?raw';
import UploadAndRenderSource from '../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基础表单

使用 `:model` 传入已声明字段的响应式对象, 不使用 Vue 3 的 `v-model:model`

<SfcPlayground :source="BasicFormSource" anchor-id="examples-basic-form-sfc-source" />

[查看简介](/options/guide/introduction)

## 提交、校验与重置

尝试直接提交, 再补全姓名和部门; 校验通过后仅展示状态, 重置通过 HForm 的公开方法完成

<SfcPlayground :source="QuickStartSource" anchor-id="examples-quick-start-sfc-source" />

[查看快速上手](/options/guide/quick-start)

## 表单插槽

通过前置插槽说明用途, 在默认插槽添加查询和重置按钮

<SfcPlayground :source="FormSlotsSource" anchor-id="examples-form-slots-sfc-source" />

[查看 HForm](/options/guide/form)

## 通用字段属性 (Props)

默认值、计算配置、禁用状态和条件显示; 切换部门后观察备注字段

<SfcPlayground :source="SharedPropsSource" anchor-id="examples-shared-props-sfc-source" />

[查看通用字段属性 (Props)](/options/shares/share-props)

## 字段插槽与透传插槽

`slots` 扩展字段, `itemSlots` 透传 Element UI 插槽; 替换默认输入时需主动同步值

<SfcPlayground :source="SharedSlotsSource" anchor-id="examples-shared-slots-sfc-source" />

[查看通用字段插槽 (Slots)](/options/shares/share-slots)

## 文本与数字

<SfcPlayground :source="FieldControlsSource" anchor-id="examples-field-controls-sfc-source" />

[Input](/options/components/input) - [InputNumber](/options/components/input-number)

## 自动补全

输入姓名片段筛选建议, 选择候选后同步字段值

<SfcPlayground :source="InputAssistSource" anchor-id="examples-input-assist-sfc-source" />

[Autocomplete](/options/components/autocomplete)

## 选择与数值

复选、单选、开关、评分和滑块; Element UI 单选项使用 `label` 表示选中值, 不照搬 ElementPlus 的 `value`

<SfcPlayground :source="ChoiceControlsSource" anchor-id="examples-choice-controls-sfc-source" />

[Checkbox](/options/components/checkbox) - [CheckboxGroup](/options/components/checkbox-group) - [Radio](/options/components/radio) - [RadioGroup](/options/components/radio-group) - [Switch](/options/components/switch) - [Rate](/options/components/rate) - [Slider](/options/components/slider)

## 下拉与级联

<SfcPlayground :source="SelectionControlsSource" anchor-id="examples-selection-controls-sfc-source" />

[Select](/options/components/select) - [Cascader](/options/components/cascader)

## 日期、时间与颜色

日期使用 Element UI 的 `yyyy-MM-dd`, 不是 ElementPlus 的 `YYYY-MM-DD`

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="examples-time-and-color-controls-sfc-source" />

[DatePicker](/options/components/date-picker) - [TimePicker](/options/components/time-picker) - [ColorPicker](/options/components/color-picker)

## 上传与自定义渲染

方形虚线入口选择图片并预览; 会议室资源卡片支持搜索、确认、更换、移除、校验和重置, 展示对象字段的完整交互

<SfcPlayground :source="UploadAndRenderSource" anchor-id="examples-upload-and-render-sfc-source" />

[Upload](/options/components/upload) - [CustomRender](/options/components/custom-render)

## 嵌套与动态分组

先调用 `registerComponent('dynamic-group', HDynamicGroup)` 注册动态分组; 添加两行、填写商品名称并删除一行, 观察剩余值和稳定 `id`; 动态分组不是新增字段类型的自动注册入口

<SfcPlayground :source="NestedGroupsSource" anchor-id="examples-nested-groups-sfc-source" />

[Group](/options/components/group) - [DynamicGroup](/options/components/dynamic-group)

## 省市区联动

选择省份后模拟异步加载城市, 选择城市后加载区县; 切换或清空上级会清空失效下级, 未满足前置条件时禁用下级; 快速切换不会回填旧请求的结果

<SfcPlayground :source="LinkedFieldsSource" anchor-id="examples-linked-fields-sfc-source" />

## 选择人员后回填整张表单

人员为选填项, 可以直接填写个人信息; 选择后模拟请求, 请求期间字段仍可编辑, 已手动修改的字段不会被覆盖; 王五首次请求失败, 可点击重试; 清空人员取消回填但保留手填值

<SfcPlayground :source="PersonAutofillSource" anchor-id="examples-person-autofill-sfc-source" />

## 人员资料布局

左侧姓名、性别、年龄和部门, 右侧虚线加号头像框底部与部门对齐; 手机号、邮箱及其余字段在下方占整行; 无外框、分区标题或分隔线; 窄屏自动换行, 头像仅本地预览

<SfcPlayground :source="PersonProfileLayoutSource" anchor-id="examples-person-profile-layout-sfc-source" />

## 进阶入口

- [实现原理](/options/guide/implementation): 配置、字段状态、校验与查询数据之间的关系
- [组合式 API](/options/advanced/composables): 为自定义字段或 UI 适配器复用核心能力
