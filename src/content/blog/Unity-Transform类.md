---
title: "Unity--Transform类"
slug: "Unity-Transform类"
excerpt: "在Unity3D中， Transform 类是游戏对象（GameObject）的一个核心组件，它负责管理对象的空间变换信息。几乎每个游戏对象都包含一个Transform组件，因…"
date: 2026-01-30
readMinutes: 3
category: "游戏"
tags:
  - "Unity"
cover:
  from: "#ffb76b"
  to: "#ff6b6b"
  glyph: "🎮"
---

在Unity3D中，`Transform` 类是游戏对象（GameObject）的一个核心组件，它负责管理对象的空间变换信息。几乎每个游戏对象都包含一个Transform组件，因为它定义了对象在3D空间中的位置、旋转和缩放。本文将详细介绍Transform类的作用、影响的属性、在脚本中的调用方式以及如何修改其字段，并提供示例代码。

## Transform 类的作用

Transform类是Unity中用于表示和操作游戏对象空间属性的基础类。它允许开发者控制对象的：

- **位置（Position）**：对象在世界坐标系中的坐标。
- **旋转（Rotation）**：对象的朝向，以欧拉角或四元数表示。
- **缩放（Scale）**：对象的尺寸变化。

Transform不仅影响对象本身，还会影响其子对象，形成一个层次结构（Hierarchy）。父对象的变换会传递给子对象，这使得构建复杂的对象关系（如角色模型的骨骼系统）成为可能。此外，Transform还提供了一些实用方法，如移动、旋转和查找子对象等。

## Transform 能影响到对象的什么属性

Transform直接影响对象的以下属性：

- **位置（Position）**：决定对象在场景中的坐标。修改位置会改变对象在世界空间中的位置。
- **旋转（Rotation）**：控制对象的朝向。旋转可以是局部（相对于父对象）或全局的。
- **缩放（Scale）**：改变对象的尺寸。缩放可以是非均匀的（X、Y、Z轴不同），但会影响子对象的继承。
- **子对象继承**：子对象的Transform会相对于父对象计算，这意味着移动父对象会带动所有子对象。
- **渲染和物理**：位置和旋转影响对象的渲染位置和碰撞检测；缩放影响模型的视觉大小和物理体积。

需要注意的是，Transform的变化会触发Unity的渲染更新和物理模拟，因此频繁修改可能影响性能。

## 在脚本中怎么调用Transform

在Unity脚本中，每个继承自`MonoBehaviour`的脚本都可以通过`transform`属性访问当前游戏对象的Transform组件。这个属性是自动提供的，无需手动获取。

```csharp
using UnityEngine;

public class ExampleScript : MonoBehaviour
{
    void Start()
    {
        // 获取当前对象的Transform
        Transform myTransform = transform;
        
        // 输出当前位置
        Debug.Log("Position: " + myTransform.position);
    }
}
```

如果需要访问其他对象的Transform，可以通过`GetComponent<Transform>()`或直接引用：

```csharp
public GameObject otherObject;
Transform otherTransform = otherObject.transform;
```

此外，还有其他方式获取指定对象的Transform：

### 通过名称查找对象

```csharp
using UnityEngine;

public class FindByName : MonoBehaviour
{
    void Start()
    {
        // 通过名称查找GameObject，然后获取其Transform
        GameObject targetObject = GameObject.Find("MyObjectName");
        if (targetObject != null)
        {
            Transform targetTransform = targetObject.transform;
            Debug.Log("Found object position: " + targetTransform.position);
        }
    }
}
```

### 通过标签查找对象

```csharp
using UnityEngine;

public class FindByTag : MonoBehaviour
{
    void Start()
    {
        // 通过标签查找GameObject，然后获取其Transform
        GameObject targetObject = GameObject.FindWithTag("Player");
        if (targetObject != null)
        {
            Transform targetTransform = targetObject.transform;
            Debug.Log("Player position: " + targetTransform.position);
        }
    }
}
```

### 通过路径查找对象（在Hierarchy中）

