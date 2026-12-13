---
title: "C++缓存算法——LRU篇"
slug: "C-缓存算法——LRU篇"
excerpt: "LRU（Least Recently Used，最近最少使用）是一种常用的缓存淘汰算法，用于在有限的缓存空间中管理数据。当缓存空间已满时，LRU算法会淘汰最久未被使用的数据，以…"
date: 2026-02-05
readMinutes: 12
category: "算法"
tags:
  - "C++"
  - "缓存算法"
  - "LRU"
  - "数据结构"
cover:
  from: "#ffcf66"
  to: "#ff7a45"
  glyph: "🧠"
---

## C++缓存算法——LRU篇

## 概述

LRU（Least Recently Used，最近最少使用）是一种常用的缓存淘汰算法，用于在有限的缓存空间中管理数据。当缓存空间已满时，LRU算法会淘汰最久未被使用的数据，以腾出空间存储新的数据。

LRU缓存算法因其简单高效的特点，被广泛应用于各种系统和中间件中，如操作系统的内存管理、数据库的缓冲池、Web服务器的缓存、浏览器的历史记录等。

本文将详细阐述LRU缓存算法的核心思想、应用场景、实现原理，并使用C++语言实现一个完整的LRU缓存，同时提供详细的示例代码辅助理解。

## 目录

