# TouchStudio Phase 1 操作说明

更新日期：2026-12-17。

## 版本范围

Phase 0 规划和目录已完成；Phase 1 最小仿真框架已实现并通过开发测试，人工验收待完成。当前编辑的是一个六关节姿态，不是完整动作序列。模型为程序生成的演示模型，非经校准的 AUBO i5。

## 启动与关闭

在 VS Code 打开项目根目录的 TouchStudio.code-workspace。需标准 Node.js 22.12+ 和 Python 3.11+，首次使用在项目根目录执行：

```sh
python3 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements.lock.txt
```

终端一（项目根目录）：

```sh
backend/.venv/bin/python -m uvicorn backend.api.main:app --host 127.0.0.1 --port 8000
```

终端二：

```sh
cd frontend
npm ci
npm run dev
```

依赖已安装时可省略安装命令。打开 http://127.0.0.1:5173/，API 文档位于 http://127.0.0.1:8000/docs。Windows 虚拟环境使用 Scripts 目录。停止服务时在对应终端按 Ctrl+C。

## 可编辑模块

| 模块 | 可执行操作 | 尚未实现 |
| --- | --- | --- |
| 顶部工具栏 | 新建、保存 JSON、打开 JSON | 实体模式切换 |
| 左侧项目名称 | 编辑名称，最多 120 字符，保存时不能为空 | 描述、作者信息 |
| 机器人资源 | 查看演示模型信息 | 模型切换、URDF 导入 |
| 三维工作空间 | 旋转、缩放、平移观察；显示关节联动 | 末端拖拽、XYZ 位姿编辑 |
| 右侧关节面板 | J1～J6 滑块，1° 步长，姿态重置 | 速度、加速度、接触力编辑 |
| Mock 同步 | 发送当前姿态并显示返回状态 | 实体机器人控制 |
| 时间轴 | 查看布局占位 | 关键帧、多轨、播放 |
| 动作资源、行为流程、知识库 | 查看待开发标识 | 动作编辑、节点连接、知识条目编辑 |

## 一次完整操作

1. 点击“新建项目”，确认替换当前设计。
2. 修改左侧项目名称。
3. 调整右侧 J1～J6，观察三维联动。
4. 在三维区域拖动旋转、滚轮缩放、右键拖动平移。
5. 点击“同步并读取 Mock 状态”，检查底部返回的弧度值。
6. 点击“保存”，下载 touchstudio-project.json。
7. 点击“重置设计姿态”，确认六个关节归零。
8. 点击“打开”选择保存文件，核对名称及六关节角度恢复。

也可通过“打开”载入 examples/demo-project.json。

## 保存与状态规则

文件包含 schemaVersion、id、name、mode、robot 和创建/更新时间；关节数据采用弧度，几何采用米。相机视角、动作序列和实验日志不保存。仅支持 v1 仿真项目，打开文件上限为 1 MB；版本、模型、角度等校验失败时保留当前项目。

没有自动保存，刷新或关闭前请手动保存。打开有效文件会直接替换当前设计，没有未保存提醒。新建有确认提示。

本地设计姿态与后端状态独立：调整、打开和重置均不会自动发送至后端，需手动同步。后端状态在进程内共享，重启后归零。后端离线时仍可编辑和保存本地项目。

±180° 是演示输入范围，不是真实机械臂的安全限制。当前无碰撞检查、轨迹规划或人体接触安全验证，不可用于实体执行。

## 开发文件位置

| 修改目标 | 路径 |
| --- | --- |
| 面板、工具栏和关节控件 | frontend/src/main.tsx |
| 配色、尺寸和布局 | frontend/src/style.css |
| 三维相机、灯光和视图控制 | frontend/src/robot-viewer/Viewer.tsx |
| 演示几何及关节层级 | frontend/src/robot-viewer/model.ts |
| 项目格式、校验、事件接口 | frontend/src/project.ts |
| Mock API | backend/api/main.py |
| RobotAdapter 与 Mock 实现 | backend/robot_adapters/mock.py |

motion-editor、timeline、behavior-editor、knowledge-base、kinematics、trajectory 等目录是预留模块，目录存在不代表功能实现。操作事件通过 touchstudio:event 暴露，尚未持久化或导出。使用长期保存的项目目录开发，不要依赖临时上传目录。

## 人工验收清单

- [ ] 前后端独立启动，界面正常显示。
- [ ] 六个关节分别调整后均可观察到联动。
- [ ] 重置后六个关节归零。
- [ ] 名称与六关节角度保存后可重新加载。
- [ ] Mock 同步返回预期状态。
- [ ] 后端离线时本地编辑及文件操作可用。
- [ ] 始终显示仿真模式与演示模型提示，无实体连接。

完成后记录验收人、日期和问题；不自动进入实体机器人控制阶段。
