# 小熊点灯 Bear Bright

[English](README.md) | 简体中文

> 使用 [OhMyGame](https://www.ohmygame.ai) 和 [Claude Code](https://claude.com/claude-code) 开发，
> 基于 [Circuit Craftsman](https://github.com/WhiteTowerAI/ohmygame-examples/tree/main/web-game/circuit-craftsman)。
> [MyNewWish.com](https://mynewwish.com) 出品。

**在线游玩：<https://bearbright.mynewwish.com/>**

一款温馨的电路解谜游戏。旋转导线方块，把电源连到每一盏灯泡，帮小熊修理工点亮整座小镇。

![小熊点灯游戏画面](docs/screenshot.jpg)

## 游戏内容

- **5000 个关卡**：5 种难度 × 20 张地图 × 每图 50 关。
- **5 种难度**：冒险（混合难度，随地图逐步提升）、简单、中等、困难、极难。棋盘从 4×4 到 7×7，
  灯泡、线路长度和障碍逐步增加。
- **20 张地图**，每张都有专属背景：暖灯街角、校园小路、老车站、小镇广场、糖果乐园、像素城堡、
  蘑菇森林、海盗湾、沙漠绿洲、冰雪王国、珊瑚海底、恐龙山谷、霓虹都市、幽灵庄园、天空浮岛、
  竹林古寺、蒸汽工坊、火山熔炉、太空站、彩虹王国。
- **地图解锁**：在一张地图中通关 45/50 关即可开启下一张。
- **手工开局**：冒险模式前 40 关为手工设计，其余由固定种子生成，所有玩家关卡一致。
- **季节场景**：圣诞、万圣节、冬、春、夏、秋装饰随日期自动切换。
- **星星与外观**：每关最多 3 星（共 15000 星），可在灯泡工坊解锁灯泡外观。
- 撤销、重开和基于求解器的提示；支持鼠标、触控和键盘，适配桌面与手机。
- 默认英文，可在设置中切换中文，中英文各有专属 Logo。
- 进度保存在本地。无需账号，无广告、支付或追踪。

### 评分

通关得 1 星；不超过 `ceil(1.5 × S)` 步得 2 星；不超过参考步数 `S` 得 3 星。
使用提示后本次最高 2 星。撤销不退还步数，重开重置本次尝试。

## 本地运行

需要 Node.js 20.19+ 或 22.12+。

```sh
npm ci
npm run dev     # 本地开发服务器
npm test        # 回归测试
npm run build   # 生成静态站点到 dist/
```

构建产物为使用相对路径的静态站点，可部署到任意目录。字体已内嵌，不依赖 CDN。
安装 `ffmpeg` 时测试会额外解码美术做像素检查，否则跳过这些检查。

## iPhone 和 iPad 应用

`ios/` 是 Capacitor 工程，支持 iOS 16.4 及以上。需要装有 Xcode 的 Mac，不使用 CocoaPods。

```sh
npm run ios:sync    # 构建游戏并复制到 ios/
npm run ios:open    # 在 Xcode 中打开，可在模拟器或 iPhone 上运行
APPLE_TEAM_ID=XXXXXXXXXX BUILD_NUMBER=1 npm run ios:archive   # 在 release/ios/ 生成已签名的 .ipa
```

`ios:archive` 需要在 Xcode 中登录付费的 Apple 开发者账号。每次上传都要增大 `BUILD_NUMBER`，
并用 Apple 的 Transporter 应用上传 `.ipa`。版本号是 Xcode 工程中的 `MARKETING_VERSION`。

## 项目结构

| 路径 | 用途 |
| --- | --- |
| `src/game/` | 关卡与种子生成器、电路规则、对局状态、存档和提示求解 |
| `src/board.ts` | Phaser 棋盘、输入和动画 |
| `src/main.ts`、`src/style.css`、`src/i18n.ts` | 响应式界面、弹窗及中英文文案 |
| `src/season.ts` | 按日期切换的季节装饰 |
| `src/art-files.ts` | 运行时素材清单 |
| `public/art/circuit-craftsman/` | 运行时美术（WebP） |
| `canvas/` | OhMyGame 设计文档与画板 |
| `tests/` | 回归测试 |

贡献者与代理说明见 [AGENTS.md](AGENTS.md)。

## 相对 Circuit Craftsman 的改动

- 更名为小熊点灯（Bear Bright），并设计了新的中英文 Logo。
- 新增小熊修理工角色。
- 从 40 关扩展到 5000 关，新增 5 种难度、20 张地图和地图解锁。
- 20 张地图各有专属背景，并加入按日期切换的季节场景。
- 在设置中加入致谢信息。

## 致谢与许可

小熊点灯修改自 WhiteTowerAI 的
[Circuit Craftsman](https://github.com/WhiteTowerAI/ohmygame-examples/tree/main/web-game/circuit-craftsman)，
由 OhMyGame 制作，感谢原作者。

版权所有 © MyNewWish.com。基于 [Apache License 2.0](LICENSE) 授权。
美术说明及随附第三方许可（Phaser、Lucide、logic-solver、Nunito、Noto Sans SC）见 [CREDITS.md](CREDITS.md)。