1. [LRU缓存算法的核心思想](#核心思想)
2. [LRU缓存算法的应用场景](#应用场景)
3. [使用LRU缓存算法的中间件和系统](#使用的中间件)
4. [LRU缓存算法的C++实现](#c++实现)
5. [LRU缓存算法的复杂度分析](#复杂度分析)
6. [LRU缓存算法的优缺点](#优缺点)

## 核心思想

LRU缓存算法的核心思想是：**当缓存空间已满时，淘汰最久未被使用的数据**。

### 基本原理

LRU算法基于一个简单的观察：最近被使用的数据在未来一段时间内被再次使用的概率较高，而最久未被使用的数据在未来一段时间内被再次使用的概率较低。因此，当缓存空间不足时，应该优先淘汰最久未被使用的数据。

### 工作流程

LRU缓存算法的工作流程如下：

1. **查找数据**：当需要访问一个数据时，首先在缓存中查找。如果数据存在（缓存命中），则将该数据标记为最近使用，并返回数据。如果数据不存在（缓存未命中），则从数据源加载数据到缓存。

2. **插入数据**：当需要将新数据插入缓存时，如果缓存空间已满，则淘汰最久未被使用的数据，然后将新数据插入到缓存中，并标记为最近使用。

3. **更新数据**：当需要更新缓存中的数据时，更新数据内容，并将该数据标记为最近使用。

4. **淘汰数据**：当缓存空间已满，且需要插入新数据时，淘汰最久未被使用的数据。

### 数据结构选择

为了高效实现LRU缓存算法，需要选择合适的数据结构。理想的数据结构应该满足以下要求：

1. **快速查找**：能够在O(1)时间复杂度内查找数据。
2. **快速插入**：能够在O(1)时间复杂度内插入数据。
3. **快速删除**：能够在O(1)时间复杂度内删除最久未被使用的数据。
4. **快速更新**：能够在O(1)时间复杂度内将数据标记为最近使用。

常见的实现方式是使用**哈希表**和**双向链表**的组合：

- **哈希表**：用于快速查找数据，键为数据的键，值为双向链表中对应节点的指针。
- **双向链表**：用于维护数据的使用顺序，最近使用的数据放在链表头部，最久未使用的数据放在链表尾部。当需要淘汰数据时，直接删除链表尾部的节点。

### 操作示意图

以下是LRU缓存算法的操作示意图：

1. **初始状态**：缓存为空。
2. **插入数据A**：缓存未满，将A插入到链表头部。
3. **插入数据B**：缓存未满，将B插入到链表头部。
4. **访问数据A**：缓存命中，将A移到链表头部。
5. **插入数据C**：缓存未满，将C插入到链表头部。
6. **插入数据D**：缓存已满，淘汰链表尾部的B，将D插入到链表头部。
7. **访问数据C**：缓存命中，将C移到链表头部。
8. **插入数据E**：缓存已满，淘汰链表尾部的A，将E插入到链表头部。

通过这种方式，链表头部始终是最近使用的数据，链表尾部始终是最久未被使用的数据，从而实现了LRU缓存算法的核心思想。

## 应用场景

LRU缓存算法因其简单高效的特点，被广泛应用于各种系统和应用中。以下是LRU缓存算法的主要应用场景：

### 1. 操作系统内存管理

在操作系统中，内存是有限的资源，需要高效管理。当物理内存不足时，操作系统会使用LRU算法淘汰最久未被使用的内存页，将其换出到磁盘，以腾出空间给当前需要的内存页。这种机制被称为**页面置换算法**，是操作系统内存管理的重要组成部分。

### 2. 数据库缓存

数据库系统使用缓存来提高查询性能。例如，数据库的缓冲池（Buffer Pool）会缓存最近访问的数据页，当缓冲池空间不足时，使用LRU算法淘汰最久未被使用的数据页，以腾出空间存储新的数据页。这样可以减少磁盘I/O操作，提高数据库的查询速度。

### 3. Web服务器缓存

Web服务器使用缓存来存储最近访问的静态资源（如HTML、CSS、JavaScript文件、图片等）。当缓存空间不足时，使用LRU算法淘汰最久未被访问的资源，以腾出空间存储新的资源。这样可以减少对后端存储的访问，提高Web服务器的响应速度。

### 4. 浏览器缓存

浏览器使用缓存来存储最近访问的网页资源。当缓存空间不足时，使用LRU算法淘汰最久未被访问的资源，以腾出空间存储新的资源。这样可以减少网络请求，提高网页的加载速度。

### 5. 移动应用缓存

移动应用使用缓存来存储最近访问的数据，如用户配置、聊天记录、图片等。当缓存空间不足时，使用LRU算法淘汰最久未被使用的数据，以腾出空间存储新的数据。这样可以减少网络请求，提高应用的响应速度，同时减少数据流量消耗。

### 6. 分布式系统缓存

在分布式系统中，缓存是提高系统性能的重要手段。例如，分布式缓存系统（如Redis、Memcached）会使用LRU算法来管理缓存空间，当缓存空间不足时，淘汰最久未被使用的数据。这样可以提高缓存的命中率，减少对后端存储的访问。

### 7. 编译器优化

编译器在优化代码时，会使用缓存来存储最近访问的变量和指令。当缓存空间不足时，使用LRU算法淘汰最久未被使用的变量和指令，以腾出空间存储新的变量和指令。这样可以提高编译器的执行速度。

### 8. 游戏开发

在游戏开发中，缓存是提高游戏性能的重要手段。例如，游戏引擎会使用缓存来存储最近使用的游戏资源（如纹理、模型、音效等）。当缓存空间不足时，使用LRU算法淘汰最久未被使用的资源，以腾出空间存储新的资源。这样可以减少磁盘I/O操作，提高游戏的加载速度和运行流畅度。

### 9. 实时系统

在实时系统中，缓存是提高系统响应速度的重要手段。例如，实时控制系统会使用缓存来存储最近访问的传感器数据和控制指令。当缓存空间不足时，使用LRU算法淘汰最久未被使用的数据，以腾出空间存储新的数据。这样可以提高系统的响应速度，确保系统能够及时处理实时事件。

### 10. 嵌入式系统

在嵌入式系统中，内存和存储资源通常比较有限，需要高效管理。例如，嵌入式设备的文件系统会使用LRU算法来管理缓存空间，当缓存空间不足时，淘汰最久未被使用的文件数据，以腾出空间存储新的文件数据。这样可以提高文件系统的访问速度，减少对存储设备的磨损。

## 使用的中间件

LRU缓存算法被广泛应用于各种中间件和系统中。以下是一些使用LRU缓存算法的常见中间件和系统：

### 1. Redis

Redis是一个开源的内存数据结构存储系统，常用作数据库、缓存和消息代理。Redis支持多种缓存淘汰策略，其中包括LRU算法。当Redis的内存使用达到配置的最大值时，会根据配置的淘汰策略淘汰数据，以腾出空间存储新的数据。

### 2. Memcached

Memcached是一个开源的分布式内存对象缓存系统，用于加速动态Web应用。Memcached使用LRU算法来管理缓存空间，当缓存空间不足时，淘汰最久未被使用的数据。

### 3. Apache HTTP Server

Apache HTTP Server是一个开源的Web服务器软件。Apache使用LRU算法来管理其内部缓存，如文件描述符缓存、连接缓存等。当缓存空间不足时，淘汰最久未被使用的缓存项。

### 4. Nginx

Nginx是一个开源的高性能Web服务器和反向代理服务器。Nginx使用LRU算法来管理其内部缓存，如文件缓存、连接缓存等。当缓存空间不足时，淘汰最久未被使用的缓存项。

### 5. MySQL

MySQL是一个开源的关系型数据库管理系统。MySQL的InnoDB存储引擎使用LRU算法来管理缓冲池（Buffer Pool），当缓冲池空间不足时，淘汰最久未被使用的数据页。

### 6. PostgreSQL

PostgreSQL是一个开源的关系型数据库管理系统。PostgreSQL使用LRU算法来管理共享缓冲区（Shared Buffer），当共享缓冲区空间不足时，淘汰最久未被使用的数据页。

### 7. MongoDB

MongoDB是一个开源的文档型NoSQL数据库。MongoDB使用LRU算法来管理其内部缓存，如WiredTiger存储引擎的缓存。当缓存空间不足时，淘汰最久未被使用的数据。

### 8. Elasticsearch

Elasticsearch是一个开源的分布式搜索和分析引擎。Elasticsearch使用LRU算法来管理其内部缓存，如字段数据缓存、查询缓存等。当缓存空间不足时，淘汰最久未被使用的缓存项。

### 9. Kafka

Kafka是一个开源的分布式流处理平台。Kafka使用LRU算法来管理其内部缓存，如生产者缓存、消费者缓存等。当缓存空间不足时，淘汰最久未被使用的缓存项。

### 10. ZooKeeper

ZooKeeper是一个开源的分布式协调服务。ZooKeeper使用LRU算法来管理其内部缓存，如会话缓存、数据缓存等。当缓存空间不足时，淘汰最久未被使用的缓存项。

## C++实现

现在，我们将使用C++语言实现一个完整的LRU缓存。我们将使用哈希表和双向链表的组合来实现，这是最常见也是最高效的实现方式。

### 实现思路

1. **双向链表节点**：定义一个双向链表节点结构，用于存储缓存数据和维护使用顺序。
2. **LRU缓存类**：实现一个LRU缓存类，包括插入、查找、更新和淘汰等操作。
3. **哈希表**：使用C++标准库中的`unordered_map`来实现快速查找。
4. **双向链表**：使用自定义的双向链表来维护数据的使用顺序。

### 代码实现

```cpp
#include <iostream>
#include <unordered_map>
#include <string>

// 双向链表节点结构
template <typename K, typename V>
struct Node {
    K key;
    V value;
    Node* prev;
    Node* next;
    
    Node(K k, V v) : key(k), value(v), prev(nullptr), next(nullptr) {}
};

// LRU缓存类
template <typename K, typename V>
class LRUCache {
private:
    int capacity;                  // 缓存容量
    Node<K, V>* head;              // 双向链表头部（最近使用）
    Node<K, V>* tail;              // 双向链表尾部（最久未使用）
    std::unordered_map<K, Node<K, V>*> cache;  // 哈希表，用于快速查找
    
    // 将节点移动到链表头部（标记为最近使用）
    void moveToHead(Node<K, V>* node) {
        if (node == head) {
            return;
        }
        
        // 从当前位置移除节点
        if (node->prev) {
            node->prev->next = node->next;
        }
        if (node->next) {
            node->next->prev = node->prev;
        }
        if (node == tail) {
            tail = node->prev;
        }
        
        // 将节点插入到链表头部
        node->prev = nullptr;
        node->next = head;
        if (head) {
            head->prev = node;
        }
        head = node;
        if (!tail) {
            tail = head;
        }
    }
    
    // 移除链表尾部节点（淘汰最久未使用）
    void removeTail() {
        if (!tail) {
            return;
        }
        
        Node<K, V>* temp = tail;
        if (tail->prev) {
            tail->prev->next = nullptr;
            tail = tail->prev;
        } else {
            head = tail = nullptr;
        }
        
        cache.erase(temp->key);
        delete temp;
    }
    
public:
    // 构造函数
    LRUCache(int cap) : capacity(cap), head(nullptr), tail(nullptr) {
        if (capacity <= 0) {
            throw std::invalid_argument("Capacity must be positive");
        }
    }
    
    // 析构函数
    ~LRUCache() {
        Node<K, V>* current = head;
        while (current) {
            Node<K, V>* next = current->next;
            delete current;
            current = next;
        }
    }
    
    // 查找数据
    V get(K key) {
        auto it = cache.find(key);
        if (it == cache.end()) {
            throw std::runtime_error("Key not found");
        }
        
        Node<K, V>* node = it->second;
        moveToHead(node);  // 将访问的节点标记为最近使用
        return node->value;
    }
    
    // 插入或更新数据
    void put(K key, V value) {
        auto it = cache.find(key);
        
        if (it != cache.end()) {
            // 数据已存在，更新值并标记为最近使用
            Node<K, V>* node = it->second;
            node->value = value;
            moveToHead(node);
        } else {
            // 数据不存在，创建新节点
            Node<K, V>* newNode = new Node<K, V>(key, value);
            
            // 如果缓存已满，淘汰最久未使用的数据
            if (cache.size() >= capacity) {
                removeTail();
            }
            
            // 将新节点插入到链表头部
            newNode->next = head;
            if (head) {
                head->prev = newNode;
            }
            head = newNode;
            if (!tail) {
                tail = head;
            }
            
            // 将新节点加入哈希表
            cache[key] = newNode;
        }
    }
    
    // 检查键是否存在
    bool contains(K key) {
        return cache.find(key) != cache.end();
    }
    
    // 获取缓存大小
    int size() {
        return cache.size();
    }
    
    // 打印缓存内容（从最近使用到最久未使用）
    void print() {
        Node<K, V>* current = head;
        std::cout << "Cache contents (LRU order): ";
        while (current) {
            std::cout << "[" << current->key << ": " << current->value << "] ";
            current = current->next;
        }
        std::cout << std::endl;
    }
};

// 测试代码
int main() {
    // 创建一个容量为3的LRU缓存
    LRUCache<int, std::string> cache(3);
    
    // 插入数据
    cache.put(1, "One");
    cache.print();  // 输出: Cache contents (LRU order): [1: One] 
    
    cache.put(2, "Two");
    cache.print();  // 输出: Cache contents (LRU order): [2: Two] [1: One] 
    
    cache.put(3, "Three");
    cache.print();  // 输出: Cache contents (LRU order): [3: Three] [2: Two] [1: One] 
    
    // 访问数据（会将数据标记为最近使用）
    std::string value = cache.get(1);
    std::cout << "Get key 1: " << value << std::endl;  // 输出: Get key 1: One
    cache.print();  // 输出: Cache contents (LRU order): [1: One] [3: Three] [2: Two] 
    
    // 插入新数据（会淘汰最久未使用的数据）
    cache.put(4, "Four");
    cache.print();  // 输出: Cache contents (LRU order): [4: Four] [1: One] [3: Three] 
    
    // 尝试访问已淘汰的数据
    try {
        value = cache.get(2);
        std::cout << "Get key 2: " << value << std::endl;
    } catch (const std::runtime_error& e) {
        std::cout << "Error: " << e.what() << std::endl;  // 输出: Error: Key not found
    }
    
    // 更新数据
    cache.put(3, "Updated Three");
    cache.print();  // 输出: Cache contents (LRU order): [3: Updated Three] [4: Four] [1: One] 
    
    // 检查键是否存在
    std::cout << "Contains key 1: " << (cache.contains(1) ? "Yes" : "No") << std::endl;  // 输出: Contains key 1: Yes
    std::cout << "Contains key 2: " << (cache.contains(2) ? "Yes" : "No") << std::endl;  // 输出: Contains key 2: No
    
    // 获取缓存大小
    std::cout << "Cache size: " << cache.size() << std::endl;  // 输出: Cache size: 3
    
    return 0;
}
```

### 代码解析

1. **双向链表节点**：`Node`结构体包含键、值、前驱指针和后继指针，用于存储缓存数据和维护使用顺序。

2. **LRU缓存类**：`LRUCache`类包含以下成员：
   - `capacity`：缓存容量
   - `head`：双向链表头部指针（最近使用的数据）
   - `tail`：双向链表尾部指针（最久未使用的数据）
   - `cache`：哈希表，用于快速查找

3. **核心方法**：
   - `moveToHead`：将节点移动到链表头部，标记为最近使用
   - `removeTail`：移除链表尾部节点，淘汰最久未使用的数据
   - `get`：查找数据，如果找到则标记为最近使用并返回
   - `put`：插入或更新数据，如果缓存已满则淘汰最久未使用的数据
   - `contains`：检查键是否存在
   - `size`：获取缓存大小
   - `print`：打印缓存内容

4. **测试代码**：测试代码展示了LRU缓存的基本操作，包括插入数据、访问数据、插入新数据（淘汰旧数据）、尝试访问已淘汰的数据、更新数据、检查键是否存在和获取缓存大小。

### 模板化设计

我们使用了C++的模板机制，使LRU缓存可以存储任意类型的键值对。例如，我们可以创建一个存储`std::string`键和`int`值的LRU缓存：

```cpp
LRUCache<std::string, int> cache(5);
cache.put("apple", 1);
cache.put("banana", 2);
cache.put("orange", 3);
```

### 性能优化

1. **使用`unordered_map`**：`unordered_map`提供了O(1)时间复杂度的查找操作，非常适合用于LRU缓存的快速查找。

2. **双向链表**：双向链表提供了O(1)时间复杂度的插入和删除操作，非常适合用于维护数据的使用顺序。

3. **内存管理**：在析构函数中释放所有节点的内存，避免内存泄漏。

4. **异常处理**：在构造函数和`get`方法中添加异常处理，提高代码的健壮性。

## 复杂度分析

### 时间复杂度

- **查找操作（get）**：O(1)。通过哈希表快速查找节点，然后通过双向链表将节点移动到头部，这两个操作的时间复杂度都是O(1)。

- **插入操作（put）**：O(1)。如果数据已存在，通过哈希表快速查找节点，然后更新值并将节点移动到头部，这两个操作的时间复杂度都是O(1)。如果数据不存在，创建新节点并插入到链表头部，同时添加到哈希表，这两个操作的时间复杂度都是O(1)。如果缓存已满，删除链表尾部节点并从哈希表中移除，这两个操作的时间复杂度都是O(1)。

- **更新操作**：O(1)。通过哈希表快速查找节点，然后更新值并将节点移动到头部，这两个操作的时间复杂度都是O(1)。

- **淘汰操作**：O(1)。删除链表尾部节点并从哈希表中移除，这两个操作的时间复杂度都是O(1)。

### 空间复杂度

- **空间复杂度**：O(capacity)。缓存的空间复杂度取决于缓存的容量，最多存储capacity个节点。

## 优缺点

### 优点

1. **简单高效**：LRU缓存算法的思想简单易懂，实现高效，时间复杂度为O(1)。

2. **命中率高**：LRU缓存算法基于最近使用的数据在未来一段时间内被再次使用的概率较高的观察，因此在大多数场景下具有较高的命中率。

3. **广泛应用**：LRU缓存算法被广泛应用于各种系统和应用中，如操作系统内存管理、数据库缓存、Web服务器缓存等。

4. **易于实现**：LRU缓存算法的实现相对简单，只需要哈希表和双向链表的组合即可。

### 缺点

1. **对突发访问模式不友好**：当遇到突发访问模式（如顺序访问大量新数据）时，LRU缓存算法会淘汰所有旧数据，导致缓存命中率急剧下降。

2. **实现复杂度较高**：相比其他简单的缓存淘汰算法（如FIFO、LFU），LRU缓存算法的实现复杂度较高，需要维护双向链表和哈希表。

3. **内存开销较大**：LRU缓存算法需要维护双向链表和哈希表，内存开销较大。

4. **不适合长时间未使用但未来会频繁使用的数据**：LRU缓存算法会淘汰最久未使用的数据，即使这些数据在未来会频繁使用。

### 改进版本

为了克服LRU缓存算法的缺点，人们提出了多种改进版本：

1. **LRU-K**：考虑最近K次访问，而不是只考虑最近一次访问。

2. **2Q**：维护两个队列，一个用于存储最近访问的数据，另一个用于存储频繁访问的数据。

3. **LFU**：淘汰访问频率最低的数据，而不是最久未使用的数据。

4. **ARC**：自适应替换缓存，结合了LRU和LFU的优点，能够根据访问模式自动调整缓存策略。

## 总结

LRU（Least Recently Used）是一种常用的缓存淘汰算法，用于在有限的缓存空间中管理数据。当缓存空间已满时，LRU算法会淘汰最久未被使用的数据，以腾出空间存储新的数据。

LRU缓存算法的核心思想是：最近被使用的数据在未来一段时间内被再次使用的概率较高，而最久未被使用的数据在未来一段时间内被再次使用的概率较低。因此，当缓存空间不足时，应该优先淘汰最久未被使用的数据。

为了高效实现LRU缓存算法，我们通常使用哈希表和双向链表的组合：哈希表用于快速查找数据，双向链表用于维护数据的使用顺序。

LRU缓存算法因其简单高效的特点，被广泛应用于各种系统和应用中，如操作系统内存管理、数据库缓存、Web服务器缓存、浏览器缓存等。

通过本文的介绍和C++实现，相信读者已经对LRU缓存算法有了更深入的理解。在实际应用中，读者可以根据具体场景选择合适的缓存淘汰算法，以达到最佳的性能效果。
