---
title: 第二阶段 · C# 与运行原理
description: 从一次按键追踪到游戏状态变化
sidebar:
  order: 3
tableOfContents: false
---

**核心问题**　关闭机关界面时，为什么同一次 Esc 不应该再打开暂停菜单？

1. 从角色速度读懂变量、类型、条件判断和方法。用一瓶药的数量变化理解类、对象和引用。
2. 认识 MonoBehaviour，也就是许多 Unity 组件脚本继承的基础类。逐个观察 Awake、Start、Update、FixedUpdate 和 LateUpdate 在什么时候运行。
3. 把输入、时间、物理和碰撞联系起来。画出探索、交互、暂停和切换场景时分别允许哪些操作。
4. 学习序列化，即把数据转换成可保存的形式。区分 ScriptableObject 配置资源、当前玩家状态和存档。

**自测**　药品说明写着恢复 30 点生命，玩家手里有两瓶。哪些数据可以让所有玩家共用？哪些必须跟随存档？
