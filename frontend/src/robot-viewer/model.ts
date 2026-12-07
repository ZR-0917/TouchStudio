import * as T from 'three';
// Synthetic geometry in metres. Local +Z is each joint axis; fixed frames tilt axes.
export function createRobot() {
 const root = new T.Group(); const joints:T.Group[]=[]; let parent=root;
 for(let i=0;i<6;i++) {
  const frame=new T.Group(); frame.position.z=i===0?0.09:0.22; if(i>0) frame.rotation.x=i%2?Math.PI/2:-Math.PI/2; parent.add(frame);
  const joint=new T.Group(); frame.add(joint); joints.push(joint);
  const hub=new T.Mesh(new T.CylinderGeometry(.065,.065,.09,24),new T.MeshStandardMaterial({color:0x4c777a,metalness:.4,roughness:.5})); hub.rotation.x=Math.PI/2; joint.add(hub);
  const link=new T.Mesh(new T.BoxGeometry(.07,.07,.22),new T.MeshStandardMaterial({color:0xa9b3bc,metalness:.35,roughness:.5})); link.position.z=.11; joint.add(link); parent=joint;
 }
 const end=new T.AxesHelper(.13); end.position.z=.22; parent.add(end);
 return {root,joints,end};
}
