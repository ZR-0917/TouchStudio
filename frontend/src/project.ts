export type Project = {schemaVersion: 1; id: string; name: string; mode: 'simulation'; robot: {modelId: 'demo-six-axis'; jointPositions: number[]}; createdAt: string; updatedAt: string};
export function newProject(): Project { const now = new Date().toISOString(); return {schemaVersion:1,id:crypto.randomUUID(),name:'未命名触碰设计',mode:'simulation',robot:{modelId:'demo-six-axis',jointPositions:Array(6).fill(0)},createdAt:now,updatedAt:now}; }
export function parseProject(text: string): Project {
 const p = JSON.parse(text);
 if (!p || p.schemaVersion !== 1 || p.mode !== 'simulation' || typeof p.id !== 'string' || !p.id || typeof p.name !== 'string' || !p.name.trim() || p.name.length > 120 || p.robot?.modelId !== 'demo-six-axis' || !Array.isArray(p.robot.jointPositions) || p.robot.jointPositions.length !== 6 || !p.robot.jointPositions.every((x: unknown) => typeof x === 'number' && Number.isFinite(x) && Math.abs(x) <= Math.PI) || ![p.createdAt,p.updatedAt].every(x=>typeof x === 'string' && Number.isFinite(Date.parse(x)))) throw new Error('项目格式、版本或关节数据无效（仅支持 v1 仿真项目）');
 return {schemaVersion:1,id:p.id,name:p.name,mode:'simulation',robot:{modelId:'demo-six-axis',jointPositions:[...p.robot.jointPositions]},createdAt:p.createdAt,updatedAt:p.updatedAt};
}
export type DesignEvent = {projectId:string; timestamp:string; type:string; payload:unknown};
export function recordEvent(projectId:string,type:string,payload:unknown) { window.dispatchEvent(new CustomEvent<DesignEvent>('touchstudio:event',{detail:{projectId,timestamp:new Date().toISOString(),type,payload}})); }
