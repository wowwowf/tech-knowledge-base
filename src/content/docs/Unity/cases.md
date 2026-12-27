---
title: 项目实践案例
description: 《还昼》的森林镜头跟随谁？
sidebar:
  order: 6
tableOfContents: false
---

## 从摄像机找到玩家

在《还昼》的正式森林教学快照里，玩家对象叫 `TestPlayer`。只看名字，容易把它当成废弃的测试物体。怎样核实它的用途？

1. 在 Hierarchy 中选中 `Main Camera`。
2. 在 Inspector 找到 Camera Orbit。它是项目里负责环绕镜头的脚本组件。
3. 查看 Target（跟随目标）。这里指向 `TestPlayer` 的 Transform，也就是记录位置、旋转和缩放的组件。
4. 再选中 `TestPlayer`，查看 Player Move 移动脚本。

**能得出的结论**　这份场景配置把相机的跟随目标设为玩家。要判断镜头在遇到墙时是否平稳，还需要实际观察游戏表现。

**换个问题**　如果你只知道项目安装了 Cinemachine 镜头工具，能据此判断这台相机一定使用了它吗？你还会检查哪里？

[返回第一课](../basics/editor/)
