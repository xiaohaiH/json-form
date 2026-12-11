# 业务场景示例

本页演示多个字段一起工作的完整表单, 包括省市区联动、选中人员后异步回填整张表单, 以及个人资料与头像的分区布局; 示例可以直接编辑运行, 不依赖真实接口

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import LinkedFieldsSource from '../../vue-components/examples/linked-fields.vue?raw';
import PersonAutofillSource from '../../vue-components/examples/person-autofill.vue?raw';
import PersonProfileLayoutSource from '../../vue-components/examples/person-profile-layout.vue?raw';
</script>

## 省市区联动

适合收货地址、组织层级等上级选择决定下级选项的场景; 本例不仅改变下拉选项, 还会清空不再有效的下级字段和详细地址

<SfcPlayground :source="LinkedFieldsSource" anchor-id="linked-fields-sfc-source" />

### 操作步骤

1. 选择省份, 等待城市选项加载, 再选择城市和区县
2. 填写详细地址, 点击"校验并提交"查看完整数据; 本示例不发送提交请求
3. 更换省份, 观察城市、区县和详细地址被清空; 更换城市或区县也会清空受影响的字段
4. 快速切换省份或清空选择, 确认不会显示旧请求的选项; 点击"重置"可以重新开始

### 配置要点

- `depend: true` 和 `dependFields` 声明字段值的依赖关系; 上级变化时, 库会清空当前字段并再次调用它的 `getOptions`
- 城市依赖省份; 区县依赖省份和城市; 详细地址依赖省、市、区, 避免保留与新地址不一致的内容
- `defineOption(({ query }) => [...])` 根据上级是否有值控制下级禁用状态和占位文字
- `getOptions(callback, query)` 使用当前上级值查询选项; 没有上级值时调用 `callback([])`, 清空选项并结束加载
- 模拟请求取消未完成的定时器, 同时检查请求编号和当前上级值; 换成真实接口时, 也应取消旧请求或忽略过期结果

::: tip 字段值依赖与选项依赖

本例依赖的是省份、城市的选中值, 使用 `depend` 即可; 只有当前字段需要监听另一个字段的选项列表变化时才使用 `optionsDepend`, 不需要为所有联动都同时开启两者

:::

