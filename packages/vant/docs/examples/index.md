# 示例

汇总本站全部 Vue SFC 示例; 与指南、组件页共用同一份完整源码, 可以直接编辑和运行; 示例不调用真实业务接口

<script setup>
import SfcPlayground from '../vue-components/sfc-playground.vue';
import Basic from '../vue-components/examples/basic-form.vue?raw';
import QuickStart from '../vue-components/examples/quick-start.vue?raw';
import FormSlots from '../vue-components/examples/form-slots.vue?raw';
import SharedProps from '../vue-components/examples/shared-props.vue?raw';
import SharedSlots from '../vue-components/examples/shared-slots.vue?raw';
import Choice from '../vue-components/examples/choice-controls.vue?raw';
import SingleRadio from '../vue-components/examples/single-radio.vue?raw';
import Selection from '../vue-components/examples/selection-controls.vue?raw';
import Dates from '../vue-components/examples/date-controls.vue?raw';
import Keyboards from '../vue-components/examples/keyboard-controls.vue?raw';
import Upload from '../vue-components/examples/upload-and-render.vue?raw';
import Signature from '../vue-components/examples/signature.vue?raw';
import Groups from '../vue-components/examples/nested-groups.vue?raw';
import LinkedFields from '../vue-components/examples/linked-fields.vue?raw';
import PersonAutofill from '../vue-components/examples/person-autofill.vue?raw';
import Profile from '../vue-components/examples/person-profile-layout.vue?raw';
</script>

## 基础表单

将一个输入字段写入外部 `model`, 不使用默认 `v-model`

<SfcPlayground :source="Basic" anchor-id="examples-basic-sfc-source" />

[查看简介](/options/guide/introduction)

## 提交、校验与重置

填写表单后提交查看校验结果, 点击重置恢复初始值

<SfcPlayground :source="QuickStart" anchor-id="examples-quick-start-sfc-source" />

[查看快速上手](/options/guide/quick-start)

## 表单插槽

用 `prepend` 展示前置说明, 默认插槽承载提交与重置按钮

<SfcPlayground :source="FormSlots" anchor-id="examples-form-slots-sfc-source" />

[查看 HForm](/options/guide/form)

## 通用字段属性 (Props)

初始值、函数配置与动态隐藏

<SfcPlayground :source="SharedProps" anchor-id="examples-shared-props-sfc-source" />

[查看通用字段属性 (Props)](/options/shares/share-props)

## 字段与透传插槽

区分 Field `slots` 和控件专属 `stepperSlots`, 用 `plain.change` 更新值

<SfcPlayground :source="SharedSlots" anchor-id="examples-shared-slots-sfc-source" />

[查看通用字段插槽 (Slots)](/options/shares/share-slots)

## 勾选、开关与数值

Checkbox、CheckboxGroup、RadioGroup、Switch、Stepper、Rate 和 Slider

<SfcPlayground :source="Choice" anchor-id="examples-choice-sfc-source" />

[查看 Checkbox](/options/components/checkbox) - [查看 RadioGroup](/options/components/radio-group) - [查看 Stepper](/options/components/stepper)

## 单个 Radio 的上下文

单个 Radio 显式放在 `VanRadioGroup` 内; 普通单选列表优先使用上一节的 `radio-group`

<SfcPlayground :source="SingleRadio" anchor-id="examples-single-radio-sfc-source" />

[查看 Radio](/options/components/radio)

## 选择与分类

Picker 提交数组, Cascader 默认提交末级标识, Area 提交编码, TreeSelect 根据值形状区分单选与多选

<SfcPlayground :source="Selection" :min-height="380" anchor-id="examples-selection-sfc-source" />

[查看 Picker](/options/components/picker) - [查看 Cascader](/options/components/cascader) - [查看 Area](/options/components/area) - [查看 TreeSelect](/options/components/tree-select)

## 日期与时间

展示 Vant 4 独立日期、时间和组合选择器; Vant 3 DatetimePicker 不在本预览中运行

<SfcPlayground :source="Dates" :min-height="380" anchor-id="examples-dates-sfc-source" />

[查看 DatePicker](/options/components/date-picker) - [查看 TimePicker](/options/components/time-picker) - [查看日期时间组合](/options/components/date-time-picker-group)

## 数字与密码键盘

<SfcPlayground :source="Keyboards" :min-height="420" anchor-id="examples-keyboards-sfc-source" />

[查看 NumberKeyboard](/options/components/number-keyboard) - [查看 PasswordInput](/options/components/password-input)

## 文件读取与自定义渲染

方形虚线入口在本地读取最多两张图片, 检查类型和 2MB 大小限制; 会议室资源卡片支持搜索、确认、更换、移除、校验和重置, 不发送上传请求

<SfcPlayground :source="Upload" anchor-id="examples-upload-sfc-source" />

[查看 Upload](/options/components/upload) - [查看 CustomRender](/options/components/custom-render)

## 手写签名

在画布上绘制, 停笔后生成本地图片; 可通过表单重置清空, 不上传签名

<SfcPlayground :source="Signature" anchor-id="examples-signature-sfc-source" />

[查看 Signature](/options/components/signature)

## 嵌套与动态分组

布局组不虚构字段; 动态明细使用稳定 ID, 可添加、删除到空数组再恢复添加, 并通过 Vant 规则校验

<SfcPlayground :source="Groups" anchor-id="examples-groups-sfc-source" />

[查看 Group](/options/components/group) - [查看 CellGroup](/options/components/cell-group) - [查看 DynamicGroup](/options/components/dynamic-group)

## 省市区联动

先选省份再选城市和区县, 切换上级会清空下级及详细地址; 延迟加载带请求序号和上级值检查, 快速切换不会被旧响应覆盖; Picker 每一列的值都是数组

<SfcPlayground :source="LinkedFields" :min-height="380" anchor-id="examples-linked-fields-sfc-source" />

## 选择人员后回填整张表单

人员选填, 不选择也能直接编辑个人信息; 张三查询较慢, 李四较快, 王五首次失败后可重试; 选择、清空或重置会取消旧查询, 请求期间手动编辑的字段不会被回填覆盖

<SfcPlayground :source="PersonAutofill" :min-height="380" anchor-id="examples-person-autofill-sfc-source" />

## 人员资料布局

左侧姓名、性别、年龄和部门, 右侧虚线加号头像框; 手机号、邮箱和其他信息在下方全宽展示; 无额外分区标题或外框, 窄屏自动上下排列, 头像只在本地预览

<SfcPlayground :source="Profile" :min-height="380" anchor-id="examples-profile-sfc-source" />

## 继续阅读

- [实现原理](/options/guide/implementation)
- [进阶组合式 API](/options/advanced/composables)
