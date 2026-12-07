# TouchStudio 开发约定

当前范围为 Phase 0 和 Phase 1；未经过人工验收不得进入实体机器人控制开发。

- 前端 React、TypeScript、Vite、Three.js；后端 Python、FastAPI、Pydantic、NumPy、SciPy。
- 内部长度采用米，角度采用弧度，时间采用秒；显示层可转为毫米和角度。
- 默认且首期仅支持仿真，通过 RobotAdapter 与 MockRobotAdapter 隔离硬件。
- 演示模型必须明确标识；不得使用未经验证的真实机器人运动学参数或杜撰 SDK 接口。
- 不在浏览器实现硬实时控制；不得绕过硬件安全机制，不得将软件停止称为认证急停。
- 暂不允许涉及人体接触的实机自动运行。未来实机执行需独立人工确认。
- 修改前阅读 docs/ARCHITECTURE.md 和 docs/SAFETY.md；保留已有研究资料。
- 实现后运行 TypeScript 检查、前端构建和后端测试，记录真实结果，不降低验收目标。
- 为设计操作预留事件记录；更新 README 和开发日志；未经授权不推送远程仓库。