默认重置行为会清空字段; 若需保留用户已填内容, 可按实际业务设置 `resetByDependValueChange: false`; 详细参数见 [通用字段属性](../shares/share-props.md#字段联动-depend-dependfields)

## 选择人员后回填整张表单

适合选择客户后填写联系人信息、选择员工后填写申请信息等场景; "人员"为选填项, 可以不选人员而直接填写个人信息, 也可以选择后查询并回填多个字段; 所有个人信息字段始终可编辑

<SfcPlayground :source="PersonAutofillSource" anchor-id="person-autofill-sfc-source" />

### 操作步骤

1. 选择李四, 等待查询完成; 姓名、年龄、部门、手机号和邮箱会一起写入表单
2. 修改姓名或联系方式, 点击"校验并提交"查看修改后的数据; 也可不选择人员, 直接填写姓名等信息并提交; 本示例不发送提交请求
3. 先选择张三, 在 1.2 秒内切换到李四, 验证较慢的旧请求不会覆盖当前人员的信息
4. 查询期间清空人员或点击"清空表单", 验证旧请求不会重新填入已经清空的表单
5. 选择王五, 第一次查询会模拟失败; 点击"重试查询"后可以正常回填

### 回填方式

本例使用 [HForm 的 `model`](./form.md#model), 而不是 `backfill`; 因为这是持续编辑的表单, 不是通过 `@search` 输出结果的筛选表单

- 监听 `formData.personId`, 因而用户选择、清空选择或外部代码修改这个字段都会触发查询流程
- 人员不是必填项, 不限制个人信息字段的编辑; 只有查询期间暂时禁用提交按钮, 避免提交尚未完成回填的数据
- 每次查询先清空旧的个人信息; 请求返回时, 只回填仍与请求开始时相同的字段, 保留期间已经改变的手动输入
- 接口成功后, 使用 `Object.assign(formData, updates)` 更新已有的响应式对象; 不替换 `formData` 引用, 也不把整个资料对象赋给人员 ID 字段
- `watch` 的清理回调通过 `AbortController` 取消旧请求; 返回结果时还会检查请求状态和当前人员, 避免错误回填
- 组件卸载时, Vue 会清理这个在 `setup()` 中创建的监听, 并取消未完成请求
- 查询失败时保留人员选择并显示错误, 仍可手动编辑和提交, 也可重试; 清空人员选择会清空关联信息, 之后仍可重新手动填写
- 回填的模拟邮箱和用户继续编辑的邮箱均提示并仅接受 `qq.com`、`163.com`、`gmail.com`、`2925.com`、`168.com`

::: warning 替换真实接口时

模拟接口的 `profile` 只包含允许回填的字段; 实际接口可能返回更多数据, 应先显式提取姓名、年龄、部门等字段, 再写入 `formData`, 不要让接口意外覆盖 `personId` 或其他业务状态

实际请求应把 `signal` 交给支持取消请求的客户端, 例如 `fetch(url, { signal })`; 如果客户端不支持取消, 仍需通过请求编号或失效标记忽略旧结果, 包括旧请求的错误和加载状态

:::

`plain.change(value)` 只更新当前字段, 不会自动把对象拆分到整张表单; 单个控件返回数组并拆分到多个字段时使用 [`fields`](../shares/share-props.md#一个控件对应多个字段-fields), 接口资料回填则直接更新 `model`

## 人员资料布局

<SfcPlayground :source="PersonProfileLayoutSource" anchor-id="person-profile-layout-sfc-source" />

### 布局方式

- 所有区域都在同一个 `HForm` 中, 共用同一份 `model`, 统一校验、提交和重置; 页面不额外显示分区标题, 所有填写字段均提供 placeholder
- 上半区通过 `Group` 和 CSS Grid 划分为资料与头像两列; 左侧依次填写姓名、性别、年龄和部门, 右侧头像随整个左侧分组拉伸, 上传框底部与部门字段底部对齐
- 预览宽度达到 560px 时显示左右布局, 更窄时自动上下排列; 左侧字段始终按单列排列
- 手机号、邮箱、联系地址、紧急联系人、联系电话和备注放在下方, 各占整行; 不添加外层边框或分隔线, 上下字段以一致的间距自然衔接
- 头像使用 `CustomRender` 接入字段状态; `renderFormItem: false` 避免额外的表单项标签占据头像栏空间
- 邮箱使用 `Autocomplete`, 输入账号时提示 `qq.com`、`163.com`、`gmail.com`、`2925.com`、`168.com` 五种域名; 输入部分域名时继续过滤候选项, 同时通过格式和域名校验限制提交, 不能仅依赖提示列表

### 操作步骤

1. 填写姓名等个人资料和下方其他信息, 所有输入字段均可编辑
2. 点击右侧虚线方框中的加号, 选择本地 JPG、PNG 或 WebP 图片预览头像, 文件不超过 2MB; 点击图片可替换头像, 点击右上角关闭图标可移除, 头像非必填
3. 邮箱输入 `123456` 时, 下方提示 `123456@qq.com` 等五个完整地址; 可以选择提示, 也可直接输入允许的完整邮箱; 邮箱仍为选填项, 但填写其他域名、子域名或不完整地址时不能提交
4. 点击"校验并提交"验证姓名和联系方式; 本示例不发送请求
5. 点击"重置"清空两个区域的输入和头像; 替换、移除、重置或卸载时都会释放本地预览地址

::: warning 头像仅用于本地预览

`avatar` 保存的是 `URL.createObjectURL(file)` 创建的临时地址, 不能作为服务器上的头像地址永久保存; 实际业务需上传文件并取得服务端地址后再提交表单, 文件类型和大小也需在服务端再次校验

:::

## 相关文档

- [HForm](./form.md): `model`、`backfill`、校验与重置
- [通用字段属性](../shares/share-props.md): `depend`、`getOptions` 与 `fields`
- [Select](../components/select.md): 下拉控件属性与插槽
- [全部示例](../../examples/index.md): 基础控件、动态分组与业务场景
