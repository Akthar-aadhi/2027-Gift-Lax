import {createRoot} from 'react-dom/client';import {useState,useEffect,useRef} from 'react'
import {MUSIC,FROM,SIGN,ENDING,POEM} from './config';import './style.css'
import intro from './assets/intro.mp4';import p1 from './assets/p1.jpg';import p2 from './assets/p2.jpg';import p3 from './assets/p3.jpg';import leaf from './assets/leaf.png'

function useSteps(times){const [i,set]=useState(0);useEffect(()=>{let t;const run=()=>{clearTimeout(t);if(!document.hidden&&i<times.length)t=setTimeout(()=>set(i+1),times[i]*1000)};run();document.addEventListener('visibilitychange',run);return()=>{clearTimeout(t);document.removeEventListener('visibilitychange',run)}},[i]);return i}
const Btn=({go,d=2,children})=><button className="btn" style={{animationDelay:d+'s'}} onClick={go}>{children}<i>→</i></button>
const Line=({d,c='',children})=><p className={'in '+c} style={{animationDelay:d+'s'}}>{children}</p>
const Leaf=({c=''})=><img className={'leaf '+c} src={leaf} alt=""/>

function Sky({party}){const ref=useRef()
 useEffect(()=>{const c=ref.current,x=c.getContext('2d');let raf,n=0,s=[]
  const stars=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()*1.7+.3,Math.random()*7])
  const draw=()=>{const w=c.width=c.clientWidth,h=c.height=c.clientHeight;n++
   for(const [a,b,r,p] of stars){x.globalAlpha=.35+.35*Math.sin(n/30+p);x.fillStyle='#F5C56B';x.fillRect(a*w,(b*h-n*r*.08%h+h)%h,r,r)}
   if(party&&n%40==1){const cx=w*(.15+Math.random()*.7),cy=h*(.1+Math.random()*.5),heart=Math.random()<.35,col=['#F5C56B','#C8B5F5','#ff9ecb'][n%3]
    for(let k=0;k<60;k++){const t=k/60*6.283,u=heart?Math.sin(t)**3:Math.cos(t),v=heart?-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16:Math.sin(t);s.push({x:cx,y:cy,u:u*2.6,v:v*2.6,l:1,col})}}
   s=s.filter(q=>q.l>0);for(const q of s){q.x+=q.u;q.y+=q.v;q.u*=.96;q.v=q.v*.96+.015;q.l-=.012;x.globalAlpha=Math.max(0,q.l);x.fillStyle=q.col;x.fillRect(q.x,q.y,2.5,2.5)}
   raf=requestAnimationFrame(draw)};draw();return()=>cancelAnimationFrame(raf)},[party])
 return <canvas ref={ref} className="sky"/>}

function Greeting({next}){return <><p className="from">{FROM}</p><h1>Happy<br/>New Year,<br/><em>Lax</em></h1><Line d={1}>I wanted to be the first to wish you this year, because my 2027 starts with you.</Line><Btn go={next} d={1.8}>See how I’m wishing you</Btn></>}
function Lantern({next}){const i=useSteps([5,3.5]);useEffect(()=>{if(i==2)next()},[i]);return <div className="mid"><h2 className="in">I wrote you something</h2><div className={'lantern '+(i?'fly':'')}>♥</div><small>Watch where it goes</small></div>}
function Letter({next}){return <><h2 className="in">A note for you</h2><Line d={1}>Lax, thank you for making 2026 so happy.</Line><Line d={3}>Loving you is my favourite thing in the world.</Line><Line d={5}>In 2027 I just want more of us: same love, and me right next to you.</Line><Line d={8} c="sign">{SIGN} <Leaf/></Line><Line d={9.5} c="gold">P.S. I sent three more wishes up with it, just for you.</Line><Btn go={next} d={11}>Read my wishes</Btn></>}
function Wishes({next}){const w=['A calm and peaceful heart','Success in all you do','Joy in every little thing you do'],i=useSteps([2,4,4]);return <div className="mid">{i>0&&<h2 key={i} className="pop">{w[i-1]}</h2>}<div className="rockets">{[0,1,2].map(k=><span key={k} className={k<i?'go':''}/>)}</div>{i==3&&<Btn go={next}>My promises to you</Btn>}</div>}
function Promises({next}){const w=['Putting you first, always','Listening to you, always','Believing in you, always'],i=useSteps([2,3.5,3.5]),k=Math.min(Math.max(i-1,0),2);return <div className="mid"><h2 className="top">What I promise you<em>in 2027</em></h2>{Array.from({length:40},(_,j)=><b key={j} className="confetti" style={{left:j*37%100+'%',animationDelay:j%10/5+'s'}}/>)}{i>0&&<div className="card" key={k}>♥<br/>{w[k]}</div>}{i==3&&<Btn go={next}>My toast to you</Btn>}</div>}
function Toast({next}){return <div className="mid"><div className="glasses"><span/><span/></div><Line d={1.5}><strong>My first toast of 2027</strong><em>is to you, Lax.</em></Line><Line d={3}>And to every dream I have for us in 2027.</Line><Btn go={next} d={4}>What I’m manifesting</Btn></div>}
function Gallery({next}){const i=useSteps([2,7,7,7,2.5]);useEffect(()=>{if(i==5)next()},[i]);return <><h2 className="top">More of these, <em>in 2027</em></h2>{i==0&&<div className="lantern small">♥</div>}{[p1,p2,p3].map((p,k)=>i>k&&<figure key={k} className={i==k+1?'show':'stack s'+k}><img src={p} alt={'Lax, photograph '+(k+1)}/></figure>)}<Leaf c="float"/></>}
function Kavithai(){const v=POEM.split('\n\n'),i=useSteps([8,8,10,8,8]);return <div className="mid tamil"><Leaf c="float"/><p key={i} className={'stanza'+(i<5?' leaving':'')} style={{'--hold':([8,8,10,8,8][i]-1)+'s'}}>{v[i]}</p>{i==5&&ENDING.map((l,k)=><Line key={k} d={9+k*2}>{l}</Line>)}</div>}

