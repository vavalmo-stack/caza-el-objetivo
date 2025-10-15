import React from "react";
import * as THREE from "three";
import questions from "./questions";

function useAudio(){
  const ctxRef = React.useRef(null);
  React.useEffect(()=>{ try{ ctxRef.current = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ ctxRef.current = null; } },[]);
  const tone=(f,d=120,t="sine")=>{ const ctx=ctxRef.current; if(!ctx) return; const o=ctx.createOscillator(); const g=ctx.createGain(); o.type=t; o.frequency.value=f; g.gain.value=0.03; o.connect(g); g.connect(ctx.destination); o.start(); setTimeout(()=>o.stop(),d); };
  return { ok:()=>tone(880,120,"sine"), bad:()=>tone(220,160,"square"), win:()=>{tone(1200,200); setTimeout(()=>tone(1000,160),220);} };
}

function makeBoard(n=20,cols=5){
  const rows=Math.ceil(n/cols); const b=[]; let c=1;
  for(let r=0;r<rows;r++){ const arr=[]; for(let i=0;i<cols;i++){ if(c<=n) arr.push(c++); } if(r%2===1) arr.reverse(); b.push(arr); }
  const specials={3:"forward",7:"back",12:"forward",15:"back"};
  return {board:b,specials};
}

export default function App(){
  const mountRef = React.useRef(null);
  const {board,specials} = React.useMemo(()=>makeBoard(20,5),[]);
  const [posA,setPosA]=React.useState(0); const [posB,setPosB]=React.useState(0);
  const [turn,setTurn]=React.useState("A"); const [scoreA,setScoreA]=React.useState(0); const [scoreB,setScoreB]=React.useState(0);
  const [comboA,setComboA]=React.useState(0); const [comboB,setComboB]=React.useState(0);
  const [current,setCurrent]=React.useState(()=>questions[Math.floor(Math.random()*questions.length)]);
  const [message,setMessage]=React.useState(null); const [showWin,setShowWin]=React.useState(false);
  const audio = useAudio();

  React.useEffect(()=>{
    const mount = mountRef.current;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x83cfe6, 0.02);
    const camera = new THREE.PerspectiveCamera(48, mount.clientWidth/mount.clientHeight, 0.1, 1000);
    camera.position.set(0,18,26); camera.lookAt(0,0,0);
    const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setSize(mount.clientWidth,mount.clientHeight); renderer.setPixelRatio(window.devicePixelRatio); mount.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff,0x444444,0.9); hemi.position.set(0,50,0); scene.add(hemi);
    const dir = new THREE.DirectionalLight(0xffffff,0.6); dir.position.set(5,15,10); scene.add(dir);

    // floating board surface (plane slightly raised)
    const boardGeo = new THREE.PlaneGeometry(22,14,1,1);
    const boardMat = new THREE.MeshStandardMaterial({color:0x053d4d, roughness:0.7, metalness:0.05 });
    const boardMesh = new THREE.Mesh(boardGeo, boardMat); boardMesh.rotation.x = -0.48; boardMesh.position.y=0.2; scene.add(boardMesh);

    // cells
    const cellGroup = new THREE.Group();
    const cols = 5; const spacingX = 4; const spacingZ = 3; const startX = -((cols-1)/2)*spacingX;
    const cellMeshes = [];
    for(let r=0;r<board.length;r++){
      const row = board[r];
      for(let ci=0;ci<row.length;ci++){
        const colIndex = ci;
        const cellNum = row[colIndex];
        const x = startX + ci*spacingX;
        const z = (r - (board.length/2 -0.5))*spacingZ;
        const geo = new THREE.BoxGeometry(3.6,0.6,2.6);
        const mat = new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.4});
        const m = new THREE.Mesh(geo,mat);
        m.position.set(x,0.6,-z);
        // alternate color subtle
        m.material.color.setHex((cellNum%2===0)?0xeaf6ff:0xfffbf0);
        if(specials[cellNum] === "forward") m.material.color.setHex(0xd4f9d4);
        if(specials[cellNum] === "back") m.material.color.setHex(0xffd6d6);
        m.userData = {cell:cellNum};
        cellGroup.add(m);
        cellMeshes.push(m);
      }
    }
    scene.add(cellGroup);

    // avatars (simple 3D)
    const avatarGroup = new THREE.Group();
    const bodyGeo = new THREE.CylinderGeometry(0.7,0.9,1.6,12);
    const headGeo = new THREE.SphereGeometry(0.6,16,16);
    const matA = new THREE.MeshStandardMaterial({color:0x2b7fb9,roughness:0.4});
    const matB = new THREE.MeshStandardMaterial({color:0xff8a42,roughness:0.4});
    const bodyA = new THREE.Mesh(bodyGeo,matA); bodyA.position.y=1.2; const headA = new THREE.Mesh(headGeo,new THREE.MeshStandardMaterial({color:0xffdbb4})); headA.position.y=2.1;
    const A = new THREE.Group(); A.add(bodyA); A.add(headA);
    const bodyB = new THREE.Mesh(bodyGeo,matB); bodyB.position.y=1.2; const headB = new THREE.Mesh(headGeo,new THREE.MeshStandardMaterial({color:0xffe0c8})); headB.position.y=2.1;
    const B = new THREE.Group(); B.add(bodyB); B.add(headB);
    avatarGroup.add(A); avatarGroup.add(B); scene.add(avatarGroup);

    function cellPosition(cellNum){ const m = cellMeshes.find(x=>x.userData.cell===cellNum); if(!m) return new THREE.Vector3(0,1.8,0); const pos = m.position.clone(); pos.y += 1.1; return pos; }

    A.position.copy(cellPosition(1)); B.position.copy(cellPosition(1)); A.position.x -= 0.8; B.position.x += 0.8;

    let stop=false;
    function animate(){ if(stop) return; requestAnimationFrame(animate); avatarGroup.children.forEach((g,i)=>{ g.position.y += Math.sin(Date.now()/600 + i)*0.002; }); renderer.render(scene,camera); }
    animate();
    function onResize(){ camera.aspect = mount.clientWidth/mount.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(mount.clientWidth,mount.clientHeight); }
    window.addEventListener("resize", onResize);

    mount.api = {
      moveAvatar: (player,toCell)=>{ const target = cellPosition(toCell); const mesh = (player==="A")? A: B; const offset = (player==="A")? -0.8:0.8; const targetPos = target.clone(); targetPos.x += offset; const start = mesh.position.clone(); const frames=26; let frame=0; const dx=(targetPos.x-start.x)/frames; const dy=(targetPos.y-start.y)/frames; const dz=(targetPos.z-start.z)/frames; const jumpH=0.8; const id = setInterval(()=>{ frame++; mesh.position.x += dx; mesh.position.z += dz; const t = frame/frames; mesh.position.y = start.y + dy*t + Math.sin(t*Math.PI)*jumpH; if(frame>=frames){ clearInterval(id); } },16); },
      highlightTurn: (p)=>{ if(p==="A"){ A.scale.set(1.08,1.08,1.08); B.scale.set(1,1,1);} else { B.scale.set(1.08,1.08,1.08); A.scale.set(1,1,1);} setTimeout(()=>{ A.scale.set(1,1,1); B.scale.set(1,1,1); },350); },
      dispose: ()=>{ stop=true; window.removeEventListener("resize", onResize); renderer.dispose(); }
    };

    return ()=>{ mount.api.dispose(); mount.removeChild(renderer.domElement); };

  },[]);

  React.useEffect(()=>{ const mount = mountRef.current; if(mount && mount.api){ mount.api.moveAvatar("A", posA+1); mount.api.moveAvatar("B", posB+1); } },[posA,posB]);
  React.useEffect(()=>{ const mount = mountRef.current; if(mount && mount.api) mount.api.highlightTurn(turn); },[turn]);

  function nextQuestion(){ setCurrent(questions[Math.floor(Math.random()*questions.length)]); setMessage(null); }
  function applySpecial(cellIndex,player){ const cellNum = cellIndex; const effect = specials[cellNum]; if(!effect) return 0; if(effect==="forward"){ if(player==="A") setPosA(p=>Math.min(19,p+2)); else setPosB(p=>Math.min(19,p+2)); return 2; } else { if(player==="A") setPosA(p=>Math.max(0,p-2)); else setPosB(p=>Math.max(0,p-2)); return -2; } }

  function handleAnswer(id){
    const player = turn; const correct = current.correct;
    if(id===correct){
      if(player==="A"){ setComboA(c=>c+1); const bonus = comboA>=2?5*comboA:0; setScoreA(s=>s+10+bonus); setPosA(p=>Math.min(19,p+1)); }
      else { setComboB(c=>c+1); const bonus = comboB>=2?5*comboB:0; setScoreB(s=>s+10+bonus); setPosB(p=>Math.min(19,p+1)); }
      audio.ok(); setMessage({type:"ok", text:`✅ ${player} correcto — avanza 1`});
      setTimeout(()=>{ if(player==="A") applySpecial(posA+2,"A"); else applySpecial(posB+2,"B"); },350);
    } else {
      if(player==="A"){ setComboA(0); setScoreA(s=>Math.max(0,s-5)); setPosA(p=>Math.max(0,p-1)); }
      else { setComboB(0); setScoreB(s=>Math.max(0,s-5)); setPosB(p=>Math.max(0,p-1)); }
      audio.bad(); setMessage({type:"bad", text:`❌ ${player} incorrecto — retrocede 1`});
    }
    setTimeout(()=>{
      if(posA>=19 || posB>=19){ audio.win(); setShowWin(true); setMessage({type:"win", text: posA>posB? "🏆 A gana!" : posB>posA? "🏆 B gana!":"🤝 Empate!"}); }
      else { setTurn(t=> t==="A"?"B":"A"); nextQuestion(); }
    },700);
  }

  function reset(){ setPosA(0); setPosB(0); setTurn("A"); setScoreA(0); setScoreB(0); setComboA(0); setComboB(0); setCurrent(questions[Math.floor(Math.random()*questions.length)]); setMessage(null); setShowWin(false); }

  return (
    <div className="final-app">
      <div className="topbar"><div className="title">🎯 Caza el Material Correcto — Ultra Duelo 3D</div>
      <div className="hud"><div>A: {scoreA} pts</div><div>B: {scoreB} pts</div><button onClick={reset} className="reset-btn">🔄 Reiniciar</button></div></div>
      <div className="content">
        <div className="scene" ref={mountRef} style={{height:420}}></div>
        <div className="panel">
          <div className="turn">Turno: <strong>{turn}</strong></div>
          <div className="objective">🎯 {current.objective}</div>
          <div className="options">{current.options.map(opt=>(<button key={opt.id} className="opt" onClick={()=>handleAnswer(opt.id)}><span className="emoji">{opt.emoji}</span><div className="text"><div className="t">{opt.title}</div><div className="m">{opt.meta}</div></div></button>))}</div>
          {message && <div className={`msg ${message.type}`}>{message.text}</div>}
          <div className="tips">Tip: usa materiales con licencia o creación propia.</div>
        </div>
      </div>
    </div>
  );
}
