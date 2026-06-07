const fs = require('fs');

// Helper: join array of strings with newline
function L(...arr) { return arr.join('\n'); }

// All strings in regular JS quotes - no template literal issues
const questions = [];

// Q1: HashMap thread safety
questions.push({
  slug: "java-core",
  title: "HashMap 在多线程环境下会出现什么问题？如何解决？",
  difficulty: "medium",
  sortOrder: 1,
  answer: L(
    "## HashMap 线程安全问题",
    "",
    "### 1. 主要问题",
    "",
    "**JDK 7 中的死循环（环形链表）**",
    "- 原因：HashMap 扩容时使用头插法（transfer 方法），多线程并发 rehash 可能导致链表形成环形结构",
    "- 表现：get() 操作时 CPU 100%（Infinite Loop）",
    "- 根因：`transfer()` 方法中 `e.next = newTable[i]` 操作不是原子的",
    "",
    "**JDK 8 中的数据丢失**",
    "- 虽然 JDK 8 改用了尾插法避免了环形链表，但仍有数据覆盖问题",
    "- `putVal()` 中的 `++modCount`、`tab[i] = newNode(hash, key, value, null)` 都不是原子操作",
    "- 两个线程同时 put 可能导致其中一个线程的数据丢失",
    "",
    "**size 不准确**",
    "- `size` 字段不是 volatile，多线程下 `size++` 不是原子操作",
    "- 多线程 put 后实际元素数量可能小于预期",
    "",
    "### 2. 解决方案",
    "",
    "| 方案 | 适用场景 | 特点 |",
    "|------|---------|------|",
    "| **Hashtable** | 遗留代码 | 全表锁(synchronized)，性能差 |",
    "| **Collections.synchronizedMap()** | 简单场景 | 包装器模式，锁粒度同 Hashtable |",
    "| **ConcurrentHashMap** | **推荐** | JDK7 分段锁 → JDK8 CAS+synchronized |",
    "",
    "### 3. ConcurrentHashMap 演进",
    "",
    "**JDK 7 分段锁 (Segment)**",
    "- 默认 16 个 Segment，每个 Segment 继承 ReentrantLock",
    "- put 时只锁对应 Segment，理论上并发度 16",
    "- 缺点：Segment 数量固定，寻址需要两次哈希",
    "",
    "**JDK 8 CAS + synchronized**",
    "- 抛弃 Segment，Node 数组 + CAS + synchronized",
    "- put 流程：",
    "  1. 计算 hash，若桶为空则 CAS 插入（无锁）",
    "  2. 若桶为 FWD(ForwardingNode) 则帮助扩容",
    "  3. 否则 synchronized 锁住桶首节点进行插入",
    "  4. 链表长度 >=8 且数组长度 >=64 时转为红黑树",
    "- size 统计：CounterCell 数组 + baseCount，类似 LongAdder 实现",
    "- 优势：锁粒度更细（桶级别），读操作完全无锁"
  )
});

console.log("Generated Q1");
fs.writeFileSync(__dirname + "/questions.json", JSON.stringify(questions, null, 2));
console.log("Wrote questions.json with 1 question");