```csharp
using UnityEngine;

public class FindByPath : MonoBehaviour
{
    void Start()
    {
        // 通过路径查找GameObject（相对于根对象）
        Transform targetTransform = transform.Find("ChildObject/GrandChild");
        if (targetTransform != null)
        {
            Debug.Log("GrandChild position: " + targetTransform.position);
        }
    }
}
```

### 通过GetComponent获取（如果对象有多个组件）

```csharp
using UnityEngine;

public class GetComponentExample : MonoBehaviour
{
    void Start()
    {
        // 获取当前对象的Transform组件（虽然通常不需要）
        Transform myTransform = GetComponent<Transform>();
        
        // 获取其他组件的Transform（例如从Rigidbody获取）
        Rigidbody rb = GetComponent<Rigidbody>();
        if (rb != null)
        {
            Transform rbTransform = rb.transform;
        }
    }
}
```

### 通过Inspector拖拽引用（推荐方式）

在脚本中声明public变量，然后在Inspector中拖拽对象：

```csharp
using UnityEngine;

public class InspectorReference : MonoBehaviour
{
    public Transform targetTransform; // 在Inspector中拖拽赋值

    void Update()
    {
        if (targetTransform != null)
        {
            // 使用引用的Transform
            transform.position = targetTransform.position;
        }
    }
}
```

这些方法各有优缺点：Find方法简单但性能较低（尤其在Update中），Inspector引用高效且安全。建议在性能敏感场景使用引用方式。

## 怎么修改Transform相应的字段

Transform的字段可以通过赋值来修改。主要的字段包括：

- `position`：Vector3类型，表示位置。
- `rotation`：Quaternion类型，表示旋转（推荐使用四元数避免万向节锁）。
- `localPosition`、`localRotation`、`localScale`：相对于父对象的局部变换。
- `scale`：Vector3类型，表示缩放。

修改时，可以直接赋值或使用方法。

### 示例代码：修改位置

```csharp
using UnityEngine;

public class MoveObject : MonoBehaviour
{
    void Update()
    {
        // 每帧向右移动对象
        transform.position += Vector3.right * Time.deltaTime;
    }
}
```

### 示例代码：修改旋转

```csharp
using UnityEngine;

public class RotateObject : MonoBehaviour
{
    public float speed = 50f;

    void Update()
    {
        // 每帧绕Y轴旋转
        transform.Rotate(Vector3.up, speed * Time.deltaTime);
    }
}
```

### 示例代码：修改缩放

```csharp
using UnityEngine;

public class ScaleObject : MonoBehaviour
{
    void Start()
    {
        // 将对象放大2倍
        transform.localScale = new Vector3(2f, 2f, 2f);
    }
}
```

### 示例代码：使用方法移动和旋转

```csharp
using UnityEngine;

public class TransformMethods : MonoBehaviour
{
    public float moveSpeed = 5f;
    public float rotateSpeed = 100f;

    void Update()
    {
        // 使用Translate移动（相对于自身坐标）
        if (Input.GetKey(KeyCode.W))
        {
            transform.Translate(Vector3.forward * moveSpeed * Time.deltaTime);
        }

        // 使用Rotate旋转
        if (Input.GetKey(KeyCode.A))
        {
            transform.Rotate(Vector3.up, -rotateSpeed * Time.deltaTime);
        }
    }
}
```

### 示例代码：处理父子关系

```csharp
using UnityEngine;

public class ParentChildExample : MonoBehaviour
{
    public Transform childObject;

    void Start()
    {
        // 设置子对象
        childObject.SetParent(transform);
        
        // 设置局部位置
        childObject.localPosition = new Vector3(1f, 0f, 0f);
    }
}
```

## 注意事项

- **性能优化**：频繁修改Transform可能导致性能问题。考虑使用缓存或在FixedUpdate中处理物理相关变换。
- **四元数 vs 欧拉角**：对于旋转，推荐使用`Quaternion`而不是欧拉角，以避免万向节锁。
- **局部 vs 全局**：`localPosition`等是相对于父对象的，而`position`是世界坐标。
- **变换顺序**：缩放、旋转、位置的顺序很重要，Unity按缩放→旋转→位置的顺序应用变换。

通过掌握Transform类，你可以灵活控制游戏对象的位置、朝向和大小，实现各种动态效果。希望本文对你理解Unity的Transform有所帮助！
