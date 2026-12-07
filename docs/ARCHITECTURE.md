# 系统架构

## 边界

本地 Web 应用：React + TypeScript + Vite 管理界面，Three.js 展示模型，后续 URDF Loader 加载已验证模型，React Flow 编辑行为，轻量状态管理维护项目。FastAPI 提供状态和仿真操作接口，Pydantic 校验输入；NumPy/SciPy 用于后续数值运算。

前端仅发送设计与仿真请求，不直接访问 SDK。后端 RobotAdapter 定义读取状态、设置仿真关节、重置的抽象接口；MockRobotAdapter 仅维护内存状态。实体适配器不在本阶段实现。

## 坐标及单位约定

采用右手系，基坐标系 B 的 +Z 向上、+X 向前、+Y 向左。每个关节局部坐标系 Ji 随上游连杆变换，局部 +Z 为其旋转轴，零位固定变换由演示模型单独定义。末端 E 固定于第六连杆。齐次变换 T_B_E 将 E 中的坐标映射至 B。前端渲染须显式适配 Z 向上。演示几何不能用于真实机器人运动学。

## 项目 JSON v1（拟定契约）

`schemaVersion: 1`、`id: string`、`name: string`、`mode: "simulation"`、`robot: {modelId: "demo-six-axis", jointPositions: number[6]}`、`createdAt`、`updatedAt`（UTC ISO 8601）。关节值为有限弧度数。未知版本拒绝读取并保留当前项目；后续版本通过显式迁移处理。

## 操作事件接口

事件预留 id、projectId、timestamp、type、payload；仿真交互和文件操作产生事件。后续研究阶段确定持久化、导出及隐私策略。时间轴和行为数据待相应阶段定义，不伪装成已实现功能。

## Phase 1 实现说明

前端使用 React 本地状态，无需引入全局状态库。后端 GET /api/robot、PUT /api/robot/joints、POST /api/robot/reset 仅操作 Mock。前端本地设计与服务状态分离，显式同步；本地重置不自动调用服务。演示关节范围为 ±π。URDF Loader、React Flow 随对应功能阶段引入。
