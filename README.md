# 探方

《探方》是一款田野考古教学模拟器。学生在现场记录发现的位置，回到实验台或案卷，把观察和推测分开。当前开放三个案例，推荐使用桌面浏览器，也支持触屏，无需登录。

[本地运行与续玩](#本地运行与续玩) · [第一次调查](#第一次调查) · [开发与验证](#开发与验证) · [课程材料与体验报告](#课程材料与体验报告)

## 选择探方

在「选择探方」中点缩略图或名称即可进入任一案例，无需等封面轮播。[桌面版](specs/portal/evidence/desktop-1440.png)的目录在封面右侧，[手机版](specs/portal/evidence/mobile-390.png)在封面下方。也可以点当前封面上的按钮进入。

| 目录中的案例 | 封面按钮 | 直达地址后缀 | 调查目标 |
| --- | --- | --- | --- |
| [半山彩陶壶复原](specs/majiayao/requirements.md) | 查看探方概览 | `?case=majiayao#home` | 登记并提取八块模拟陶片，按断口拼回整壶，对照馆藏原照。 |
| [大嘴子聚落调查](specs/dazuizi/requirements.md) | 进入遗址全景 | `?case=dazuizi#home` | 自由查勘 39 座房址，或跟随 F3 路线，从破罐与谷粒推测房屋用途。 |
| [南海Ⅰ号沉船调查](specs/nanhai/requirements.md) | 进入海底调查 | `?case=nanhai#dive` | 在同一片海床测绘、取样、托取散片并提交交接手记。 |

封面每 7 秒切换一次，图下标有出处。点「上一张」「下一张」或用 Tab 将焦点移入封面区，轮播就会暂停。用左右方向键可换图，点「播放轮播」可恢复。系统开启「减少动态效果」时，默认手动换图。键盘用户还可按 Tab 选中「跳到探方入口」，按 Enter 直达目录。

进入案例后，点「操作手册」查看当前操作，点页脚「数据来源与署名」查阅出处。点左上角「探方」或页脚「返回首页」可换案。大辛庄 H690 暂停开放，旧链接会返回首页。

## 本地运行与续玩

**已有交付包时**，保持 `dist/` 目录完整，在它的上一级目录启动静态服务器，打开[本地首页](http://127.0.0.1:4173/)。下面的命令适用于已安装 Python 3 和 `py` 启动器的 Windows 电脑。

```powershell
py -3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

**从源码启动**需要 Node.js 24 和 pnpm，依赖版本见 [package.json](package.json)。部分 pnpm 版本会在运行项目脚本前自动安装缺少的依赖。缺少依赖时，按[项目约定](AGENTS.md)确认安装方案后再执行 `pnpm install`。只核验案例资料时，可直接运行[下文的 Node.js 命令](#开发与验证)。

依赖就绪后，在仓库根目录运行 `pnpm dev`，打开终端显示的地址。要预览构建结果，依次运行 `pnpm build` 和 `pnpm preview`。构建会先检查 TypeScript，再生成 `dist/`。

**制作课堂书签时**，把表中的后缀加在站点地址后，例如[在本地预览中打开大嘴子](http://127.0.0.1:4173/?case=dazuizi#home)。保留 `?case=...` 才能指定案例。单独使用 `#field`、`#lab` 或 `#archive` 会打开清单中的第一案。链接只定位页面，个人案卷保存在本机。

**继续调查时**，请使用同一浏览器配置、协议、主机和端口重新打开。每个案例独立保存。`localhost` 和 `127.0.0.1` 各有一份存档，开发服务与预览服务使用不同端口时也一样。清除站点数据会移除案卷。

| 打开首页时看到的情况 | 如何处理 |
| --- | --- |
| 「探方目录未能载入」 | 通过 HTTP 打开完整站点，确认同一站点下的 `cases/index.json` 返回 JSON 数组，再点「重新读取」。直接双击 `index.html` 可能无法加载目录和模型。 |
| 「当前没有开放的探方」 | 目录已读到，但没有可用案例。核对[开放清单](public/cases/index.json)中的编号是否与[案例目录](src/caseCatalog.ts)一致。 |
| 封面或缩略图缺失 | 仍可点目录中的案例名称进入。按[案例目录](src/caseCatalog.ts)的 `cover` 路径检查站点上的图片。 |

## 第一次调查

### 马家窑 · 半山彩陶壶复原

1. 在概览点「进入第一探方」。新调查从 C1 的 `BS05` 开始，也可在 3×4 布方小图或「放大全景」中选点。按住左键沿陶面向外扫，移出土面即停笔，再按下才能继续。也可聚焦土面后按空格辅助清扫。
2. 陶面出露达到 100% 后，翻看模型，点「返回探方」，依次点「登记出土位置」「提取陶片」。点「前往下一探点」继续发掘，默认第二片在 C3，编号为 `BS02`。
3. 点「前往拼合台」，从[标本盘](specs/majiayao/evidence/bench-empty.png)里依次点取两片，放到空白工作垫上。若只提取了一片，点「返回发掘现场，再取一片来比对」即可继续发掘。
4. 对照黑彩、器壁弧度和断口。拖近相配的断缘，看到[两条金线和半透明落位轮廓](specs/majiayao/evidence/bench-fit-preview.png)后，在台内松手。八片合拢后可切换接缝、绕看整壶，在「调查案卷」回看八条登记和七次拼合。

| 拼合台操作 | 操作方法 |
| --- | --- |
| 取出 | 点按盘中标本或聚焦后按 Enter，第一组居中，之后优先放到空位。用鼠标或手指拖入工作垫可指定位置，台外松手或按 Esc 取消。 |
| 选中与收回 | 点标有「在台」的缩略图选中该组，点「放回标本盘」整组收好。再取出时保留接缝和朝向。 |
| 移动与试拼 | 从盘中拖入只会摆放标本。落桌后左拖陶片或片组试拼。键盘选中标本后用方向键移动，聚焦台面按 Enter 试拼。 |
| 调整朝向 | 右拖陶片，或点编号旁的「旋转」。红色 X 环前后翻（W/S），绿色 Y 环左右转（A/D），蓝色 Z 环在画面内旋转（Q/E）。点轴标后可按 15° 微调，按 Esc 收起。 |
| 切换视角 | 拖空白处环绕，滚轮缩放，点「全桌视角」复位。 |

刷新后，留在台上的片组会恢复原来的位置和朝向。旧案卷没有取放记录时，已拼好的片组会保留在盘中，取出即可续拼。已复原的整壶可直接查看。

模型依据大都会艺术博物馆藏品 [`1992.165.9`](https://www.metmuseum.org/art/collection/search/44723) 的四张原照建立。断口、内壁、出土格位和埋深均为教学设定。

### 大连大嘴子 · 聚落调查

首次可在「遗址全景」点「去 F3 看破罐里留下了什么」，也可自由选房。跟随首次调查路线时，完成以下三步即可入卷。

1. 在 F3 选「陶片断面」，沿痕迹轻刷或点「沿线索清理一笔」。破罐出露后点**「登记原位发现」**。
2. 点「去文物台观察谷粒」，依次点「放大谷粒」「写下谷粒观察」。写下自己看到的颜色或形状，点「保存器物观察」。
3. 点「去案卷写 F3 的判断」。在「我的用途推测」中，**把解释范围选为 F3**，勾选「破罐与炭化谷物」，写下判断并点「保存用途推测」。出现「这次调查已入卷」后，可查看案卷或继续探索。针对整个遗址的推测会单独保存。

[1987 年分布图](https://contents.nahf.or.kr/viewer/viewImage.do?fileName=sk_0013967.jpg&levelId=sk.d_0001_0080_0010_0030)对应两个发掘区的 39 座房址、8 个编号坑迹和两段可辨石墙。两次发掘合计发现 51 座房址。全景可按房号选点，查看 [30 座房址的结构示意](public/cases/dazuizi/house-plans.json)。遇到叠压，先登记上层房址边界，再清理下层。文物台另提供 [12 项图录参考标本](public/cases/dazuizi/specimens.json)，可按同一比例比较 F8 与 F27 的纺轮或 F35 的两方石砚。

[F3 平面与剖面图](https://contents.nahf.or.kr/item/level.do?levelId=sk.d_0001_0080_0010_0030_0150&viewImage=Y)提供 15 处遗物和 5 个柱洞的位置。半透明木构是复原假说。[现场记录](https://www.sohu.com/a/191131654_556515)与[展览资料](https://www.dl-library.net.cn/wenxian/dlnet/content.php?id=488416)记载六罐炭化谷物，其中有稻米。六个教学观察点与盛粮器的逐件对应关系、每罐所含物种仍待核对。

### 广东阳江 · 南海Ⅰ号沉船调查

进入海底后，用 WASD 游动，Q 上浮、E 下潜，拖动空白处或用方向键环顾，L 切换潜水灯。触屏可滑动转头、按住游动键。潜水手板的「任务清单」有 9 个主项，钢钎观察和第二管对照样选做。以下是一条可行路线，也可以按[已有记录和作业条件](specs/nanhai/requirements.md#任务清单与交接条件)换项。

1. 沿导向绳下潜，在绳脚附近固定黄尺零端，向北放尺并固定四米端。测量断木与瓷沿，**另行登记旁边的散片**。从四米端量回同一处瓷沿断口，偏差不超过 0.1 米才完成复测。选错断口或超差的读数也会留在案卷里。
2. 摆好方格框和比例尺，拍照或画草图。轻拨瓷沿和北侧壁脚的浮泥，接触线连续后点**「停手，保留剖面」**。描层界、登记颗粒依据，再复拍或补画，随后才能取样和托起散片。
3. 取一管泥样，核对管签并在图上标回取样孔。对照原状记录，把承托盘推到散片下方，连盘托起并装入带签容器。每管泥样都标明出处后，才能送入回收篮。
4. 示意收篮，补齐剩余主项，分别填写「能确认什么」和「哪里还待查」，**提交交接手记**。

在「潜水案卷」可对读影像、草图、复测偏差和样管出处。旧馆内链接回到海床，旧照片归入「早期调查」。调查窗、泥层和散片位置为教学复原，水下记录由玩家生成。[现场依据与图像署名](public/cases/nanhai/case.json)

## 大辛庄 H690 灰坑调查（暂停开放）

[开放清单](public/cases/index.json)决定首页显示的案例及顺序。H690 的[案例资料](public/cases/h690/)和本机存档独立保留。需要重新开放时，将 `h690` 加回清单并重新构建。运行 H690 浏览器测试时，[测试辅助函数](tests/e2e/case-catalog.ts)会临时替换清单响应，无需改动公开目录。

课堂可用上层 B2 的 `JD00076` 和下层 D2 的 `JD13918` 做两次平行调查。按住左键清土，滚轮可放大至 2.5 倍，点「斜看土面」观察凹痕和断面。一次在提取前登记两处位置，另一次漏记一处。

在三维实验台给两件陶片各标一处疑似断缘，提交后对照专家表。案卷保留学生标记，未收录的组合显示「尚无核验记录」。提取后的「补记」保留回忆的层位，无法补回原位坐标。只有专家核验通过且两处均在提取前登记，案卷才会在剖面上连线。

研究者在 [Daxinzhuang-18K 1.0.0](https://doi.org/10.5281/zenodo.21553799) 中核验了 251 对实物拼合，其中 93 对跨层。本案选用 15 件标本、30 张内外壁原照和 3 组配对。原始编号、作者及 CC BY 4.0 署名见[案例清单](public/cases/h690/case.json)。三层填土和探点坐标为教学设计。

## 开发与验证

前端使用 React、TypeScript 和 Vite。站点可托管在域名根目录或子目录，保留 `dist/` 内的相对路径。[入口](src/main.tsx)读取[开放清单](public/cases/index.json)并处理旧链接，[案例目录](src/caseCatalog.ts)提供封面、署名与入口文案。[App](src/App.tsx)在选案后才加载对应场景。

| 维护范围 | 实现入口 | 验收依据 |
| --- | --- | --- |
| 首页与旧链接 | [首页](src/SiteHome.tsx) · [响应式布局](src/site-home.css) · [案例导航](src/CaseLayout.tsx) | [场景与截图](specs/portal/requirements.md) · [浏览器测试](tests/e2e/case-catalog.spec.ts) |
| 半山彩陶 | [陶片与断口](src/majiayao/vessel.ts) · [标本盘](src/majiayao/SpecimenTray.tsx) · [实验台](src/majiayao/Bench.tsx) · [拼合判定](src/majiayao/table.ts) · [回放](src/majiayao/journal.ts) | [场景与截图](specs/majiayao/requirements.md) |
| 大嘴子 | [首次路线](src/dazuizi/FirstSurveyGuide.tsx) · [地点路由](src/dazuizi/siteRoutes.ts) · [发现与推测](src/dazuizi/digRecord.ts) · [案卷](src/dazuizi/record.ts) | [场景与资料](specs/dazuizi/requirements.md) |
| 南海Ⅰ号 | [潜水现场](src/nanhai/DiveSurvey.tsx) · [作业条件](src/nanhai/fieldwork.ts) · [回放](src/nanhai/journal.ts) | [场景与截图](specs/nanhai/requirements.md) |
| H690 | [现场](src/excavation/) · [实验台](src/lab/) · [案卷](src/archive/) · [证据规则](src/investigation.ts) | [规格](specs/h690/requirements.md) · [设计](specs/h690/design.md) · [验收记录](specs/h690/tasks.md) |

[存档模块](src/notebook.ts)按案例分别打开 IndexedDB，打开失败时使用 localStorage。两种存储各自读写，已有案卷不会自动互相迁移。排查进度缺失时，先核对浏览器配置和站点地址，再检查当时使用的存储方式。

**只核验资料**时，可用已有的 Node.js 24 在仓库根目录运行以下命令。[核验脚本](.agents/skills/check-sherd-evidence/scripts/check-case.mjs)通过内置模块读取四案的本地文件，包括暂停开放的 H690。校验结果仅覆盖脚本列出的检查项。更换资料时，还需按[证据核对说明](.agents/skills/check-sherd-evidence/SKILL.md)人工核实原始出处、授权和教学模拟范围。

```powershell
node .agents/skills/check-sherd-evidence/scripts/check-case.mjs
```

**项目依赖就绪后**，按改动范围选择检查。

| 命令 | 检查内容 |
| --- | --- |
| `pnpm check:case` | 与上面的 Node.js 命令二选一。核对馆藏照片、房址图版和标本、沉船调查依据与图像授权、H690 原照与专家配对。 |
| `pnpm test` | 用 Vitest 运行 `src/**/*.test.ts`，检查登记、拼合、推测引用、潜水作业和旧档回放。 |
| `pnpm build` | 运行 `tsc --noEmit` 和 Vite 构建，更新 `dist/`。 |
| `pnpm test:e2e` | 对最新构建运行 [Playwright 测试](tests/e2e/)。测试会启动或复用 `127.0.0.1:4173` 上的预览服务，默认使用本机 Edge。 |

浏览器验收前先运行 `pnpm build`，确认 4173 端口空闲或正在提供本项目的最新构建。[Playwright 配置](playwright.config.ts)在本地允许复用服务。在已安装 Chrome 的电脑上，可在 PowerShell 当前会话设置 `$env:PLAYWRIGHT_CHANNEL = 'chrome'`。只检查首页可运行 `pnpm test:e2e case-catalog.spec.ts`。

部分浏览器测试会写入 `specs/<case-id>/evidence/` 下的截图。运行前后用 `git status --short` 检查变化。修改交互时同步对应场景，复核 1366×768、1440×900、禁用 WebGL，以及各案的触屏和存储降级路径。

若其他工程已有兼容的 React、React DOM、Vite、TypeScript、Vitest 和 React 类型包，可运行 `node tools/build-existing.mjs <已有工具项目路径...>` 复用依赖。有 Three.js 及其类型时，该脚本用 Three.js 渲染 H690 探方，缺少它们时使用共用几何与投影的原生 WebGL 2 渲染器。设备缺少 WebGL 时，H690 仍可用二维剖面完成调查。

维护 H690 时，[导入脚本](tools/import_case.py)可按需重新下载本案档案。运行 `node tools/export-pottery.mjs` 可从浏览器使用的网格重新导出[绳纹陶片教学模型](public/cases/h690/models/cord-marked-sherd.glb)。器形与尺度为教学设定。

## 课程材料与体验报告

这些材料保留汇报或测试当时的界面。当前入口与操作见[选择探方](#选择探方)和[第一次调查](#第一次调查)。

| 材料 | 文件 |
| --- | --- |
| 课堂汇报 | [PDF](docs/探方-课堂汇报.pdf) · [可编辑幻灯片](docs/探方-课堂汇报.pptx) |
| 开题汇报 | [PDF](docs/探方-开题汇报.pdf) · [可编辑幻灯片](docs/探方-开题汇报.pptx) · [打包文件](docs/Tanfang-Proposal.zip) |
| 开题汇报（含土坑演示） | [PDF](docs/探方-开题汇报-含土坑演示.pdf) · [可编辑幻灯片](docs/探方-开题汇报-含土坑演示.pptx) · [打包文件](docs/Tanfang-Proposal-Pit.zip) |
| 单人首次游玩体验 | [HTML](docs/探方-单人首次游玩体验报告.html) · [PDF](docs/探方-单人首次游玩体验报告.pdf) |
| 三个探方的操作指引 | [逐步指引体验报告](docs/探方-三个探方逐步指引体验报告.html) · [引导优化复测报告](docs/探方-三个探方引导优化复测报告.html) |
