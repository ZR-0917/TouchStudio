# TouchStudio

面向非机器人编程专业设计师的机器人主动触碰交互设计研究平台，用于机械工程硕士毕业研究及 ACM DIS 设计研究。

## 当前状态

Phase 1 仿真原型已实现：六关节三维联动、姿态重置、Mock API 状态读写、版本化 JSON 保存与读取。时间轴、行为编辑和知识库仍为预留模块。

## VS Code 工作区

在 VS Code 中选择“文件 → 从文件打开工作区”，打开 `TouchStudio.code-workspace`。工作区使用相对路径，可随整个目录移动。

## 目录

- `docs/`：需求、架构、路线、安全约束、开发日志。
- `frontend/src/`：通用组件、三维工作空间、动作编辑器、时间轴、行为编辑器、人因知识库。
- `backend/`：API、运动学、轨迹、行为、机器人适配器、安全校验。
- `assets/robots/`、`assets/human_models/`：机器人和人体模型，来源、许可与校准状态需随资源记录。
- `research/`：文献、pre_touch、RIST、设计案例；研究术语定义待研究者确认。
- `tests/`：自动化测试；`examples/`：版本化示例项目。

空目录用 `.gitkeep` 保留。Phase 0 / Phase 1 已上传到 https://github.com/ZR-0917/TouchStudio 的 main 分支；仓库已公开。论文资料、依赖目录和虚拟环境不属于上传内容。

## 下一步验收

Phase 0 规划文档及 Phase 1 最小仿真框架已实现，通过开发测试。人工验收尚待用户完成；请按 [操作说明](docs/USER_GUIDE.md) 检查六关节联动、Mock 同步和项目保存重载。未经人工验收不进入实体机器人开发。

## 启动

需标准 Node.js 22.12+（建议 24 LTS）及 Python 3.11+。在项目根目录分别打开两个终端：

```sh
cd frontend
npm ci
npm run dev
```

```sh
python3 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements.lock.txt
backend/.venv/bin/python -m uvicorn backend.api.main:app --host 127.0.0.1 --port 8000
```

访问 http://127.0.0.1:5173 。API 文档：http://127.0.0.1:8000/docs 。Windows 虚拟环境命令需将 `bin` 改为 `Scripts`。

前端可离线编辑本地设计姿态；“同步并读取 Mock 状态”显式将当前姿态发送至后端。后端是进程内共享仿真状态，不会持久化，重启归零。保存下载 JSON，打开从本地文件恢复；未保存修改会在刷新时丢失。内部弧度、米，滑块显示角度。

## 验证结果

2026-12-07：TypeScript 检查通过，Vite 生产构建通过；Vitest 3 项通过（JSON 往返、非法项目、逐关节末端变换及复位）；Pytest 7 项通过。浏览器验证布局、调整关节、Mock 同步、保存/重置/重新加载恢复角度。npm 审计 0 项漏洞。

```sh
cd frontend
npm run typecheck
npm test
npm run build
```

项目根目录运行 `backend/.venv/bin/python -m pytest tests -q`。

已知限制：Three.js 主包约 732 KB，构建有体积提示；后端测试有 Starlette/httpx 弃用提示。尚无碰撞、逆运动学、轨迹播放、自动保存或实体控制。±180° 是演示输入范围，不是安全运动范围。事件通过 `touchstudio:event` CustomEvent 暴露，尚未持久化。

下一步先人工验收此仿真原型，再细化关键帧与运动学需求；不自动进入实体控制。
