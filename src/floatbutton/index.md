---
title: FloatButton 浮动按钮
description: 浮动操作按钮，常用于页面右下角，提供常用操作入口。
demo:
  cols: 2
---

## 何时使用

- 需要在页面固定位置（如右下角）提供常用操作。
- 需要悬浮的快捷操作入口。

## 代码演示

<code src="./demos/demo1.tsx" title="最简单的用法" description="只需传入 icon 即可渲染一个基础悬浮按钮" iframe="300">基本</code>
<code src="./demos/demo2.tsx" title="类型" description="通过 type 属性切换不同风格" iframe="300" >类型</code>
<code src="./demos/demo3.tsx" title="形状" description="通过 shape 属性切换圆形或方形" iframe="300" >形状</code>
<code src="./demos/demo4.tsx" title="描述" description="通过 description 属性设置按钮文字" iframe="300" >描述</code>
<code src="./demos/demo5.tsx" title="气泡卡片" description="通过 tooltip 属性开启气泡卡片" iframe="300" >气泡卡片</code>
<code src="./demos/demo6.tsx" title="浮动按钮组" description="使用 FloatButton.Group 组合多个按钮，并可统一设置 shape" iframe="300" >浮动按钮组</code>
<code src="./demos/demo7.tsx" title="菜单模式" description="通过 trigger 属性切换 hover/click 菜单模式" iframe="300" >菜单模式</code>
<code src="./demos/demo8.tsx" title="受控模式" description="通过 open/onOpenChange 受控菜单显隐" iframe="300" >受控模式</code>
<code src="./demos/demo9.tsx" title="回到顶部" description="页面滚动到一定高度后出现，点击可返回顶部" iframe="300" >回到顶部</code>
<code src="./demos/demo10.tsx" title="徽标数" description="通过 badge 属性设置右上角数字徽标" iframe="300" >徽标数</code>

## API

### FloatButton
| 参数         | 说明               | 类型                              | 默认值      |
| ------------ | ------------------ | --------------------------------- | ----------- |
| icon         | 按钮图标           | ReactNode                         | -           |
| description  | 按钮下方描述       | ReactNode                         | -           |
| tooltip      | 悬浮提示           | ReactNode                         | -           |
| badge        | 角标/徽标          | number \| ReactNode               | -           |
| type         | 按钮类型           | 'default' \| 'primary'            | 'default'   |
| shape        | 形状               | 'circle' \| 'square'              | 'circle'    |
| onClick      | 点击事件           | () => void                        | -           |
| loading      | 是否加载中         | boolean                           | false       |
| disabled     | 是否禁用           | boolean                           | false       |
| style        | 自定义样式         | React.CSSProperties               | -           |
| className    | 自定义类名         | string                            | -           |
| right        | 距离右侧像素       | number                            | 40          |
| bottom       | 距离底部像素       | number                            | 40          |

### FloatButton.Group
| 参数         | 说明               | 类型                              | 默认值      |
| ------------ | ------------------ | --------------------------------- | ----------- |
| children     | 按钮组内容         | ReactNode                         | -           |
| shape        | 形状               | 'circle' \| 'square'              | 'circle'    |
| style        | 自定义样式         | React.CSSProperties               | -           |
| className    | 自定义类名         | string                            | -           |
| trigger      | 展开方式           | 'click' \| 'hover'                | 'click'     |
| open         | 展开受控           | boolean                           | -           |
| onOpenChange | 展开状态回调       | (open: boolean) => void           | -           |
| right        | 距离右侧像素       | number                            | 40          |
| bottom       | 距离底部像素       | number                            | 40          |

## 样式覆盖
可通过 className、style 属性自定义样式。

## 注意事项
- 建议用于页面右下角等固定区域。
- 按钮组建议不超过 5 个按钮。
