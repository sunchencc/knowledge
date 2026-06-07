import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  const categories = [
    // ===== 1. Java =====
    {
      name: 'Java',
      slug: 'java',
      icon: 'Coffee',
      sortOrder: 1,
      description: 'Java 核心原理、并发编程、JVM 调优、框架源码等深度面试题',
      children: [
        { name: 'Java 核心原理', slug: 'java-core', sortOrder: 1, description: '面向对象、集合源码、异常机制、反射、泛型、IO/NIO、语法糖与陷阱' },
        { name: 'JUC 并发', slug: 'juc', sortOrder: 2, description: 'synchronized、AQS、线程池、JMM、Lock、ConcurrentHashMap 源码等' },
        { name: 'JVM', slug: 'jvm', sortOrder: 3, description: '内存模型、GC 演进(Serial→G1→ZGC)、JIT 编译、类加载、字节码、Arthas/MAT 诊断实战' },
        { name: 'Spring 核心', slug: 'spring-core', sortOrder: 4, description: 'IoC、AOP、事务、Spring Boot 自动配置、条件注解、SpEL 等' },
        { name: 'Spring 源码分析', slug: 'spring-source', sortOrder: 5, description: 'Bean 生命周期、循环依赖三级缓存、后置处理器、AOP 代理源码、事务切面原理' },
        { name: 'MyBatis', slug: 'java-mybatis', sortOrder: 6, description: '缓存机制、插件原理、动态 SQL、分页插件、与 JPA 对比' },
        { name: 'Java 新特性', slug: 'java-features', sortOrder: 7, description: 'Lambda、Stream、Optional、模块化、虚拟线程、Record、Sealed Class 等' },
      ],
    },
    // ===== 2. 设计模式 =====
    {
      name: '设计模式',
      slug: 'design-patterns',
      icon: 'Stamp',
      sortOrder: 2,
      description: 'GoF 23 种设计模式、架构模式、Java 源码中的设计模式应用等面试题',
      children: [
        { name: '创建型模式', slug: 'dp-creational', sortOrder: 1, description: '单例、工厂、建造者、原型——线程安全单例、Spring 中的工厂模式' },
        { name: '结构型模式', slug: 'dp-structural', sortOrder: 2, description: '代理、装饰器、适配器、外观——AOP 代理、MyBatis Plugin、JDK 动态代理 vs CGLIB' },
        { name: '行为型模式', slug: 'dp-behavioral', sortOrder: 3, description: '观察者、策略、模板方法、责任链——Spring Listener、Sentinel 责任链、模板模式实战' },
        { name: 'Java 中设计模式实践', slug: 'design-pattern-java', sortOrder: 4, description: 'Spring/MyBatis/Tomcat 源码中的设计模式、项目中模式应用、过度设计识别' },
      ],
    },
    // ===== 3. MySQL =====
    {
      name: 'MySQL',
      slug: 'mysql',
      icon: 'Coin',
      sortOrder: 3,
      description: '索引、事务、锁、日志、分库分表、SQL 优化等面试题',
      children: [
        { name: '索引', slug: 'mysql-index', sortOrder: 1, description: 'B+Tree、聚簇索引、覆盖索引、索引下推、前缀索引等' },
        { name: '事务与锁', slug: 'mysql-transaction', sortOrder: 2, description: 'MVCC、行锁、间隙锁、Next-Key Lock、隔离级别等' },
        { name: '日志与主从', slug: 'mysql-log', sortOrder: 3, description: 'Redo Log、Undo Log、Binlog、主从复制、GTID 等' },
        { name: 'SQL 优化', slug: 'mysql-optimize', sortOrder: 4, description: 'EXPLAIN 解读、慢查询分析、索引优化、查询改写等' },
        { name: '分库分表', slug: 'mysql-sharding', sortOrder: 5, description: 'ShardingSphere、分片策略、分布式 ID、扩容方案、数据迁移' },
      ],
    },
    // ===== 4. Redis =====
    {
      name: 'Redis',
      slug: 'redis',
      icon: 'Connection',
      sortOrder: 4,
      description: '数据结构、持久化、高可用、缓存设计、高级应用等面试题',
      children: [
        { name: '数据结构', slug: 'redis-data-structure', sortOrder: 1, description: 'String、Hash、List、Set、ZSet、Stream、HyperLogLog 等' },
        { name: '持久化与高可用', slug: 'redis-ha', sortOrder: 2, description: 'RDB、AOF、混合持久化、哨兵、Cluster、Gossip 协议' },
        { name: '缓存设计', slug: 'redis-cache', sortOrder: 3, description: '穿透、击穿、雪崩、双写一致性、热点 Key 探测等' },
        { name: '高级应用', slug: 'redis-advanced', sortOrder: 4, description: '分布式锁、延迟队列、布隆过滤器、限流器、GeoHash' },
      ],
    },
    // ===== 5. 消息队列 =====
    {
      name: '消息队列',
      slug: 'message-queue',
      icon: 'ChatLineSquare',
      sortOrder: 5,
      description: 'Kafka、RocketMQ、RabbitMQ 架构设计与核心原理等面试题',
      children: [
        { name: 'Kafka', slug: 'mq-kafka', sortOrder: 1, description: '分区机制、消费者组、高水位、ISR、幂等与事务、零拷贝' },
        { name: 'RocketMQ', slug: 'mq-rocketmq', sortOrder: 2, description: '架构设计、事务消息、延迟消息、消费重试、ACL' },
        { name: 'RabbitMQ', slug: 'mq-rabbitmq', sortOrder: 3, description: 'Exchange 类型、TTL/DLX、镜像队列、消息确认机制' },
        { name: 'MQ 通用问题', slug: 'mq-common', sortOrder: 4, description: '消息可靠性、顺序消息、重复消费、积压处理、选型对比' },
      ],
    },
    // ===== 6. 分布式系统 =====
    {
      name: '分布式系统',
      slug: 'distributed',
      icon: 'Share',
      sortOrder: 6,
      description: '分布式理论、事务、高并发、RPC、存储等面试题',
      children: [
        { name: '分布式理论', slug: 'distributed-theory', sortOrder: 1, description: 'CAP、BASE、Paxos、Raft、ZAB、Gossip 等' },
        { name: '分布式事务', slug: 'distributed-transaction', sortOrder: 2, description: '2PC、TCC、Saga、本地消息表、AT 模式、可靠消息最终一致' },
        { name: '高并发方案', slug: 'distributed-concurrency', sortOrder: 3, description: '限流算法、熔断降级、负载均衡、幂等设计、灰度发布' },
        { name: 'RPC 与服务发现', slug: 'distributed-rpc', sortOrder: 4, description: 'gRPC、Dubbo、Protobuf、注册中心、负载均衡策略' },
        { name: '分布式存储', slug: 'distributed-storage', sortOrder: 5, description: '一致性哈希、分布式 ID 生成、分片算法、数据迁移' },
      ],
    },
    // ===== 7. 微服务架构 =====
    {
      name: '微服务架构',
      slug: 'microservices',
      icon: 'Grid',
      sortOrder: 7,
      description: '微服务设计原则、API 网关、服务治理、可观测性等面试题',
      children: [
        { name: '微服务设计', slug: 'microservice-design', sortOrder: 1, description: 'DDD 领域驱动、限界上下文、Saga 模式、CQRS、Event Sourcing' },
        { name: 'API 网关', slug: 'microservice-gateway', sortOrder: 2, description: 'Kong/APISIX、路由/限流/鉴权、灰度发布、流量染色' },
        { name: '服务治理', slug: 'microservice-governance', sortOrder: 3, description: '熔断/降级/限流、超时与重试、隔离策略、全链路压测' },
        { name: '可观测性', slug: 'microservice-observability', sortOrder: 4, description: 'Metrics/Prometheus、Tracing/OpenTelemetry、Logging 标准化、告警设计' },
      ],
    },
    // ===== 8. 系统设计 =====
    {
      name: '系统设计',
      slug: 'system-design',
      icon: 'Setting',
      sortOrder: 8,
      description: '常见系统设计题，覆盖电商、社交、实时、支付等核心场景',
      children: [
        { name: '秒杀系统', slug: 'design-seckill', sortOrder: 1, description: '动静分离、CDN、Redis 预减库存、异步下单、削峰填谷' },
        { name: '短链系统', slug: 'design-shorturl', sortOrder: 2, description: '发号器、Base62、301/302、自定义后缀、过期策略' },
        { name: '消息推送', slug: 'design-push', sortOrder: 3, description: '长连接、WebSocket、心跳、离线消息、多端同步' },
        { name: 'IM 系统', slug: 'design-im', sortOrder: 4, description: '消息可靠性、已读/未读、群聊扩散、时序一致性、分层架构' },
        { name: 'Feed 流系统', slug: 'design-feed', sortOrder: 5, description: '推模式/拉模式/推拉结合、Timeline 聚合、分页与增量同步' },
        { name: '实时排行榜', slug: 'design-leaderboard', sortOrder: 6, description: 'Redis ZSet 实现、分段排名、实时更新、历史榜单归档' },
        { name: '电商系统设计', slug: 'design-ecommerce', sortOrder: 7, description: '商品与库存模型、购物车、订单状态机、优惠券与促销引擎、对账系统' },
        { name: '支付系统设计', slug: 'design-payment', sortOrder: 8, description: '支付流水模型、第三方支付接入、回调幂等、对账与差错处理、资金安全' },
        { name: '认证授权系统设计', slug: 'design-auth', sortOrder: 9, description: 'OAuth2.0/OIDC 协议选型、JWT 与 Session 方案对比、SSO 单点登录、RBAC/ABAC 权限模型设计' },
      ],
    },
    // ===== 9. Web 安全 =====
    {
      name: 'Web 安全',
      slug: 'web-security',
      icon: 'Lock',
      sortOrder: 9,
      description: 'OWASP Top 10、常见漏洞攻防、安全编码实践等面试题',
      children: [
        { name: 'OWASP Top 10', slug: 'web-security-owasp', sortOrder: 1, description: 'SQL 注入、XSS、CSRF、SSRF、文件上传、反序列化漏洞原理与防御' },
        { name: '认证与会话安全', slug: 'web-security-auth', sortOrder: 2, description: '密码存储/bcrypt、Session 劫持、JWT 安全实践、OAuth 2.0 授权码模式、CORS 配置' },
        { name: '数据安全', slug: 'web-security-data', sortOrder: 3, description: '传输加密/TLS 1.3、存储加密、脱敏规则、日志脱敏、密钥管理/KMS' },
        { name: '安全架构', slug: 'web-security-arch', sortOrder: 4, description: '纵深防御、零信任模型、WAF/RASP、入侵检测、SDL 安全开发流程' },
      ],
    },
    // ===== 10. CI/CD & DevOps =====
    {
      name: 'CI/CD & DevOps',
      slug: 'cicd',
      icon: 'Refresh',
      sortOrder: 10,
      description: '持续集成/交付、部署策略、DevOps 实践等面试题',
      children: [
        { name: 'CI/CD 流水线', slug: 'cicd-pipeline', sortOrder: 1, description: 'Jenkins/GitHub Actions/GitLab CI、Pipeline as Code、多分支策略' },
        { name: '部署策略', slug: 'cicd-deploy', sortOrder: 2, description: '蓝绿部署、金丝雀发布、滚动更新、A/B 测试、回滚策略与自动化' },
        { name: 'DevOps 实践', slug: 'cicd-devops', sortOrder: 3, description: 'IaC(Terraform/Pulumi)、配置管理、不可变基础设施、GitOps 工作流' },
        { name: '质量保障', slug: 'cicd-quality', sortOrder: 4, description: '代码扫描/SonarQube、单元测试覆盖率、集成测试策略、混沌工程入门' },
      ],
    },
    // ===== 11. Docker & K8s =====
    {
      name: 'Docker & K8s',
      slug: 'docker-k8s',
      icon: 'Platform',
      sortOrder: 11,
      description: 'Docker 容器化、Kubernetes 编排、云原生生态等面试题',
      children: [
        { name: 'Docker 核心', slug: 'docker-core', sortOrder: 1, description: '镜像分层、网络模式、存储卷、Dockerfile 最佳实践、多阶段构建' },
        { name: 'Kubernetes 核心', slug: 'k8s-core', sortOrder: 2, description: 'Pod/Deployment/Service/ConfigMap/Secret、调度器、HPA/VPA' },
        { name: 'K8s 网络与存储', slug: 'k8s-net-storage', sortOrder: 3, description: 'CNI/Calico/Flannel、Service Mesh 简介、PV/PVC/StorageClass' },
        { name: '云原生生态', slug: 'cloud-native', sortOrder: 4, description: 'Helm Chart、Prometheus/Grafana、日志收集 EFK、GitOps/ArgoCD' },
      ],
    },
    // ===== 12. 计算机网络 =====
    {
      name: '计算机网络',
      slug: 'network',
      icon: 'Link',
      sortOrder: 12,
      description: 'TCP/UDP、HTTP/HTTPS、网络安全等面试题',
      children: [
        { name: 'TCP 协议', slug: 'network-tcp', sortOrder: 1, description: '三次握手、四次挥手、TIME_WAIT、拥塞控制、KeepAlive 等' },
        { name: 'HTTP 协议', slug: 'network-http', sortOrder: 2, description: 'HTTP/1.1、HTTP/2 多路复用、HTTP/3 QUIC、HTTPS 握手等' },
        { name: '网络安全', slug: 'network-security', sortOrder: 3, description: 'TLS/mTLS、证书链校验、DNS 劫持、CDN 原理、DDoS 防御' },
      ],
    },
    // ===== 13. 操作系统 =====
    {
      name: '操作系统',
      slug: 'os',
      icon: 'Monitor',
      sortOrder: 13,
      description: '进程线程、内存管理、IO 模型、Linux 实战等面试题',
      children: [
        { name: '进程与线程', slug: 'os-process', sortOrder: 1, description: '进程状态、上下文切换、协程、CPU 亲和性、Cgroup 等' },
        { name: '内存管理', slug: 'os-memory', sortOrder: 2, description: '虚拟内存、分页/分段、TLB、缺页中断、内存映射等' },
        { name: 'IO 模型', slug: 'os-io', sortOrder: 3, description: '阻塞/非阻塞、IO 多路复用、epoll、零拷贝、sendfile 等' },
        { name: 'Linux 实战', slug: 'os-linux', sortOrder: 4, description: '常用诊断命令、性能调优、文件系统、内核参数、eBPF 简介' },
      ],
    },
    // ===== 14. Elasticsearch =====
    {
      name: 'Elasticsearch',
      slug: 'elasticsearch',
      icon: 'Search',
      sortOrder: 14,
      description: 'Elasticsearch 核心原理、集群架构、性能优化等面试题',
      children: [
        { name: 'ES 核心原理', slug: 'es-core', sortOrder: 1, description: '倒排索引、分词/分析器、Mapping 设计、DSL 查询语法' },
        { name: 'ES 集群', slug: 'es-cluster', sortOrder: 2, description: '分片/副本、Master 选举、脑裂问题、写入流程、段合并' },
        { name: 'ES 性能优化', slug: 'es-perf', sortOrder: 3, description: '批量写入、深度分页/Scroll/Search After、索引生命周期管理' },
      ],
    },
    // ===== 15. 数据结构与算法 =====
    {
      name: '数据结构与算法',
      slug: 'algorithms',
      icon: 'DataAnalysis',
      sortOrder: 15,
      description: '数据结构、排序与搜索、动态规划、高频算法技巧、大厂算法真题等面试题',
      children: [
        { name: '数据结构', slug: 'algo-structure', sortOrder: 1, description: '数组/链表、栈/队列、树/图、哈希表、堆、Trie、并查集' },
        { name: '排序与搜索', slug: 'algo-sort-search', sortOrder: 2, description: '快排/归并/堆排、二分查找及变体、BFS/DFS、TopK 问题' },
        { name: '动态规划', slug: 'algo-dp', sortOrder: 3, description: '背包问题、最长公共子序列、编辑距离、股票问题系列' },
        { name: '高频技巧', slug: 'algo-tricks', sortOrder: 4, description: '滑动窗口、双指针、单调栈、前缀和、位运算、LRU/LFU 实现' },
        { name: '大厂算法高频模式', slug: 'algo-patterns', sortOrder: 5, description: '双指针、快慢指针、滑动窗口、Top K 堆、回溯模板、图遍历、位运算技巧、前缀树应用' },
      ],
    },
    // ===== 16. AI / LLM =====
    {
      name: 'AI / LLM',
      slug: 'ai-llm',
      icon: 'Opportunity',
      sortOrder: 16,
      description: 'LLM 原理、RAG 架构、Prompt Engineering、AI 应用架构等面试题',
      children: [
        { name: 'LLM 原理', slug: 'ai-llm-basics', sortOrder: 1, description: 'Transformer 架构、自注意力机制、Tokenization、Pre-train/SFT/RLHF' },
        { name: 'RAG', slug: 'ai-rag', sortOrder: 2, description: '检索增强生成、向量数据库、Embedding 模型、Chunking 策略、Re-ranking' },
        { name: 'Prompt Engineering', slug: 'ai-prompt', sortOrder: 3, description: 'Few-shot、Chain-of-Thought、System Prompt 设计、Function Calling' },
        { name: 'AI 应用架构', slug: 'ai-arch', sortOrder: 4, description: 'LangChain/LlamaIndex 生态、Agent 设计模式、MCP 协议、多模态集成' },
        { name: '模型部署与优化', slug: 'ai-deploy', sortOrder: 5, description: '量化(GPTQ/AWQ)、vLLM/SGLang 推理引擎、TensorRT、GPU 显存优化' },
      ],
    },
    // ===== 17. 面试综合素质 =====
    {
      name: '面试综合素质',
      slug: 'soft-skills',
      icon: 'ChatDotSquare',
      sortOrder: 17,
      description: '项目梳理方法论、系统设计沟通、技术管理、行为面试等综合素质面试题',
      children: [
        { name: '项目梳理方法论', slug: 'soft-skills-project', sortOrder: 1, description: 'STAR 法则、项目亮点提炼、技术难点量化表达、业务价值呈现' },
        { name: '系统设计沟通', slug: 'soft-skills-design', sortOrder: 2, description: '需求澄清技巧、容量估算思路、权衡表达能力、演进路线规划' },
        { name: '技术管理', slug: 'soft-skills-management', sortOrder: 3, description: '技术选型决策、跨团队协作、技术债务管理、从执行者到 Owner 转变' },
        { name: '行为面试', slug: 'soft-skills-behavioral', sortOrder: 4, description: 'Why XXX 类问题、冲突处理案例、失败复盘、职业规划与成长路径' },
      ],
    },
    // ===== 18. Node.js =====
    {
      name: 'Node.js',
      slug: 'nodejs',
      icon: 'Position',
      sortOrder: 18,
      description: '事件循环、异步编程、性能优化等面试题',
      children: [
        { name: '事件循环', slug: 'nodejs-eventloop', sortOrder: 1, description: 'libuv、6 阶段、微任务/宏任务等' },
        { name: '异步编程', slug: 'nodejs-async', sortOrder: 2, description: 'Promise/A+、async/await、Generator 等' },
        { name: '性能优化', slug: 'nodejs-perf', sortOrder: 3, description: 'Profiling、内存泄漏、Cluster、Stream 等' },
      ],
    },
    // ===== 19. Go =====
    {
      name: 'Go',
      slug: 'go',
      icon: 'Guide',
      sortOrder: 19,
      description: 'Go 语言基础、并发模型、运行时、Web 框架等面试题',
      children: [
        { name: 'Go 基础', slug: 'go-basic', sortOrder: 1, description: 'slice/map 底层原理、interface 机制、defer、reflect、内存分配' },
        { name: 'Go 并发编程', slug: 'go-concurrency', sortOrder: 2, description: 'goroutine、channel、GMP 调度模型、select、sync 原语' },
        { name: 'Go 运行时', slug: 'go-runtime', sortOrder: 3, description: 'GC 机制、逃逸分析、pprof 诊断、race detector' },
        { name: 'Go Web 框架', slug: 'go-web', sortOrder: 4, description: 'Gin/Echo 路由设计、中间件、ORM/GORM、项目分层、单元测试' },
      ],
    },
    // ===== 20. Python =====
    {
      name: 'Python',
      slug: 'python',
      icon: 'MagicStick',
      sortOrder: 20,
      description: 'Python 基础、并发编程、AI 生态、FastAPI 等面试题',
      children: [
        { name: 'Python 基础', slug: 'python-basic', sortOrder: 1, description: '数据类型、装饰器、生成器、上下文管理器、元类、GIL' },
        { name: 'Python 并发', slug: 'python-concurrency', sortOrder: 2, description: 'asyncio、协程、threading/multiprocessing、GIL 影响与规避' },
        { name: 'Python AI 生态', slug: 'python-ai-eco', sortOrder: 3, description: 'NumPy 基础、Pandas 数据处理、PyTorch 基础概念与张量操作' },
        { name: 'FastAPI', slug: 'python-fastapi', sortOrder: 4, description: '异步路由、依赖注入、中间件、Pydantic 校验、性能对比' },
      ],
    },
  ];

  // Store sub-category records by slug for question creation
  const subCategoryMap: Record<string, number> = {};

  for (const cat of categories) {
    const { children, ...catData } = cat;
    const created = await prisma.category.create({
      data: catData,
    });

    if (children && children.length > 0) {
      for (const child of children) {
        const childCreated = await prisma.category.create({
          data: { ...child, parentId: created.id },
        });
        subCategoryMap[child.slug] = childCreated.id;
      }
    }
  }

  console.log(`Seed: ${categories.length} parent categories created`);

  // Load questions from JSON file
  const questionsPath = path.join(__dirname, 'questions.json');
  if (fs.existsSync(questionsPath)) {
    const questionsData = JSON.parse(fs.readFileSync(questionsPath, 'utf-8'));

    interface QuestionSeed {
      slug: string;
      title: string;
      answer: string;
      difficulty: string;
      sortOrder: number;
    }

    let createdCount = 0;
    for (const q of questionsData as QuestionSeed[]) {
      const categoryId = subCategoryMap[q.slug];
      if (categoryId) {
        await prisma.question.create({
          data: {
            categoryId,
            title: q.title,
            answer: q.answer,
            difficulty: q.difficulty,
            sortOrder: q.sortOrder,
          },
        });
        createdCount++;
      } else {
        console.warn(`Sub-category slug not found: ${q.slug}`);
      }
    }

    console.log(`Seed completed: ${createdCount} questions created`);
  } else {
    console.log('No questions.json found, skipping question seed');
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