const scenes=[Greeting,Lantern,Letter,Wishes,Promises,Toast,Gallery,Kavithai]
function App(){const [phase,setPhase]=useState('start'),[n,setN]=useState(0),[mute,setMute]=useState(sessionGet()),vid=useRef(),au=useRef(),[out,setOut]=useState(false),[blocked,setBlocked]=useState(false),[missing,setMissing]=useState(false),busy=useRef(false)
 const next=()=>{if(busy.current)return;busy.current=true;setOut(true);setTimeout(()=>{setN(k=>Math.min(k+1,scenes.length-1));setOut(false);busy.current=false},800)}
 const play=()=>au.current.play().then(()=>setBlocked(false)).catch(e=>setBlocked(e.name=='NotAllowedError'))
 const begin=()=>{if(phase!='start')return;setPhase('intro');vid.current.play().catch(()=>setPhase('start'));const a=au.current;a.muted=true;a.play().then(()=>{a.pause();a.muted=mute}).catch(()=>{})}
 const music=()=>{setPhase('site');const a=au.current;a.muted=mute;a.volume=0;a.currentTime=MUSIC.start;play()}
 useEffect(()=>{if(phase!='site')return;const t=setInterval(()=>{const a=au.current,end=MUSIC.end||a.duration;if(!end)return
   if(a.currentTime>=end-.15||a.ended){a.currentTime=MUSIC.start;a.volume=0;a.play().catch(()=>{})}
   const target=Math.min(MUSIC.volume*(n==7?.6:1),MUSIC.volume*(end-a.currentTime)/MUSIC.fade)
   a.volume=Math.max(0,Math.min(1,a.volume+Math.max(-.02,Math.min(MUSIC.volume/(MUSIC.fade*10),target-a.volume))))},100);return()=>clearInterval(t)},[phase,n])
 const toggle=()=>{au.current.muted=!mute;try{sessionStorage.setItem('mute',+!mute)}catch{}setMute(!mute)}
 const S=scenes[n]
 return <main><audio ref={au} src={MUSIC.src} preload="auto" onError={()=>{console.warn('Missing public/background-music.mp3');setMissing(true)}}/>{missing&&import.meta.env.DEV&&<div className="warn">Music missing: add public/background-music.mp3</div>}{blocked&&<button className="tap music" onClick={play}>Tap for music</button>}
  {phase!='site'?<div className="tribute" onClick={begin}><video ref={vid} src={intro} playsInline preload="auto" onEnded={music} onError={music}/>{phase=='start'&&<button className="tap">Tap to begin</button>}</div>
  :<><Sky party={n==3||n==5}/><section key={n} className={out?'out':''}><S next={next}/></section><div className="bridge"/><button className="mute" onClick={toggle} aria-label={mute?'Unmute music':'Mute music'}>{mute?'🔇':'🔊'}</button></>}</main>}
function sessionGet(){try{return sessionStorage.getItem('mute')=='1'}catch{return false}}
createRoot(document.getElementById('root')).render(<App/>)
