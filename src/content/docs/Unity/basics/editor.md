---
title: 第 01 课 · 认识 Unity 编辑器
description: 用六个窗口找到玩家、查看参数并判断问题
sidebar:
  order: 9
update:
  date: "2026-12-27"
  note: 用六个窗口认识 Unity 编辑器
---

**目标**　有人说“玩家走得太快了”。即使暂时看不懂 C#，你也能找到负责移动的对象，查看它的速度设置。预计用时 15～20 分钟。

## 先找对象，再看设置

**必须掌握**　Hierarchy（层级窗口）列出已打开场景中的游戏对象。单击一个对象，未锁定的 Inspector（检视面板）会显示它的组件和设置。组件是附加在对象上的功能或数据，例如记录位置的 Transform。

| 想做什么 | 去哪个窗口 | 观察什么 |
| --- | --- | --- |
| 在场景里找玩家 | Hierarchy | 对象名和上下级关系 |
| 查看玩家速度 | Inspector | 移动组件里的速度参数 |
| 从空中观察道路 | Scene | 开发者可以自由调整的视角 |
| 看玩家能看到的画面 | Game | 游戏摄像机生成的画面 |
| 找一份石头模型 | Project | 工程里可以重复使用的资源 |
| 查找运行信息 | Console | 普通日志、警告和错误 |

## 两组容易混淆的窗口

**Scene 与 Game**　想象你站在摄影师旁边。你走到高处，架在原地的相机仍然朝着原来的方向。只移动 Scene 的观察视角，通常不会改变 Game 画面。

**Project 与 Hierarchy**　一份模型资源可以被多个场景对象引用。引用就是“这个设置指向谁”。每块石头可以有自己的位置，同时使用同一个模型。

## 《还昼》观察练习

在已经打开的森林场景中，单击 Hierarchy 里的 `TestPlayer`，在 Inspector 找到 Player Move，观察 Walk Speed（步行速度）。再单击 `Main Camera`，看看哪些项目消失了，哪些还在。

没有这份工程时，在任意已打开的练习场景中选两个对象，比较面板顶部的名称和组件列表即可。**只观察，不改值、不删除、不播放。**

**建议了解**　[相机怎样找到玩家](../../cases/)。脚本语法和画面生成原理可以暂时跳过。

## 闭卷复习

1. 想找场景里的玩家，先去哪里？
2. 选中玩家后，在哪查看速度？
3. 为什么飞到地图上空后，游戏画面可能没变？
4. 500 个彼此独立的石头对象共用一份模型。资源和对象各有多少？只移除其中一个对象会怎样？
5. 使用一瓶药却扣了两瓶，控制台没有报错。功能能通过验收吗？

<details>
<summary>先自己回答，再展开核对</summary>

1. 在 Hierarchy 找场景中的对象。
2. 在 Inspector 查看移动组件暴露出来的参数。
3. Scene 观察视角变了，游戏摄像机没有移动。
4. 题设中有 1 份模型资源、500 个对象。只移除一个独立对象后，还剩 499 个，原模型资源保留。删除共享资源则可能影响全部引用它的对象。无需实际删除来验证。
5. 不能。扣除数量与预期不符，属于逻辑错误。还要比较操作前后的库存。

</details>

## Unity 6.6 官方手册

[Hierarchy](https://docs.unity3d.com/6000.6/Documentation/Manual/Hierarchy.html) · [Inspector](https://docs.unity3d.com/6000.6/Documentation/Manual/UsingTheInspector.html) · [Scene](https://docs.unity3d.com/6000.6/Documentation/Manual/UsingTheSceneView.html) · [Game](https://docs.unity3d.com/6000.6/Documentation/Manual/GameView.html) · [Project](https://docs.unity3d.com/6000.6/Documentation/Manual/ProjectView.html) · [Console](https://docs.unity3d.com/6000.6/Documentation/Manual/Console.html)

[查看学习路线](../../roadmap/) · [查术语](../../glossary/)
