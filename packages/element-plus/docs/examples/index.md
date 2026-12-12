# 示例

这里汇总文档中所有可运行的 Vue SFC 示例; 示例代码与指南共用同一份源文件, 可直接编辑并查看效果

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

使用 `HForm` 和数组配置创建一个最小表单

<SfcPlayground :source="BasicFormSource" anchor-id="examples-basic-form-sfc-source" />

[查看介绍](/options/guide/introduction)

## 快速上手

带提交、重置和校验流程的完整表单

<SfcPlayground :source="QuickStartSource" anchor-id="examples-quick-start-sfc-source" />

[查看快速上手](/options/guide/quick-start)

## 自定义表单插槽

通过 `prepend` 和默认插槽扩展表单内容

<SfcPlayground :source="FormSlotsSource" anchor-id="examples-form-slots-sfc-source" />

[查看插槽说明](/options/guide/form#插槽)

## 通用字段属性 (Props) 示例

通过字段配置设置默认值与下拉选项

<SfcPlayground :source="SharedPropsSource" anchor-id="examples-shared-props-sfc-source" />

[查看通用字段属性 (Props)](/options/shares/share-props)

## 字段插槽扩展示例

在单个控件前后添加金额单位、说明等内容

<SfcPlayground :source="SharedSlotsSource" anchor-id="examples-shared-slots-sfc-source" />

[查看通用字段插槽 (Slots)](/options/shares/share-slots)

## 输入辅助

自动补全和验证码输入的基础表单; 输入收件人时可筛选候选项; 填满验证码后才会同步字段值

<SfcPlayground :source="InputAssistSource" anchor-id="examples-input-assist-sfc-source" />

[查看 Autocomplete](/options/components/autocomplete) - [查看 InputOtp](/options/components/input-otp)

## 文本与标签

输入框、数字输入、标签和提及控件共用一份表单数据

<SfcPlayground :source="FieldControlsSource" anchor-id="examples-field-controls-sfc-source" />

[查看 Input](/options/components/input) - [查看 InputNumber](/options/components/input-number) - [查看 InputTag](/options/components/input-tag) - [查看 Mention](/options/components/mention)

## 选择与数值

复选、单选、分段、开关、评分和滑块的基础配置

<SfcPlayground :source="ChoiceControlsSource" anchor-id="examples-choice-controls-sfc-source" />

[查看 Checkbox](/options/components/checkbox) - [查看 CheckboxGroup](/options/components/checkbox-group) - [查看 RadioGroup](/options/components/radio-group) - [查看 Segmented](/options/components/segmented) - [查看 Switch](/options/components/switch) - [查看 Rate](/options/components/rate) - [查看 Slider](/options/components/slider)

## 下拉与层级选择

普通下拉、虚拟列表下拉、级联和树形选择

<SfcPlayground :source="SelectionControlsSource" anchor-id="examples-selection-controls-sfc-source" />

[查看 Select](/options/components/select) - [查看 SelectV2](/options/components/select-v2) - [查看 Cascader](/options/components/cascader) - [查看 TreeSelect](/options/components/tree-select)

## 日期、时间与颜色

日期、时间点、固定时段和颜色的基础配置

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="examples-time-and-color-controls-sfc-source" />

[查看 DatePicker](/options/components/date-picker) - [查看 TimePicker](/options/components/time-picker) - [查看 TimeSelect](/options/components/time-select) - [查看 ColorPicker](/options/components/color-picker)

## 上传与自定义渲染

方形虚线入口选择图片并预览; 会议室资源卡片支持搜索、确认、更换、移除、校验和重置, 展示对象字段的完整交互

<SfcPlayground :source="UploadAndRenderSource" anchor-id="examples-upload-and-render-sfc-source" />

[查看 Upload](/options/components/upload) - [查看 CustomRender](/options/components/custom-render)

## 嵌套与动态分组

使用 Group 填写订单信息, 通过 DynamicGroup 排列商品名称、数量与删除按钮; 支持添加商品、删除明细和提交校验, 不发送请求, 并生成稳定唯一 `id`

<SfcPlayground :source="NestedGroupsSource" anchor-id="examples-nested-groups-sfc-source" />

[查看 Group](/options/components/group) - [查看 DynamicGroup](/options/components/dynamic-group)

## 省市区联动

选择上级后异步加载下级选项, 自动清空失效的城市、区县和详细地址; 支持禁用未满足前置条件的字段、快速切换、清空选择和提交校验

<SfcPlayground :source="LinkedFieldsSource" anchor-id="examples-linked-fields-sfc-source" />

[查看省市区联动说明](/options/guide/business-scenarios#省市区联动)

## 选择人员后回填整张表单

人员为选填项, 可不选人员而直接填写, 也可选择后异步回填多个个人信息字段; 字段始终可编辑, 支持请求取消、错误重试、清空与提交校验; 不依赖真实接口

<SfcPlayground :source="PersonAutofillSource" anchor-id="examples-person-autofill-sfc-source" />

[查看整表回填说明](/options/guide/business-scenarios#选择人员后回填整张表单)

## 人员资料布局

姓名、性别、年龄和部门在左侧逐行填写, 右侧头像底部与部门对齐; 手机号、邮箱及其他信息在下方占整行, 不添加外层边框或分隔线; 窄屏自动上下排列, 支持本地头像预览、指定域名的邮箱补全、校验和重置

<SfcPlayground :source="PersonProfileLayoutSource" anchor-id="examples-person-profile-layout-sfc-source" />

[查看人员资料布局说明](/options/guide/business-scenarios#人员资料布局)

## 进阶入口

了解配置如何流转到字段状态、数据源和搜索结果, 可阅读 [实现原理](/options/guide/implementation)

需要编写自定义字段、表单容器或 UI 适配器时, 阅读 [进阶组合式 API](/options/advanced/composables)
