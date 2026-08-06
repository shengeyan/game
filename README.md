# game · 奶茶水排序

一款基于 Cocos Creator 2.4.13 开发的**水排序类益智小游戏**，主题为"奶茶打包"。玩家通过在瓶子间倒水、将同色水块凑齐 4 个完成打包收集，逐步通关。

支持多平台发布：抖音小游戏、微信小游戏、快手小游戏、OPPO 小游戏、百灵小游戏、支付宝小游戏、Android、iOS、Web。

## 功能特性

- **核心玩法**：水排序倒水 + 打包收集，瓶子间互倒水需顶部颜色相同
- **关卡系统**：`ConfTotal.json` 顺序关卡 + `ConfRank.json` 排行关卡，共 121 关（`CollectMaxLevel`）
- **颜色体系**：8 色（灰/橙/黄/绿/蓝/浅蓝/紫/棕/红），每 4 个同色水块构成一杯可被收集
- **道具系统**：打乱（Shuffle）、撤回（Undo）、加瓶子（AddBottle）
- **特殊瓶子**：锁定瓶（lock，需打包指定数量/颜色后解锁）、视频解锁瓶（video，看激励视频解锁）
- **新手引导**：分级解锁机制（第 3/6/7 关解锁新玩法说明）
- **体力系统**：心跳上限 5，间隔 600 秒恢复 1 点，支持无限体力视频
- **跨平台抽象**：`PlatformManager` 统一封装各平台的广告、分享、云存储、录屏、订阅消息等能力
- **数据存档**：本地 LocalStorage + 云端存储双轨，支持数据上报与恢复
- **广告能力**：Banner、激励视频、插屏，由 `ADAbilityManager` 统一调度
- **资源管理**：Bundle 分包加载（Res / GameScene / Collect 等）

## 技术栈

| 项 | 值 |
|----|----|
| 引擎 | Cocos Creator 2.4.13 |
| 语言 | JavaScript（已编译/混淆，非源码 TS） |
| 类型声明 | `creator.d.ts`（Cocos 编辑器自动生成） |
| 构建加密 | xxtea（`settings/builder.json` 的 `xxteaKey`） |
| 项目类型 | 多平台小游戏 |

## 目录结构

```
.
├── assets/
│   ├── 从 LoadingScene.fire 启动.txt   # 启动场景指引
│   ├── Scene/
│   │   └── LoadingScene.fire           # 启动场景（加载/预加载入口）
│   ├── HomeScene/
│   │   ├── HomeScene.fire              # 主页场景
│   │   └── _script/HomeScene.js
│   ├── GameScene/
│   │   ├── GameScene.fire              # 游戏主场景
│   │   └── _script/
│   │       ├── GameScene.js            # 游戏主控（倒水/收集/胜负判定）
│   │       ├── CupComp.js              # 瓶子组件（水层/动画/锁定/视频）
│   │       ├── PocketComp.js           # 包装袋组件
│   │       ├── PropComp.js             # 道具组件
│   │       ├── GameUIComp.js           # 游戏 UI
│   │       ├── GuideComp.js            # 新手引导
│   │       └── GameGMComp.js          # GM 工具
│   ├── GameJson/
│   │   ├── ConfTotal.json             # 顺序关卡数据（320KB）
│   │   └── ConfRank.json              # 排行关卡数据
│   ├── _script/                       # 全局脚本（约 130 个模块）
│   │   ├── GameManager.js              # 游戏单例管理
│   │   ├── GameData.js                # 运行时数据
│   │   ├── GameUser.js                # 用户存档（云/本地）
│   │   ├── PlatformManager.js         # 平台抽象层
│   │   ├── PopupManager.js            # 弹窗管理
│   │   ├── ConfigManager.js           # 关卡配置加载
│   │   ├── Constant.js                # 游戏常量（颜色/尺寸/关卡上限）
│   │   ├── GameConfig.js              # 全局配置（版本/平台 appKey/广告位）
│   │   ├── TT.js / WX.js / KS.js ...  # 各平台实现
│   │   └── ...                        # 工具类、广告、UI 基类等
│   ├── Res/                            # 内置资源（图/音频/Spine/预制体）
│   ├── resources/                      # 动态加载资源（Audio/Toast）
│   └── [各 Popup 目录]                 # 弹窗预制体（Success/Setting/Rank...）
├── settings/
│   ├── builder.json                   # 构建配置
│   ├── project.json                   # 碰撞矩阵/分组
│   ├── bytedance.json                 # 抖音平台构建
│   └── services.json
├── project.json                       # Cocos 项目标识（版本/UUID）
├── tsconfig.json / jsconfig.json      # 编辑器 TS/JS 配置
├── creator.d.ts                       # Cocos 类型声明（1.1MB）
└── .gitignore
```

## 核心流程

### 启动流程
`LoadingScene` → 初始化平台 + 广告能力 + 版本检测（变更则清缓存）→ 并行加载 Res Bundle / GameManager 初始化 / 预加载 GameScene&HomeScene → 进度动画完成 → 进入 GameScene

### 游戏循环
1. `readLevelData`：读取关卡配置，映射为杯子数据，统计总水块数与待收集袋颜色
2. `generateCups` + `generatePocket`：生成瓶子与包装袋
3. 玩家点击瓶子选中 → 点击目标瓶 → 校验可倒（顶部同色、目标未满）→ `pourWater` 倾倒动画
4. 目标瓶集齐 4 同色 → `doCollected` 收集 → `checkPack` 匹配包装袋打包
5. 全部收集完成 → 空瓶消失 → `gameSuccess` → 下一关

### 关卡数据格式（`ConfTotal.json`）
每个关卡为杯子数组，每个杯子格式：
```json
[{ "x": -120, "y": -194 }, [3, 3, 3], 0, 0, 0, 0, 0]
//  position      colors  isVideo isLock lockColor lockNums reserved
```

## 构建

### 环境要求
- Cocos Creator 2.4.13（编辑器版本需与项目一致）

### 步骤
1. 用 Cocos Creator 2.4.13 打开项目（首次打开会生成 `library/`、`temp/`）
2. 顶部菜单 **项目 → 构建发布**，选择目标平台
3. 各平台构建参数见 `settings/builder.json`，包名默认 `org.cocos2d.demo`，需按实际修改

### 平台配置
各平台的 `appKey` / `appId` / 广告位 ID 配置在 `assets/_script/GameConfig.js` 的 `platformConfig`，对应 `PlatformType` 枚举：

| PlatformType | 平台 |
|---|---|
| 0 | 抖音小游戏 (TTMiniGame) |
| 1 | 微信小游戏 (WXMiniGame) |
| 3 | 快手小游戏 (KSMiniGame) |
| 6 | OPPO |
| 7 | 百灵小游戏 (BLMiniGame) |
| 8 | 支付宝小游戏 (ZFBMiniGame) |
| 4/5 | Android / iOS |

## 开发说明

- 仓库内脚本为**编译后产物**（变量名混淆为 `_0x...`，使用 `cc__extends`/`__awaiter`/`__generator` 运行时辅助），非 TypeScript 源码
- 运行时依赖 Cocos Creator 的 `__extends`、`__decorate`、`__awaiter`、`__generator` 全局函数
- 数据上报与云存档使用 LZString 压缩为 Base64 传输
- 分组（碰撞矩阵）：default / top / center / bottom

## 许可证

本项目未附带开源许可证。在未添加 License 前，默认所有权利保留，他人无权复制、分发或修改。
