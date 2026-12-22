const quiz = [
  {
    "id": "b1",
    "topic": "云计算",
    "type": "单选",
    "title": "促销结束后释放按需追加的实例，主要体现什么能力？",
    "options": [
      "弹性伸缩",
      "应用持久化",
      "桌面认证"
    ],
    "correct": 0,
    "answer": "按负载增减资源体现弹性伸缩，可削减闲置容量。",
    "source": "01 PPT 25–30、43–44"
  },
  {
    "id": "b2",
    "topic": "云计算",
    "type": "单选",
    "title": "哪种服务模式通常由用户管理来宾操作系统和应用？",
    "options": [
      "SaaS",
      "PaaS",
      "IaaS"
    ],
    "correct": 2,
    "answer": "IaaS 提供虚拟化基础资源，用户仍负责操作系统和应用。",
    "source": "01 PPT 30"
  },
  {
    "id": "b3",
    "topic": "云计算",
    "type": "单选",
    "title": "企业让敏感业务留在私有云，并用公有云应对访问高峰，属于哪种部署？",
    "options": [
      "社区论坛",
      "混合云",
      "桌面虚拟化"
    ],
    "correct": 1,
    "answer": "混合云结合公有云和私有云以满足不同业务需求。",
    "source": "01 PPT 43"
  },
  {
    "id": "b4",
    "topic": "云计算",
    "type": "填空",
    "title": "将多个计算节点的容量统一组织、按需分配，这种能力叫资源什么？",
    "expected": [
      "池化",
      "资源池化"
    ],
    "answer": "池化把分散资源纳入统一管理与分配。",
    "source": "01 PPT 44"
  },
  {
    "id": "b5",
    "topic": "云计算",
    "type": "简答",
    "title": "说明流量和用户快速增长时，传统 IT 的规模、交付、可靠性和成本瓶颈。",
    "answer": "业务增长导致容量不足、扩展困难；采购交付长导致上线慢；故障切换与恢复依赖事先建设；按峰值采购、运维及能耗会推高总拥有成本。",
    "source": "01 PPT 9、43"
  },
  {
    "id": "b6",
    "topic": "云计算",
    "type": "论述",
    "title": "为在多地开门店的企业设计云化方案，论证如何从采购、资源利用、部署与故障恢复四方面降本增效。",
    "answer": "先列现状和瓶颈；按需开通替代逐点采购，资源池与弹性匹配负载，标准镜像和自动化加快交付；对关键系统设计冗余和恢复，并用单位业务成本、上线周期和可用性检验。",
    "source": "01 PPT 9、25–33、43–44"
  },
  {
    "id": "b7",
    "topic": "云计算",
    "type": "论述",
    "title": "为什么企业高速发展时需要改变传统 IT 架构？以大促为例，说明收益和成立条件。",
    "answer": "分析流量、数据和用户峰谷；说明扩容周期、资源闲置和恢复压力；用按需资源、统一调度、自动监控和故障切换解决；补充合理上限、计费与压测作为成立条件。",
    "source": "01 PPT 9、43–44"
  },
  {
    "id": "b8",
    "topic": "服务器",
    "type": "单选",
    "title": "塔式、机架式、刀片式以什么维度分类？",
    "options": [
      "服务规模",
      "硬件形态",
      "部署地域"
    ],
    "correct": 1,
    "answer": "硬件形态关注外形与安装方式。",
    "source": "02 PPT 12–13"
  },
  {
    "id": "b9",
    "topic": "服务器",
    "type": "单选",
    "title": "哪些类别属于课件的服务规模分类？",
    "options": [
      "入门级、工作组、部门级、企业级",
      "大型机、塔式、机架式、刀片式",
      "公有云、混合云、私有云"
    ],
    "correct": 0,
    "answer": "硬件形态与服务规模是两套独立分类。",
    "source": "02 PPT 12–14"
  },
  {
    "id": "b10",
    "topic": "服务器",
    "type": "填空",
    "title": "课件按服务规模排列为入门级、工作组、部门级和____。",
    "expected": [
      "企业级",
      "企业级服务器"
    ],
    "answer": "企业级面向规模更大的客户端访问。",
    "source": "02 PPT 14"
  },
  {
    "id": "b11",
    "topic": "服务器",
    "type": "简答",
    "title": "分别从硬件形态与服务规模列出课堂分类，并说明为什么一台设备可以同时属于两种分类结果。",
    "answer": "形态包括大型机、小型机、塔式、机架式、刀片式；规模包括入门级、工作组、部门级、企业级。同一台机器可同时描述外观安装形态和它面对的服务规模。",
    "source": "02 PPT 12–14"
  },
  {
    "id": "b12",
    "topic": "存储",
    "type": "单选",
    "title": "主机要挂载共享目录，最适合使用什么？",
    "options": [
      "DAS",
      "NAS",
      "FC-SAN"
    ],
    "correct": 1,
    "answer": "NAS 通过网络提供文件级访问，可使用 NFS 或 SMB/CIFS。",
    "source": "03 PPT 17–22"
  },
  {
    "id": "b13",
    "topic": "存储",
    "type": "单选",
    "title": "应用通过 S3 风格接口按键检索数据与元数据，使用哪种业务类型？",
    "options": [
      "块存储",
      "文件存储",
      "对象存储"
    ],
    "correct": 2,
    "answer": "对象包含数据和元数据，通过键访问，常见接口包括 HTTP/REST/S3。",
    "source": "03 PPT 26"
  },
  {
    "id": "b14",
    "topic": "存储",
    "type": "单选",
    "title": "哪种方案用以太网上的 IP 网络承载面向主机的块访问？",
    "options": [
      "IP-SAN",
      "NAS",
      "FC-SAN"
    ],
    "correct": 0,
    "answer": "IP-SAN 可使用 iSCSI，FC-SAN 则使用 FC。",
    "source": "03 PPT 19–22"
  },
  {
    "id": "b15",
    "topic": "存储",
    "type": "填空",
    "title": "多个物理硬盘统一管理、再从中创建逻辑硬盘的空间叫____。",
    "expected": [
      "存储池"
    ],
    "answer": "存储池统一管理底层物理磁盘，操作系统可把分配出的逻辑盘作为磁盘使用。",
    "source": "03 PPT 10–11"
  },
  {
    "id": "b16",
    "topic": "存储",
    "type": "填空",
    "title": "SAN 在主机侧提供____级存储访问。",
    "expected": [
      "块",
      "块级"
    ],
    "answer": "SAN 提供块访问，NAS 提供文件访问。",
    "source": "03 PPT 22"
  },
  {
    "id": "b17",
    "topic": "存储",
    "type": "简答",
    "title": "对比块、文件、对象存储的访问单位和一个用例。",
    "answer": "块按地址读写块，适合数据库卷；文件以目录和文件访问，适合部门共享；对象按键通过接口读写对象及元数据，适合图片、归档等对象。",
    "source": "03 PPT 26"
  },
  {
    "id": "b18",
    "topic": "存储",
    "type": "简答",
    "title": "解释物理盘、存储池、逻辑硬盘三者怎样把容量交付给 OS。",
    "answer": "物理盘加入池后统一管理容量；从池划出逻辑盘；OS 识别逻辑盘并可分区与格式化。",
    "source": "03 PPT 10–11"
  },
  {
    "id": "b19",
    "topic": "存储",
    "type": "综合",
    "title": "单机工作站、办公共享目录、数据库集群分别选哪类组网？另比较 FC-SAN 与 IP-SAN。",
    "answer": "单机选 DAS 直连块设备，共享目录选 NAS 文件访问，集群共享块设备选 SAN 并配套集群协调。FC-SAN 使用 FC，IP-SAN 可在以太网上使用 iSCSI。",
    "source": "03 PPT 16–24"
  },
  {
    "id": "b20",
    "topic": "操作系统",
    "type": "单选",
    "title": "按课堂 PPT，openEuler 的默认文件系统是什么？",
    "options": [
      "XFS",
      "Ext4",
      "NTFS"
    ],
    "correct": 1,
    "answer": "PPT 第 20 页的课堂口径是 Ext4，具体环境可另外配置。",
    "source": "05 PPT 20"
  },
  {
    "id": "b21",
    "topic": "操作系统",
    "type": "填空",
    "title": "openEuler 的内核源于哪个内核？",
    "expected": [
      "Linux",
      "Linux内核"
    ],
    "answer": "课件以 Linux 支持的多种文件系统说明 openEuler 的文件系统选择。",
    "source": "05 PPT 20"
  },
  {
    "id": "b22",
    "topic": "操作系统",
    "type": "简答",
    "title": "说明 openEuler 和 Ext4 在系统中的角色，并列出另一种课件提到的文件系统。",
    "answer": "openEuler 是操作系统发行版；Ext4 是组织磁盘上文件和目录的文件系统；举例 XFS 或 Btrfs。",
    "source": "05 PPT 20"
  },
  {
    "id": "b23",
    "topic": "虚拟化",
    "type": "单选",
    "title": "通过修改来宾系统使它配合 VMM 的方式是哪一种？",
    "options": [
      "半虚拟化",
      "全虚拟化",
      "硬件辅助虚拟化"
    ],
    "correct": 0,
    "answer": "半虚拟化在课堂对照中需要 Guest OS 配合。",
    "source": "06 PPT 8"
  },
  {
    "id": "b24",
    "topic": "虚拟化",
    "type": "单选",
    "title": "借助 CPU 虚拟化扩展运行未修改来宾系统的方式是？",
    "options": [
      "文件存储",
      "容器隔离",
      "硬件辅助虚拟化"
    ],
    "correct": 2,
    "answer": "硬件辅助虚拟化借助处理器特性高效支持全虚拟化。",
    "source": "06 PPT 8、11–12"
  },
  {
    "id": "b25",
    "topic": "虚拟化",
    "type": "单选",
    "title": "在课程的 KVM/QEMU 架构里，通常由谁在用户态提供虚拟 I/O 设备模型？",
    "options": [
      "Libvirt",
      "QEMU",
      "KVM 内核模块"
    ],
    "correct": 1,
    "answer": "KVM 在内核态提供虚拟化能力，QEMU 在用户态提供设备模型。",
    "source": "06 PPT 20–23"
  },
  {
    "id": "b26",
    "topic": "虚拟化",
    "type": "单选",
    "title": "哪项是服务器虚拟化的主要收益？",
    "options": [
      "让每个客户机直接独占所有硬件",
      "抽象物理资源，提高利用率并隔离不同工作负载",
      "让所有程序共享同一份进程状态"
    ],
    "correct": 1,
    "answer": "整合与隔离可以兼顾，资源仍受物理容量约束。",
    "source": "06 PPT 5–8"
  },
  {
    "id": "b27",
    "topic": "虚拟化",
    "type": "填空",
    "title": "在 KVM 工作原理图中，Guest OS 执行客户代码时处在____模式。",
    "expected": [
      "客户",
      "客户模式",
      "Guest"
    ],
    "answer": "QEMU 用户模式、KVM 内核模式和客户模式构成课堂图的三个阶段。",
    "source": "06 PPT 22–23"
  },
  {
    "id": "b28",
    "topic": "虚拟化",
    "type": "填空",
    "title": "提供通用虚拟化管理 API，并可通过 virsh 调用的库是____。",
    "expected": [
      "Libvirt"
    ],
    "answer": "Libvirt 负责管理层接口，可管理多种虚拟化平台。",
    "source": "06 PPT 24"
  },
  {
    "id": "b29",
    "topic": "虚拟化",
    "type": "简答",
    "title": "写出虚拟化的核心目标和三个主要特点，并说明服务器整合的意义。",
    "answer": "抽象与统一分配物理资源；特点可答资源共享、工作负载隔离、硬件抽象与灵活管理；整合通过在主机上承载多个虚拟机减轻资源闲置。",
    "source": "06 PPT 5–8"
  },
  {
    "id": "b30",
    "topic": "虚拟化",
    "type": "简答",
    "title": "从 Guest OS 是否要修改、是否依赖硬件扩展和主要取舍三个角度比较三种虚拟化。",
    "answer": "课堂对照中，软件全虚拟化可运行未修改的 Guest OS，软件模拟有额外开销；半虚拟化要来宾配合；硬件辅助依赖处理器扩展，未修改的来宾可高效运行。",
    "source": "06 PPT 8、11–12"
  },
  {
    "id": "b31",
    "topic": "虚拟化",
    "type": "简答",
    "title": "说明 KVM、QEMU、Libvirt 的分工，并按三个模式说明一次客户 I/O 可能如何处理。",
    "answer": "Libvirt 提供管理接口；用户态 QEMU 经 /dev/kvm 使用内核态 KVM，KVM 让 vCPU 进入客户模式。需模拟的 I/O 可触发退出，交由 QEMU 设备模型处理。",
    "source": "06 PPT 20–24"
  },
  {
    "id": "b32",
    "topic": "FusionCompute",
    "type": "单选",
    "title": "负责集群级集中管理并提供管理界面的组件是？",
    "options": [
      "CNA",
      "HDA",
      "VRM"
    ],
    "correct": 2,
    "answer": "VRM 提供统一管理，CNA 部署在计算节点。",
    "source": "07 PPT 10–11"
  },
  {
    "id": "b33",
    "topic": "FusionCompute",
    "type": "单选",
    "title": "按课件，主备 VRM 使用虚拟化部署时应怎样安排？",
    "options": [
      "在两个主机上分别运行主备 VRM 虚拟机",
      "将主备都放在同一主机",
      "只能部署在独立物理管理服务器"
    ],
    "correct": 0,
    "answer": "分置可以减小单台主机故障同时影响主备的风险。",
    "source": "07 PPT 23–25"
  },
  {
    "id": "b34",
    "topic": "FusionCompute",
    "type": "填空",
    "title": "课件推荐 CNA 内存至少____GB（推荐值，非安装下限）。",
    "expected": [
      "48",
      "48gb",
      "48 gb"
    ],
    "answer": "课堂课件第 19 页区分安装例的下限大于 8 GB 和推荐值至少 48 GB。",
    "source": "07 PPT 19"
  },
  {
    "id": "b35",
    "topic": "FusionCompute",
    "type": "简答",
    "title": "说明 FusionCompute 的定位，以及 CNA 和 VRM 分别管理什么。",
    "answer": "它是云操作系统软件，完成计算、网络和存储资源虚拟化并集中管理。CNA 在主机上支撑 VM 和节点资源；VRM 对集群资源和虚拟机进行集中管理并提供界面。",
    "source": "07 PPT 7、10–11"
  },
  {
    "id": "b36",
    "topic": "FusionCompute",
    "type": "简答",
    "title": "按课件写出 CNA 安装前要核对的 CPU、内存和本地盘要求，再说明推荐 VRM 部署方式。",
    "answer": "CPU 支持并启用硬件虚拟化；安装示例内存大于 8 GB，推荐至少 48 GB；计算节点本地盘 x86 大于 90 GB、ARM 大于 110 GB。课件推荐虚拟化部署，主备虚机分别放在不同主机。",
    "source": "07 PPT 19、23"
  },
  {
    "id": "b37",
    "topic": "FusionAccess",
    "type": "单选",
    "title": "用户在 WI 输入凭据后，哪个组件承担身份验证？",
    "options": [
      "AD",
      "HDA",
      "CNA"
    ],
    "correct": 0,
    "answer": "WI 负责登录入口与转交，AD 验证身份。",
    "source": "08 PPT 15–16"
  },
  {
    "id": "b38",
    "topic": "FusionAccess",
    "type": "单选",
    "title": "HDA 通常安装在哪里？",
    "options": [
      "瘦终端",
      "每个用户的虚拟桌面",
      "存储交换机"
    ],
    "correct": 1,
    "answer": "HDA 在虚拟桌面一侧支持 HDP 会话。",
    "source": "08 PPT 24、27"
  },
  {
    "id": "b39",
    "topic": "FusionAccess",
    "type": "填空",
    "title": "在课件登录流程中，WI 将哪个组件提供的虚拟机列表展示给已验证用户？",
    "expected": [
      "HDC"
    ],
    "answer": "WI 显示由 HDC 提供的桌面列表。",
    "source": "08 PPT 16"
  },
  {
    "id": "b40",
    "topic": "FusionAccess",
    "type": "简答",
    "title": "按登录到桌面连接的顺序写出 WI、AD、HDC、HDA 的职责。",
    "answer": "WI 接收登录并将凭据交 AD 验证；验证后 WI 显示 HDC 提供的 VM 列表；选中桌面后终端通过 HDP 接入，虚拟桌面里的 HDA 支持连接与会话。",
    "source": "08 PPT 15–16、24、27"
  },
  {
    "id": "b41",
    "topic": "FusionAccess",
    "type": "简答",
    "title": "说明 FusionAccess 在整体架构中的位置，并写出桌面云三项优势。",
    "answer": "FusionAccess 位于桌面接入与会话管理层，FusionCompute 提供底层虚拟化平台。优势可答数据集中、终端接入灵活、集中运维、桌面故障恢复快，结合实际场景解释。",
    "source": "08 PPT 9–10、13、15"
  },
  {
    "id": "b42",
    "topic": "Docker",
    "type": "单选",
    "title": "运行中的容器与镜像是什么关系？",
    "options": [
      "容器是镜像的运行实例",
      "镜像是容器的 IP 地址",
      "容器与镜像仓库是一回事"
    ],
    "correct": 0,
    "answer": "镜像提供模板，容器是运行实例；仓库用于存放和分发镜像。",
    "source": "09 PPT 10、18–19"
  },
  {
    "id": "b43",
    "topic": "Docker",
    "type": "单选",
    "title": "Linux 容器限制 CPU 和内存等资源，主要依赖什么机制？",
    "options": [
      "NFS",
      "cgroups",
      "HDP"
    ],
    "correct": 1,
    "answer": "cgroups 管资源，命名空间隔离进程视图等。",
    "source": "09 PPT 12"
  },
  {
    "id": "b44",
    "topic": "Docker",
    "type": "填空",
    "title": "容器通常共享宿主机系统____。",
    "expected": [
      "内核",
      "kernel"
    ],
    "answer": "容器与 VM 的关键差异之一是各自是否拥有独立来宾内核。",
    "source": "09 PPT 12"
  },
  {
    "id": "b45",
    "topic": "Docker",
    "type": "填空",
    "title": "用来存放和分发镜像的服务称为镜像____。",
    "expected": [
      "仓库",
      "registry"
    ],
    "answer": "Registry 可部署为公共或私有镜像仓库。",
    "source": "09 PPT 19"
  },
  {
    "id": "b46",
    "topic": "Docker",
    "type": "简答",
    "title": "对比容器和虚拟机的内核、隔离方式、启动和资源开销。",
    "answer": "容器共享宿主机内核，用 namespace 隔离视图、cgroups 控制资源，通常启动快、开销小；VM 依赖 Hypervisor 虚拟化硬件，各运行来宾内核，启动和资源开销通常更高。",
    "source": "09 PPT 12"
  },
  {
    "id": "b47",
    "topic": "Docker",
    "type": "简答",
    "title": "从拉取到运行，解释 Registry、镜像和容器各自是什么，谁承担应用依赖。",
    "answer": "Registry 存和分发镜像；镜像封装应用及其依赖，供运行时创建容器；容器是隔离环境中的运行实例。",
    "source": "09 PPT 8、10、18–19"
  },
  {
    "id": "b48",
    "topic": "大数据",
    "type": "单选",
    "title": "同一场景同时涉及表格、JSON 与抓包日志，体现哪个 V？",
    "options": [
      "Variety",
      "Volume",
      "Velocity"
    ],
    "correct": 0,
    "answer": "Variety 表示数据类型和格式多样。",
    "source": "LAB7 1.1"
  },
  {
    "id": "b49",
    "topic": "大数据",
    "type": "单选",
    "title": "哪个组件存储实际的 HDFS 数据块？",
    "options": [
      "NameNode",
      "ResourceManager",
      "DataNode"
    ],
    "correct": 2,
    "answer": "DataNode 保管数据块；NameNode 保存命名空间等元数据。",
    "source": "LAB7 2.1"
  },
  {
    "id": "b50",
    "topic": "大数据",
    "type": "单选",
    "title": "哪个组件负责 YARN 集群级资源管理？",
    "options": [
      "NodeManager",
      "ResourceManager",
      "NameNode"
    ],
    "correct": 1,
    "answer": "ResourceManager 管集群资源，NodeManager 管本机资源。",
    "source": "LAB7 2.2"
  },
  {
    "id": "b51",
    "topic": "大数据",
    "type": "填空",
    "title": "Map 产生中间记录，后续由____对分组后的结果完成聚合。",
    "expected": [
      "Reduce"
    ],
    "answer": "Map 可并行处理输入，Shuffle/Sort 按键组织中间记录，再交 Reduce 聚合。",
    "source": "LAB7 2.3"
  },
  {
    "id": "b52",
    "topic": "大数据",
    "type": "填空",
    "title": "Hadoop 三层模型中，负责资源调度的层用____表示。",
    "expected": [
      "YARN"
    ],
    "answer": "HDFS 存储，YARN 调度，MapReduce 或 Spark 做计算。",
    "source": "LAB7 2"
  },
  {
    "id": "b53",
    "topic": "大数据",
    "type": "简答",
    "title": "列举 4V，并写明通信日志如何体现四项特征。",
    "answer": "Volume 为日志体量；Velocity 为数据产生及处理速度；Variety 为多种格式；Value 指从大量记录中寻找少量有实际价值的信号。",
    "source": "LAB7 1.1"
  },
  {
    "id": "b54",
    "topic": "大数据",
    "type": "简答",
    "title": "用词频统计区分 HDFS、YARN 和 MapReduce，并解释数据本地性。",
    "answer": "HDFS 分块存输入和输出；YARN 分配资源；Map 生成词与计数，Shuffle 按词分组，Reduce 汇总；就近调度 Map 可减少输入跨网络传输。",
    "source": "LAB7 2.1–2.3"
  },
  {
    "id": "b55",
    "topic": "大数据",
    "type": "简答",
    "title": "有三个实际副本的块失去一个 DataNode 后，客户端和 NameNode 可以怎样处理？",
    "answer": "仍有健康副本时可从其读取；NameNode 发现故障后可根据策略、可用节点和目标副本数安排补副本。单节点实验无法验证三份跨节点冗余。",
    "source": "LAB7 2.1、实验思考题"
  },
  {
    "id": "b56",
    "topic": "LAB5",
    "type": "单选",
    "title": "docker run -p 3001:3000 的端口顺序是什么？",
    "options": [
      "容器 3001、宿主机 3000",
      "宿主机 3001、容器 3000",
      "容器同开 3000 和 3001"
    ],
    "correct": 1,
    "answer": "浏览器访问宿主机 3001，再转发到容器的 3000。",
    "source": "LAB5 linux-command"
  },
  {
    "id": "b57",
    "topic": "LAB5",
    "type": "填空",
    "title": "查看当前正在运行的 Docker 容器，使用 docker ____。",
    "expected": [
      "ps"
    ],
    "answer": "docker ps 查看运行中的容器及其端口信息。",
    "source": "LAB5 部署验证"
  },
  {
    "id": "b58",
    "topic": "LAB5",
    "type": "综合",
    "title": "用课堂的 Magic Resume 和 Stirling-PDF 镜像后台运行两个容器，分别发布到 3000 和 8080；写出拉取、启动、验证及业务联动。",
    "answer": "先 docker pull 对应镜像；用 docker run -d --name magic -p 3000:3000 --restart always siyueqingchen/magic-resume:main 和 docker run -d --name s-pdf -p 8080:8080 --restart always registry.cn-hangzhou.aliyuncs.com/jeson/s-pdf:0.26.1-fat；docker ps 检查，浏览器访问两个端口，导出 PDF 后用第二个工具转换。",
    "source": "LAB5 Magic Resume、Stirling-PDF"
  },
  {
    "id": "b59",
    "topic": "LAB5",
    "type": "综合",
    "title": "用 wcjiang/linux-command:latest 在后台部署命令查询站。宿主机 3000 已使用，要求改用 3001，容器监听 3000。给出验证和访问失败的初查。",
    "answer": "docker run -d --name linux -p 3001:3000 --restart always wcjiang/linux-command:latest；docker ps 查状态、端口，docker logs linux 查启动日志，浏览器访问宿主机:3001；检查宿主机地址与端口冲突。",
    "source": "LAB5 linux-command"
  },
  {
    "id": "b60",
    "topic": "LAB6",
    "type": "单选",
    "title": "希望看 Compose 中 nginx 服务的日志，命令是哪一个？",
    "options": [
      "docker compose ps",
      "docker compose start nginx",
      "docker compose logs nginx"
    ],
    "correct": 2,
    "answer": "logs 可定位服务启动与运行问题，ps 用来查看服务状态。",
    "source": "LAB6 常用命令"
  },
  {
    "id": "b61",
    "topic": "LAB6",
    "type": "填空",
    "title": "让 Compose 按 YAML 创建并在后台启动服务，补全 docker compose ____。",
    "expected": [
      "up -d"
    ],
    "answer": "up -d 按定义创建并后台启动；--build 会先构建有 build 配置的服务。",
    "source": "LAB6 常用命令"
  },
  {
    "id": "b62",
    "topic": "LAB6",
    "type": "简答",
    "title": "区分 Compose 的 up -d、stop、down 与 down -v。",
    "answer": "up -d 创建并启动服务；stop 保留容器以便重启；down 停止并移除服务容器和项目默认网络等资源；-v 额外移除相关卷，删除前确认数据归属。",
    "source": "LAB6 常用命令"
  },
  {
    "id": "b63",
    "topic": "LAB6",
    "type": "综合",
    "title": "在一个 Compose 项目中部署 httpd 和 nginx，宿主机端口分别为 8081 和 8082，容器均为 80。给出 YAML 要点、命令和验证。",
    "answer": "YAML 包含 services，两个服务分别用 httpd:latest、nginx:latest，ports 分别列 \"8081:80\"、\"8082:80\"。执行 docker compose up -d、docker compose ps，访问两个端口；失败可查对应服务 logs。",
    "source": "LAB6 双服务示例"
  },
  {
    "id": "b64",
    "topic": "LAB6",
    "type": "综合",
    "title": "用 Compose 部署 TeamIDE，发布 21080 端口，并将 /data/teamide/data 持久化。写出 YAML 要点、启动、验证及首次登录要点。",
    "answer": "services 下定义 teamide，image 为 teamide/teamide-server:latest，ports 为 \"21080:21080\"，volumes 为 \"/data/teamide/data:/opt/teamide/data\"，可设 restart: always。先准备目录，再 up -d、ps、访问 21080；按实验在宿主机挂载目录查初始账号信息并登录。",
    "source": "LAB6 TeamIDE"
  },
  {
    "id": "b65",
    "topic": "LAB7",
    "type": "单选",
    "title": "200 MiB 的文件按 128 MiB 块尺寸连续写入，两个块分别装多少数据？",
    "options": [
      "128 与 72 MiB",
      "128 与 128 MiB",
      "100 与 100 MiB"
    ],
    "correct": 0,
    "answer": "尾块只存剩余的 72 MiB，块大小设置并非尾块必须填满。",
    "source": "LAB7 观察分块"
  },
  {
    "id": "b66",
    "topic": "LAB7",
    "type": "填空",
    "title": "上传本地文件到 HDFS 的子命令格式为 hdfs dfs ____ 本地路径 HDFS路径。",
    "expected": [
      "-put",
      "put"
    ],
    "answer": "完整命令须带连字符，即 hdfs dfs -put。",
    "source": "LAB7 上传实操"
  },
  {
    "id": "b67",
    "topic": "LAB7",
    "type": "填空",
    "title": "课堂 Hadoop 实验中，HDFS Web 控制台开放的宿主机端口为____。",
    "expected": [
      "9870"
    ],
    "answer": "9870 用于访问实验 HDFS 界面并观察 DataNode 与块信息。",
    "source": "LAB7 服务验证"
  },
  {
    "id": "b68",
    "topic": "LAB7",
    "type": "综合",
    "title": "从已有 lab7.tar 开始，写出 Hadoop 容器的准备、创建、验证、上传大文件及观察块的步骤。",
    "answer": "docker load -i lab7.tar；按指导运行名为 hadoop 的 openeuler/hadoop:latest，发布 9870、8088、19888；docker ps 或 docker logs hadoop 并打开 9870；docker exec -it hadoop bash，dd 生成文件，hdfs dfs -mkdir -p 和 -put 上传；在 Web 界面看文件与块。",
    "source": "LAB7 分布式存储体验"
  },
  {
    "id": "b69",
    "topic": "LAB7",
    "type": "综合",
    "title": "为 200 MiB 文件做一次实验，给出含分块与副本的观察结论，并说明删掉唯一 DataNode 的影响。",
    "answer": "128 MiB 设置下分 128 MiB+72 MiB 两块；单个 DataNode 每块最多实际一份，即使目标副本设为 3；唯一数据节点不可用时没有其他副本支撑读取。NameNode 管理元数据，DataNode 保存数据块。",
    "source": "LAB7 分块与实验思考题"
  }
];
const mockExam = [
  {
    "id": "m1",
    "type": "填空",
    "points": 3,
    "title": "虚拟化平台中在 Linux 内核空间提供 CPU 和内存虚拟化能力的模块是____。",
    "expected": [
      "KVM",
      "kvm.ko"
    ],
    "answer": "KVM 或 kvm.ko。",
    "topic": "虚拟化"
  },
  {
    "id": "m2",
    "type": "填空",
    "points": 3,
    "title": "在 VRM 与 CNA 中，部署在承担虚拟机运行的物理主机上的组件是____。",
    "expected": [
      "CNA"
    ],
    "answer": "CNA 部署在承担虚拟化的主机上。",
    "topic": "FusionCompute"
  },
  {
    "id": "m3",
    "type": "填空",
    "points": 3,
    "title": "按课堂 PPT，openEuler 的默认文件系统为____。",
    "expected": [
      "Ext4"
    ],
    "answer": "Ext4。",
    "topic": "操作系统"
  },
  {
    "id": "m4",
    "type": "填空",
    "points": 3,
    "title": "HDFS 中存储实际数据块的组件是____。",
    "expected": [
      "DataNode"
    ],
    "answer": "DataNode 保存实际数据块。",
    "topic": "大数据"
  },
  {
    "id": "m5",
    "type": "填空",
    "points": 3,
    "title": "以键访问数据及元数据，适合用 S3 风格接口的业务类型是____存储。",
    "expected": [
      "对象",
      "对象存储"
    ],
    "answer": "对象存储。",
    "topic": "存储"
  },
  {
    "id": "m6",
    "type": "单选",
    "points": 3,
    "title": "下面按服务器服务规模分类的一项是？",
    "options": [
      "机架式",
      "塔式",
      "工作组级服务器",
      "刀片式"
    ],
    "correct": 2,
    "answer": "工作组按服务规模分类，其余按硬件形态。",
    "topic": "服务器"
  },
  {
    "id": "m7",
    "type": "单选",
    "points": 3,
    "title": "哪项是半虚拟化在课件比较中的特征？",
    "options": [
      "Guest OS 配合 VMM",
      "Guest OS 都不修改且完全依赖软件模拟",
      "所有来宾共享宿主机内核",
      "只能用于存储虚拟化"
    ],
    "correct": 0,
    "answer": "半虚拟化要求 Guest OS 配合 VMM。",
    "topic": "虚拟化"
  },
  {
    "id": "m8",
    "type": "单选",
    "points": 3,
    "title": "下列组件和职责匹配的一项是？",
    "options": [
      "AD 管理 HDFS 块",
      "WI 启动虚拟机的来宾内核",
      "CNA 接收并验证所有桌面登录凭据",
      "HDA 支撑终端与虚拟桌面连接"
    ],
    "correct": 3,
    "answer": "HDA 安装在虚拟桌面侧并支撑连接。",
    "topic": "FusionAccess"
  },
  {
    "id": "m9",
    "type": "单选",
    "points": 3,
    "title": "在 MapReduce 体系中，YARN 的主要职责是什么？",
    "options": [
      "存储文件元数据",
      "分配运行任务需要的集群资源",
      "打包 Docker 镜像",
      "将对象按键保存"
    ],
    "correct": 1,
    "answer": "YARN 是资源管理和调度层。",
    "topic": "大数据"
  },
  {
    "id": "m10",
    "type": "单选",
    "points": 3,
    "title": "以下哪项描述符合课程中 Linux 容器与虚拟机的对比？",
    "options": [
      "容器各自运行独立 Guest OS 内核",
      "VM 与宿主机共享同一个来宾内核",
      "容器通常共享宿主机内核，VM 通常运行各自的来宾内核",
      "cgroups 是 SAN 接入协议"
    ],
    "correct": 2,
    "answer": "容器以系统级机制实现隔离和资源控制。",
    "topic": "Docker"
  },
  {
    "id": "m11",
    "type": "简答",
    "points": 6,
    "title": "说明云计算 IaaS、PaaS、SaaS 各交付什么，每种举一项使用者关注的内容。",
    "rubric": [
      "IaaS 提供计算、存储和网络等基础设施，使用者管理来宾 OS 和应用（2 分）",
      "PaaS 提供应用运行平台，使用者关注部署代码和应用数据（2 分）",
      "SaaS 交付成品应用，使用者按需使用其功能（2 分）"
    ],
    "topic": "云计算"
  },
  {
    "id": "m12",
    "type": "简答",
    "points": 6,
    "title": "分别说明 KVM、QEMU、Libvirt 的职责，并写出三个运行模式。",
    "rubric": [
      "KVM 在内核提供虚拟化能力（1 分）",
      "QEMU 在用户态承担典型的虚拟 I/O 设备模拟（1 分）",
      "Libvirt 提供统一管理 API（1 分）",
      "写出客户模式、用户模式和内核模式（3 分）"
    ],
    "topic": "虚拟化"
  },
  {
    "id": "m13",
    "type": "简答",
    "points": 6,
    "title": "在 FusionCompute 架构里说明 VRM、CNA 的分工，并解释主备 VRM 推荐如何虚拟化部署。",
    "rubric": [
      "VRM 集中管理集群和对外提供界面（2 分）",
      "CNA 在主机上承载虚拟机及节点资源管理（2 分）",
      "课件推荐将主备管理虚机放在两台不同主机上，避免一个主机故障同时影响主备（2 分）"
    ],
    "topic": "FusionCompute"
  },
  {
    "id": "m14",
    "type": "简答",
    "points": 6,
    "title": "用 FusionAccess 说明用户登录后如何访问桌面，写出认证和会话涉及的关键组件，并举一项优势。",
    "rubric": [
      "WI 提供入口，将身份信息交 AD 验证（2 分）",
      "WI 呈现 HDC 提供的桌面列表（1 分）",
      "终端用 HDP 接入，虚拟桌面里的 HDA 支持连接（2 分）",
      "写出集中运维、快速恢复、数据集中或移动接入等一项优势（1 分）"
    ],
    "topic": "FusionAccess"
  },
  {
    "id": "m15",
    "type": "简答",
    "points": 6,
    "title": "一份运营商日志同时有海量数据、高速流入及表格与 JSON 混合。指出三项 4V，并说明如何分工存储、调度和计算。",
    "rubric": [
      "写出 Volume、Velocity 和 Variety（3 分）",
      "HDFS 存储、YARN 调度、MapReduce 或 Spark 计算（3 分）"
    ],
    "topic": "大数据"
  },
  {
    "id": "m16",
    "type": "论述",
    "points": 15,
    "title": "校园选课系统只有少数时段流量很高。结合传统 IT 架构瓶颈，说明怎样上云以降低成本、缩短上线时间和提高可用性。写出一个可衡量的验收方案。",
    "rubric": [
      "分析固定容量、扩容周期、空闲成本或可靠性问题（4 分）",
      "用资源池、按需供给、弹性伸缩回应容量与成本（4 分）",
      "用标准化部署和集中运维缩短上线时间，用冗余或故障恢复提高可用性（4 分）",
      "给出实际指标，如峰值响应时间、扩容耗时、单位访问成本或恢复时间，并描述压测或对比方式（3 分）"
    ],
    "topic": "云计算"
  },
  {
    "id": "m17",
    "type": "综合",
    "points": 6,
    "title": "工程组需要共享文件目录，数据库集群需要共享块设备，单台采集机只需本地盘。各选一种组网并说明访问方式。",
    "rubric": [
      "工程组选 NAS，网络文件访问（2 分）",
      "数据库集群选 SAN，网络块级访问并由集群机制协调（2 分）",
      "采集机选 DAS，直连主机块设备（2 分）"
    ],
    "topic": "存储"
  },
  {
    "id": "m18",
    "type": "综合",
    "points": 6,
    "title": "已拉取 wcjiang/linux-command:latest，需后台启动名为 linux 的容器，宿主机 3100 映射容器 3000。写命令、校验容器状态，并写出访问地址格式。",
    "rubric": [
      "docker run -d --name linux -p 3100:3000 wcjiang/linux-command:latest，后台与容器名正确（2 分）、端口与镜像正确（2 分）",
      "用 docker ps 查看（1 分）",
      "访问 http://宿主机IP:3100（1 分）"
    ],
    "topic": "LAB5"
  },
  {
    "id": "m19",
    "type": "综合",
    "points": 6,
    "title": "Compose 要部署 nginx，宿主机 8085 访问容器 80，宿主机 /data/site 只读挂载到容器静态目录。写 YAML 核心项和后台启动、状态检查命令。",
    "rubric": [
      "services 下的 nginx 服务及 image: nginx:latest（1 分）",
      "ports 下 \"8085:80\"（1 分）",
      "volumes 下 \"/data/site:/usr/share/nginx/html:ro\"（2 分）",
      "docker compose up -d（1 分）",
      "docker compose ps（1 分）"
    ],
    "topic": "LAB6"
  },
  {
    "id": "m20",
    "type": "综合",
    "points": 7,
    "title": "Hadoop 容器已启动，容器内 /demo.bin 为 300 MiB。写出把它上传到 HDFS /user/root 的命令。配置块大小 128 MiB、目标副本 3、仅一个存活 DataNode，写出分块和实际副本数。",
    "rubric": [
      "hdfs dfs -mkdir -p /user/root（1 分）",
      "hdfs dfs -put /demo.bin /user/root/（1 分）",
      "分三块，依次 128、128 和 44 MiB（3 分）",
      "每块实际最多一份，单个节点无法承载同一块的多份不同节点副本（2 分）"
    ],
    "topic": "LAB7"
  }
];
