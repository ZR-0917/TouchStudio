import {useEffect,useRef} from 'react';
import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {createRobot} from './model';
export function Viewer({joints}:{joints:number[]}) {
 const host=useRef<HTMLDivElement>(null); const refs=useRef<T.Group[]>([]);
 useEffect(()=>{
  const el=host.current!; const scene=new T.Scene(); scene.background=new T.Color('#171d25');
  const camera=new T.PerspectiveCamera(42,1,.01,100); camera.up.set(0,0,1); camera.position.set(1.6,-1.9,1.5);
  const renderer=new T.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); el.appendChild(renderer.domElement);
  const controls=new OrbitControls(camera,renderer.domElement); controls.target.set(0,0,.3); controls.update();
  scene.add(new T.HemisphereLight(0xffffff,0x364052,3)); const light=new T.DirectionalLight(0xffffff,3); light.position.set(2,-2,4); scene.add(light);
  const grid=new T.GridHelper(3,30,0x48515e,0x2a333f); grid.rotation.x=Math.PI/2; scene.add(grid); scene.add(new T.AxesHelper(.3));
  const robot=createRobot(); scene.add(robot.root); refs.current=robot.joints;
  const resize=new ResizeObserver(()=>{const w=el.clientWidth,h=el.clientHeight; camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h);}); resize.observe(el);
  renderer.setAnimationLoop(()=>renderer.render(scene,camera));
  return ()=>{resize.disconnect();renderer.setAnimationLoop(null);controls.dispose();scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>m.dispose());}});renderer.dispose();el.replaceChildren();refs.current=[];};
 },[]);
 useEffect(()=>{refs.current.forEach((g,i)=>g.rotation.z=joints[i]);},[joints]);
 return <div className="canvas" ref={host} aria-label="六关节演示机器人三维视图"/>;
}
