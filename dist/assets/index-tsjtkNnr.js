(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Kr={obsidian:{id:"obsidian",label:"Obsidian Void",bgPrimary:"#040508",bgSecondary:"#0a0d14",bgElevated:"#101520",surfaceGlass:"rgba(12, 16, 26, 0.72)",textPrimary:"#f5f7fb",textMuted:"#9aa4b8",borderSubtle:"rgba(255, 255, 255, 0.10)",studioFloor:"#05070c"},carbon:{id:"carbon",label:"Midnight Carbon",bgPrimary:"#08090c",bgSecondary:"#11131a",bgElevated:"#181b24",surfaceGlass:"rgba(18, 21, 30, 0.74)",textPrimary:"#f8f9fc",textMuted:"#a2a8b8",borderSubtle:"rgba(255, 255, 255, 0.11)",studioFloor:"#090b10"},sapphire:{id:"sapphire",label:"Deep Sapphire",bgPrimary:"#030712",bgSecondary:"#081024",bgElevated:"#0f1b38",surfaceGlass:"rgba(10, 18, 40, 0.72)",textPrimary:"#f2f6ff",textMuted:"#98aacd",borderSubtle:"rgba(140, 180, 255, 0.14)",studioFloor:"#040918"},plum:{id:"plum",label:"Nocturne Plum",bgPrimary:"#07040d",bgSecondary:"#10091c",bgElevated:"#19102b",surfaceGlass:"rgba(18, 10, 32, 0.74)",textPrimary:"#f8f4ff",textMuted:"#ac9ec4",borderSubtle:"rgba(200, 160, 255, 0.14)",studioFloor:"#080510"}},cm=[{id:"cyan-violet",label:"Cyan / Violet",primary:"#00e5ff",secondary:"#8b5cf6"},{id:"electric-blue",label:"Electric Blue",primary:"#38bdf8",secondary:"#6366f1"},{id:"emerald-pulse",label:"Emerald Pulse",primary:"#10b981",secondary:"#06b6d4"},{id:"champagne-gold",label:"Luxury Gold",primary:"#f59e0b",secondary:"#ec4899"},{id:"crimson-nova",label:"Crimson Nova",primary:"#f43f5e",secondary:"#8b5cf6"}],um={brandName:"MIXIO",productName:"MIXIO Wireless Earbuds",tagline:"COMMERCIAL HYPERMOTION EDITION",mainHeadline:"ENGINEERED FOR PURE SONIC DEPTH",productDescription:"Demo showcase powered by a single transparent product photograph. Customize brand identity, copy, pricing, and purchase channels instantly inside the Client Studio.",imagePath:"assets/mixio-wireless-earbuds.png",imageFileName:"MIXIO Wireless Earbuds Showcase.png",accentColor:"#00e5ff",secondaryAccentColor:"#8b5cf6",themeId:"obsidian",currencySymbol:"Rp",productPrice:"[Editable Price]",originalPrice:"[Editable Original Price]",promotionText:"[Editable Promo — e.g. Launch Offer / Free Shipping]",benefits:[{title:"Ergonomic Stem Silhouette",description:"Client benefit placeholder — describe comfort, acoustic seal, or daily wear ergonomics."},{title:"Dual-Finish Charging Case",description:"Client benefit placeholder — highlight pocketable case design, finishes, and LED status indicator."},{title:"Signature Visual Presence",description:"Client benefit placeholder — emphasize tactile build quality and modern minimalist aesthetics."},{title:"Ready For Instant Checkout",description:"Client benefit placeholder — outline warranty, bundle perks, or fast delivery guarantees."}],specifications:[{label:"Brand",value:"MIXIO (Editable)"},{label:"Product Category",value:"True Wireless Earbuds (Editable)"},{label:"Visible Case Finishes",value:"Matte/Gloss Black & Pearl White (From Asset)"},{label:"Audio Driver",value:"[Editable Client Spec]"},{label:"Wireless Connectivity",value:"[Editable Client Spec]"},{label:"Battery Endurance",value:"[Editable Client Spec]"},{label:"Charging Interface",value:"[Editable Client Spec]"},{label:"Package Contents",value:"[Editable Client Spec]"}],faqs:[{question:"How do I customize this landing page for a new client product?",answer:"Open the Client Studio panel from the top navigation bar, upload a transparent PNG product image, edit brand details, pricing, and marketplace URLs, then export a build-ready ZIP package."},{question:"Does the 5-scene WebGL animation require multiple photos or a 3D CAD file?",answer:"No. The HyperMotion Engine generates a 2.5D depth-relief mesh, highlight mask, particle system, and GLSL shader choreography from a single transparent product image."},{question:"What happens when a marketplace or WhatsApp link is left blank?",answer:"Any empty purchase URL is automatically hidden across the hero, final conversion section, and sticky mobile bar so visitors never encounter dead links."}],whatsappNumber:"",whatsappMessage:"Halo, saya tertarik memesan {productName} ({brandName}). Apakah stok masih tersedia?",shopeeUrl:"",tokopediaUrl:"",tiktokShopUrl:"",otherPurchaseUrl:"",otherPurchaseLabel:"Official Store"};function yh(){return JSON.parse(JSON.stringify(um))}const Pl="ridho_studio_v7_client_config";function Sh(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function Dl(s,t){const e={...s};if(!Sh(t))return e;for(const n of Object.keys(s))t[n]!==void 0&&(Array.isArray(s[n])&&Array.isArray(t[n])?e[n]=t[n].map(i=>Sh(i)?{...i}:i):e[n]=t[n]);return e}class hm{constructor(){this.listeners=new Set,this.config=this.loadInitial()}loadInitial(){let t=yh();try{const e=document.getElementById("ridho-embedded-config");e!=null&&e.textContent&&(t=Dl(t,JSON.parse(e.textContent)))}catch{}try{const e=localStorage.getItem(Pl);if(!e)return t;const n=JSON.parse(e);return Dl(t,n)}catch{return t}}get(){return this.config}getTheme(){return Kr[this.config.themeId]||Kr.obsidian}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}notify(t={}){for(const e of this.listeners)e(this.config,t)}update(t,e={persist:!0}){return this.config=Dl(this.config,t),e.persist!==!1&&this.save(),this.notify(e),this.config}save(){try{return localStorage.setItem(Pl,JSON.stringify(this.config)),{ok:!0}}catch(t){return{ok:!1,error:(t==null?void 0:t.message)||"Storage quota exceeded"}}}reset(){this.config=yh();try{localStorage.removeItem(Pl)}catch{}return this.notify({reset:!0,imageChanged:!0}),this.config}}const Go=new hm;function dm(s){return new Promise((t,e)=>{const n=new Image;/^https?:\/\//i.test(s)&&(n.crossOrigin="anonymous"),n.onload=()=>t(n),n.onerror=()=>e(new Error(`Failed to load product image: ${s.slice(0,80)}`)),n.src=s})}function ir(s,t){const e=document.createElement("canvas");return e.width=Math.max(1,Math.round(s)),e.height=Math.max(1,Math.round(t)),e}function fm(s,t,e){const n=s.getContext("2d",{willReadFrequently:!0}),{width:i,height:r}=s,o=n.getImageData(0,0,i,r).data,l=Math.min(1,320/Math.max(i,r)),c=Math.max(16,Math.round(i*l)),u=Math.max(16,Math.round(r*l)),_=ir(c,u).getContext("2d",{willReadFrequently:!0});_.drawImage(s,0,0,c,u);const h=_.getImageData(0,0,c,u).data,g=1e6,m=new Float32Array(c*u),p=new Uint8Array(c*u);for(let k=0;k<c*u;k++)h[k*4+3]>24?(p[k]=1,m[k]=g):(p[k]=0,m[k]=0);for(let k=1;k<u-1;k++){const Y=k*c;for(let B=1;B<c-1;B++){const W=Y+B;if(m[W]===0)continue;let H=m[W];H=Math.min(H,m[W-1]+3),H=Math.min(H,m[W-c]+3),H=Math.min(H,m[W-c-1]+4),H=Math.min(H,m[W-c+1]+4),m[W]=H}}let d=1;for(let k=u-2;k>=1;k--){const Y=k*c;for(let B=c-2;B>=1;B--){const W=Y+B;if(m[W]===0)continue;let H=m[W];H=Math.min(H,m[W+1]+3),H=Math.min(H,m[W+c]+3),H=Math.min(H,m[W+c-1]+4),H=Math.min(H,m[W+c+1]+4),m[W]=H,H<g&&H>d&&(d=H)}}const x=ir(c,u),S=x.getContext("2d"),y=S.createImageData(c,u),A=ir(c,u),D=A.getContext("2d"),T=D.createImageData(c,u);for(let k=0;k<u;k++){const Y=1-k/Math.max(1,u-1);for(let B=0;B<c;B++){const W=k*c+B,H=W*4,F=h[H],V=h[H+1],Z=h[H+2];if(h[H+3]<=12){y.data[H]=0,y.data[H+1]=0,y.data[H+2]=0,y.data[H+3]=255,T.data[H]=0,T.data[H+1]=0,T.data[H+2]=0,T.data[H+3]=255;continue}const q=Math.min(1,m[W]/(d*.82)),tt=Math.pow(q,.65),mt=(.299*F+.587*V+.114*Z)/255,ut=Math.max(0,Math.min(1,tt*.72+Y*.16+mt*.12)),dt=Math.round(ut*255);y.data[H]=dt,y.data[H+1]=dt,y.data[H+2]=dt,y.data[H+3]=255;const St=Math.max(0,1-q*2.4),Et=Math.max(0,(V*.55+Z*.65-F*.85)/255),Ut=Math.max(0,mt-.72)*2.2,zt=Math.min(1,Et*1.9+Ut*.55);T.data[H]=Math.round(St*255),T.data[H+1]=Math.round(zt*255),T.data[H+2]=Math.round(Y*255),T.data[H+3]=255}}S.putImageData(y,0,0),D.putImageData(T,0,0);const L=Math.min(1,512/Math.max(t,e)),E=Math.max(32,Math.round(t*L)),w=Math.max(32,Math.round(e*L)),N=ir(E,w),R=N.getContext("2d");R.filter="blur(2px)",R.drawImage(x,0,0,E,w);const O=ir(E,w),b=O.getContext("2d");return b.filter="blur(1px)",b.drawImage(A,0,0,E,w),{depthCanvas:N,maskCanvas:O,alphaMask:p,gridW:c,gridH:u,rawAlphaPixels:o.length/4}}function pm(s,t,e,n){const i=t.reduce((f,_)=>f+_,0);if(i===0)return[];const r=new Uint8Array(e*n),a=[],o=new Int32Array(e*n);for(let f=0;f<e*n;f++){if(t[f]===0||r[f])continue;let _=0,h=0;o[h++]=f,r[f]=1;let g=0,m=e,p=n,d=0,x=0;for(;_<h;){const S=o[_++];g++;const y=S%e,A=(S-y)/e;y<m&&(m=y),A<p&&(p=A),y>d&&(d=y),A>x&&(x=A);const D=[y>0?S-1:-1,y+1<e?S+1:-1,A>0?S-e:-1,A+1<n?S+e:-1];for(const T of D)T>=0&&t[T]===1&&!r[T]&&(r[T]=1,o[h++]=T)}g/i>=.025&&a.push({minX:m,minY:p,maxX:d,maxY:x,coverage:g/i,gridMask:r,seed:f})}if(a.length<2)return[];const l=s.width,c=s.height,u=[];for(let f=0;f<Math.min(a.length,6);f++){const _=a[f],h=Math.max(0,Math.floor(_.minX/e*l)-4),g=Math.max(0,Math.floor(_.minY/n*c)-4),m=Math.min(l,Math.ceil((_.maxX+1)/e*l)+4),p=Math.min(c,Math.ceil((_.maxY+1)/n*c)+4),d=Math.max(16,m-h),x=Math.max(16,p-g),S=ir(d,x);S.getContext("2d").drawImage(s,h,g,d,x,0,0,d,x);const A=(h+d/2)/l-.5,D=.5-(g+x/2)/c;u.push({id:`island-${f}`,canvas:S,width:d,height:x,normWidth:d/l,normHeight:x/c,offsetX:A,offsetY:D})}return u}async function mm(s,{maxDimension:t=1280}={}){const e=await dm(s),n=e.naturalWidth||e.width,i=e.naturalHeight||e.height,r=Math.min(1,t/Math.max(n,i)),a=Math.max(32,Math.round(n*r)),o=Math.max(32,Math.round(i*r)),l=ir(a,o),c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(e,0,0,a,o);const u=c.getImageData(0,0,a,o).data;let f=a,_=o,h=0,g=0,m=0;const p=a*o;for(let k=0;k<o;k++)for(let Y=0;Y<a;Y++)u[(k*a+Y)*4+3]<=14?m++:(Y<f&&(f=Y),k<_&&(_=k),Y>h&&(h=Y),k>g&&(g=k));(h<=f||g<=_)&&(f=0,_=0,h=a-1,g=o-1);const d=Math.round(Math.max(a,o)*.025),x=Math.max(0,f-d),S=Math.max(0,_-d),y=Math.min(a-x,h-f+1+d*2),A=Math.min(o-S,g-_+1+d*2),D=ir(y,A);D.getContext("2d").drawImage(l,x,S,y,A,0,0,y,A);const{depthCanvas:L,maskCanvas:E,alphaMask:w,gridW:N,gridH:R}=fm(D,y,A),O=pm(D,w,N,R),b=m/p;return{sourceUrl:s,originalWidth:n,originalHeight:i,processedWidth:y,processedHeight:A,aspectRatio:y/A,hasTransparency:b>.05,transparencyPercent:Math.round(b*100),islandCount:O.length>0?O.length:1,segmentationMode:O.length>=2?"isolated-islands":"coherent-strata",segmentationNote:O.length>=2?`${O.length} independent transparent components isolated cleanly.`:"Single connected silhouette preserved intact — using 2.5D depth-strata relief and optical refraction layers without masking artifacts.",colorCanvas:D,depthCanvas:L,maskCanvas:E,islands:O,previewDataUrl:D.toDataURL("image/png"),depthPreviewUrl:L.toDataURL("image/png")}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ku="174",_m=0,bh=1,gm=2,uf=1,vm=2,Ii=3,gr=0,Rn=1,ri=2,ur=0,Ds=1,Jr=2,Mh=3,Eh=4,xm=5,kr=100,ym=101,Sm=102,bm=103,Mm=104,Em=200,wm=201,Tm=202,Am=203,Tc=204,Ac=205,Cm=206,Rm=207,Pm=208,Dm=209,Im=210,Lm=211,Um=212,Om=213,Nm=214,Cc=0,Rc=1,Pc=2,Hs=3,Dc=4,Ic=5,Lc=6,Uc=7,hf=0,Fm=1,km=2,hr=0,Bm=1,zm=2,Hm=3,Gm=4,Vm=5,Wm=6,Xm=7,df=300,Gs=301,Vs=302,Oc=303,Nc=304,Ml=306,Fc=1e3,zr=1001,kc=1002,_i=1003,Ym=1004,Qa=1005,si=1006,Il=1007,Hr=1008,Vi=1009,ff=1010,pf=1011,La=1012,Bu=1013,Qr=1014,Fi=1015,Ya=1016,zu=1017,Hu=1018,Ws=1020,mf=35902,_f=1021,gf=1022,mi=1023,vf=1024,xf=1025,Is=1026,Xs=1027,yf=1028,Gu=1029,Sf=1030,Vu=1031,Wu=1033,Vo=33776,Wo=33777,Xo=33778,Yo=33779,Bc=35840,zc=35841,Hc=35842,Gc=35843,Vc=36196,Wc=37492,Xc=37496,Yc=37808,qc=37809,$c=37810,Zc=37811,jc=37812,Kc=37813,Jc=37814,Qc=37815,tu=37816,eu=37817,nu=37818,iu=37819,ru=37820,su=37821,qo=36492,au=36494,ou=36495,bf=36283,lu=36284,cu=36285,uu=36286,qm=3200,$m=3201,Zm=0,jm=1,Oi="",Tn="srgb",Ys="srgb-linear",sl="linear",_e="srgb",as=7680,wh=519,Km=512,Jm=513,Qm=514,Mf=515,t_=516,e_=517,n_=518,i_=519,Th=35044,Ah="300 es",ki=2e3,al=2001;class ta{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ll=Math.PI/180,hu=180/Math.PI;function qa(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function r_(s,t){return(s%t+t)%t}function Ul(s,t,e){return(1-e)*s+e*t}function ra(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function En(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Se{constructor(t=0,e=0){Se.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,r,a,o,l,c){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],_=n[2],h=n[5],g=n[8],m=i[0],p=i[3],d=i[6],x=i[1],S=i[4],y=i[7],A=i[2],D=i[5],T=i[8];return r[0]=a*m+o*x+l*A,r[3]=a*p+o*S+l*D,r[6]=a*d+o*y+l*T,r[1]=c*m+u*x+f*A,r[4]=c*p+u*S+f*D,r[7]=c*d+u*y+f*T,r[2]=_*m+h*x+g*A,r[5]=_*p+h*S+g*D,r[8]=_*d+h*y+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,_=o*l-u*r,h=c*r-a*l,g=e*f+n*_+i*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=f*m,t[1]=(i*c-u*n)*m,t[2]=(o*n-i*a)*m,t[3]=_*m,t[4]=(u*e-i*l)*m,t[5]=(i*r-o*e)*m,t[6]=h*m,t[7]=(n*l-c*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ol.makeScale(t,e)),this}rotate(t){return this.premultiply(Ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ol=new Jt;function Ef(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ol(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function s_(){const s=ol("canvas");return s.style.display="block",s}const Ch={};function Ir(s){s in Ch||(Ch[s]=!0,console.warn(s))}function a_(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function o_(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function l_(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Rh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c_(){const s={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?sl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ys]:{primaries:t,whitePoint:n,transfer:sl,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),s}const ue=c_();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let os;class u_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=ol("canvas")),os.width=t.width,os.height=t.height;const n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=os}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ol("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zi(e[n]/255)*255):e[n]=zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let h_=0;class Xu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=qa(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Nl(i[a].image)):r.push(Nl(i[a]))}else r=Nl(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Nl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?u_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let d_=0;class Sn extends ta{constructor(t=Sn.DEFAULT_IMAGE,e=Sn.DEFAULT_MAPPING,n=zr,i=zr,r=si,a=Hr,o=mi,l=Vi,c=Sn.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=qa(),this.name="",this.source=new Xu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==df)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fc:t.x=t.x-Math.floor(t.x);break;case zr:t.x=t.x<0?0:1;break;case kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fc:t.y=t.y-Math.floor(t.y);break;case zr:t.y=t.y<0?0:1;break;case kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=df;Sn.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,i=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],u=l[4],f=l[8],_=l[1],h=l[5],g=l[9],m=l[2],p=l[6],d=l[10];if(Math.abs(u-_)<.01&&Math.abs(f-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+_)<.1&&Math.abs(f+m)<.1&&Math.abs(g+p)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,y=(h+1)/2,A=(d+1)/2,D=(u+_)/4,T=(f+m)/4,L=(g+p)/4;return S>y&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=D/n,r=T/n):y>A?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=D/i,r=L/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=L/r),this.set(n,i,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-m)*(f-m)+(_-u)*(_-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-m)/x,this.z=(_-u)/x,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class f_ extends ta{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Xu(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends f_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wf extends Sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_i,this.minFilter=_i,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class p_ extends Sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=_i,this.minFilter=_i,this.wrapR=zr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $a{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3];const _=r[a+0],h=r[a+1],g=r[a+2],m=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=_,t[e+1]=h,t[e+2]=g,t[e+3]=m;return}if(f!==m||l!==_||c!==h||u!==g){let p=1-o;const d=l*_+c*h+u*g+f*m,x=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const A=Math.sqrt(S),D=Math.atan2(A,d*x);p=Math.sin(p*D)/A,o=Math.sin(o*D)/A}const y=o*x;if(l=l*p+_*y,c=c*p+h*y,u=u*p+g*y,f=f*p+m*y,p===1-o){const A=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=A,c*=A,u*=A,f*=A}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=r[a],_=r[a+1],h=r[a+2],g=r[a+3];return t[e]=o*g+u*f+l*h-c*_,t[e+1]=l*g+u*_+c*f-o*h,t[e+2]=c*g+u*h+o*_-l*f,t[e+3]=u*g-o*f-l*_-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),f=o(r/2),_=l(n/2),h=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=_*u*f+c*h*g,this._y=c*h*f-_*u*g,this._z=c*u*g+_*h*f,this._w=c*u*f-_*h*g;break;case"YXZ":this._x=_*u*f+c*h*g,this._y=c*h*f-_*u*g,this._z=c*u*g-_*h*f,this._w=c*u*f+_*h*g;break;case"ZXY":this._x=_*u*f-c*h*g,this._y=c*h*f+_*u*g,this._z=c*u*g+_*h*f,this._w=c*u*f-_*h*g;break;case"ZYX":this._x=_*u*f-c*h*g,this._y=c*h*f+_*u*g,this._z=c*u*g-_*h*f,this._w=c*u*f+_*h*g;break;case"YZX":this._x=_*u*f+c*h*g,this._y=c*h*f+_*u*g,this._z=c*u*g-_*h*f,this._w=c*u*f-_*h*g;break;case"XZY":this._x=_*u*f-c*h*g,this._y=c*h*f-_*u*g,this._z=c*u*g+_*h*f,this._w=c*u*f+_*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],_=n+o+f;if(_>0){const h=.5/Math.sqrt(_+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(a-i)*h}else if(n>o&&n>f){const h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(i+a)/h,this._z=(r+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-n-f);this._w=(r-c)/h,this._x=(i+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-o);this._w=(a-i)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const h=1-e;return this._w=h*a+e*this._w,this._x=h*n+e*this._x,this._y=h*i+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),f=Math.sin((1-e)*u)/c,_=Math.sin(e*u)/c;return this._w=a*f+this._w*_,this._x=n*f+this._x*_,this._y=i*f+this._y*_,this._z=r*f+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class it{constructor(t=0,e=0,n=0){it.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=i+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fl=new it,Dh=new $a;class Za{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sa),eo.subVectors(this.max,sa),ls.subVectors(t.a,sa),cs.subVectors(t.b,sa),us.subVectors(t.c,sa),qi.subVectors(cs,ls),$i.subVectors(us,cs),Er.subVectors(ls,us);let e=[0,-qi.z,qi.y,0,-$i.z,$i.y,0,-Er.z,Er.y,qi.z,0,-qi.x,$i.z,0,-$i.x,Er.z,0,-Er.x,-qi.y,qi.x,0,-$i.y,$i.x,0,-Er.y,Er.x,0];return!kl(e,ls,cs,us,eo)||(e=[1,0,0,0,1,0,0,0,1],!kl(e,ls,cs,us,eo))?!1:(no.crossVectors(qi,$i),e=[no.x,no.y,no.z],kl(e,ls,cs,us,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ai=[new it,new it,new it,new it,new it,new it,new it,new it],ui=new it,to=new Za,ls=new it,cs=new it,us=new it,qi=new it,$i=new it,Er=new it,sa=new it,eo=new it,no=new it,wr=new it;function kl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wr.fromArray(s,r);const o=i.x*Math.abs(wr.x)+i.y*Math.abs(wr.y)+i.z*Math.abs(wr.z),l=t.dot(wr),c=e.dot(wr),u=n.dot(wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const m_=new Za,aa=new it,Bl=new it;class ja{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):m_.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);const e=aa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(aa,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Bl)),this.expandByPoint(aa.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new it,zl=new it,io=new it,Zi=new it,Hl=new it,ro=new it,Gl=new it;class Yu{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){zl.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(zl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=Zi.dot(this.direction),l=-Zi.dot(io),c=Zi.lengthSq(),u=Math.abs(1-a*a);let f,_,h,g;if(u>0)if(f=a*l-o,_=a*o-l,g=r*u,f>=0)if(_>=-g)if(_<=g){const m=1/u;f*=m,_*=m,h=f*(f+a*_+2*o)+_*(a*f+_+2*l)+c}else _=r,f=Math.max(0,-(a*_+o)),h=-f*f+_*(_+2*l)+c;else _=-r,f=Math.max(0,-(a*_+o)),h=-f*f+_*(_+2*l)+c;else _<=-g?(f=Math.max(0,-(-a*r+o)),_=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+_*(_+2*l)+c):_<=g?(f=0,_=Math.min(Math.max(-r,-l),r),h=_*(_+2*l)+c):(f=Math.max(0,-(a*r+o)),_=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+_*(_+2*l)+c);else _=a>0?-r:r,f=Math.max(0,-(a*_+o)),h=-f*f+_*(_+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(zl).addScaledVector(io,_),h}intersectSphere(t,e){Ci.subVectors(t.center,this.origin);const n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,_=this.origin;return c>=0?(n=(t.min.x-_.x)*c,i=(t.max.x-_.x)*c):(n=(t.max.x-_.x)*c,i=(t.min.x-_.x)*c),u>=0?(r=(t.min.y-_.y)*u,a=(t.max.y-_.y)*u):(r=(t.max.y-_.y)*u,a=(t.min.y-_.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-_.z)*f,l=(t.max.z-_.z)*f):(o=(t.max.z-_.z)*f,l=(t.min.z-_.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,i,r){Hl.subVectors(e,t),ro.subVectors(n,t),Gl.crossVectors(Hl,ro);let a=this.direction.dot(Gl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zi.subVectors(this.origin,t);const l=o*this.direction.dot(ro.crossVectors(Zi,ro));if(l<0)return null;const c=o*this.direction.dot(Hl.cross(Zi));if(c<0||l+c>a)return null;const u=-o*Zi.dot(Gl);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le{constructor(t,e,n,i,r,a,o,l,c,u,f,_,h,g,m,p){Le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,f,_,h,g,m,p)}set(t,e,n,i,r,a,o,l,c,u,f,_,h,g,m,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=_,d[3]=h,d[7]=g,d[11]=m,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const _=a*u,h=a*f,g=o*u,m=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+g*c,e[5]=_-m*c,e[9]=-o*l,e[2]=m-_*c,e[6]=g+h*c,e[10]=a*l}else if(t.order==="YXZ"){const _=l*u,h=l*f,g=c*u,m=c*f;e[0]=_+m*o,e[4]=g*o-h,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=h*o-g,e[6]=m+_*o,e[10]=a*l}else if(t.order==="ZXY"){const _=l*u,h=l*f,g=c*u,m=c*f;e[0]=_-m*o,e[4]=-a*f,e[8]=g+h*o,e[1]=h+g*o,e[5]=a*u,e[9]=m-_*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const _=a*u,h=a*f,g=o*u,m=o*f;e[0]=l*u,e[4]=g*c-h,e[8]=_*c+m,e[1]=l*f,e[5]=m*c+_,e[9]=h*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const _=a*l,h=a*c,g=o*l,m=o*c;e[0]=l*u,e[4]=m-_*f,e[8]=g*f+h,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=h*f+g,e[10]=_-m*f}else if(t.order==="XZY"){const _=a*l,h=a*c,g=o*l,m=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=_*f+m,e[5]=a*u,e[9]=h*f-g,e[2]=g*f-h,e[6]=o*u,e[10]=m*f+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(__,t,g_)}lookAt(t,e,n){const i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),ji.crossVectors(n,kn),ji.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),ji.crossVectors(n,kn)),ji.normalize(),so.crossVectors(kn,ji),i[0]=ji.x,i[4]=so.x,i[8]=kn.x,i[1]=ji.y,i[5]=so.y,i[9]=kn.y,i[2]=ji.z,i[6]=so.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],_=n[9],h=n[13],g=n[2],m=n[6],p=n[10],d=n[14],x=n[3],S=n[7],y=n[11],A=n[15],D=i[0],T=i[4],L=i[8],E=i[12],w=i[1],N=i[5],R=i[9],O=i[13],b=i[2],k=i[6],Y=i[10],B=i[14],W=i[3],H=i[7],F=i[11],V=i[15];return r[0]=a*D+o*w+l*b+c*W,r[4]=a*T+o*N+l*k+c*H,r[8]=a*L+o*R+l*Y+c*F,r[12]=a*E+o*O+l*B+c*V,r[1]=u*D+f*w+_*b+h*W,r[5]=u*T+f*N+_*k+h*H,r[9]=u*L+f*R+_*Y+h*F,r[13]=u*E+f*O+_*B+h*V,r[2]=g*D+m*w+p*b+d*W,r[6]=g*T+m*N+p*k+d*H,r[10]=g*L+m*R+p*Y+d*F,r[14]=g*E+m*O+p*B+d*V,r[3]=x*D+S*w+y*b+A*W,r[7]=x*T+S*N+y*k+A*H,r[11]=x*L+S*R+y*Y+A*F,r[15]=x*E+S*O+y*B+A*V,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],_=t[10],h=t[14],g=t[3],m=t[7],p=t[11],d=t[15];return g*(+r*l*f-i*c*f-r*o*_+n*c*_+i*o*h-n*l*h)+m*(+e*l*h-e*c*_+r*a*_-i*a*h+i*c*u-r*l*u)+p*(+e*c*f-e*o*h-r*a*f+n*a*h+r*o*u-n*c*u)+d*(-i*o*u-e*l*f+e*o*_+i*a*f-n*a*_+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],_=t[10],h=t[11],g=t[12],m=t[13],p=t[14],d=t[15],x=f*p*c-m*_*c+m*l*h-o*p*h-f*l*d+o*_*d,S=g*_*c-u*p*c-g*l*h+a*p*h+u*l*d-a*_*d,y=u*m*c-g*f*c+g*o*h-a*m*h-u*o*d+a*f*d,A=g*f*l-u*m*l-g*o*_+a*m*_+u*o*p-a*f*p,D=e*x+n*S+i*y+r*A;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/D;return t[0]=x*T,t[1]=(m*_*r-f*p*r-m*i*h+n*p*h+f*i*d-n*_*d)*T,t[2]=(o*p*r-m*l*r+m*i*c-n*p*c-o*i*d+n*l*d)*T,t[3]=(f*l*r-o*_*r-f*i*c+n*_*c+o*i*h-n*l*h)*T,t[4]=S*T,t[5]=(u*p*r-g*_*r+g*i*h-e*p*h-u*i*d+e*_*d)*T,t[6]=(g*l*r-a*p*r-g*i*c+e*p*c+a*i*d-e*l*d)*T,t[7]=(a*_*r-u*l*r+u*i*c-e*_*c-a*i*h+e*l*h)*T,t[8]=y*T,t[9]=(g*f*r-u*m*r-g*n*h+e*m*h+u*n*d-e*f*d)*T,t[10]=(a*m*r-g*o*r+g*n*c-e*m*c-a*n*d+e*o*d)*T,t[11]=(u*o*r-a*f*r-u*n*c+e*f*c+a*n*h-e*o*h)*T,t[12]=A*T,t[13]=(u*m*i-g*f*i+g*n*_-e*m*_-u*n*p+e*f*p)*T,t[14]=(g*o*i-a*m*i-g*n*l+e*m*l+a*n*p-e*o*p)*T,t[15]=(a*f*i-u*o*i+u*n*l-e*f*l-a*n*_+e*o*_)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,_=r*c,h=r*u,g=r*f,m=a*u,p=a*f,d=o*f,x=l*c,S=l*u,y=l*f,A=n.x,D=n.y,T=n.z;return i[0]=(1-(m+d))*A,i[1]=(h+y)*A,i[2]=(g-S)*A,i[3]=0,i[4]=(h-y)*D,i[5]=(1-(_+d))*D,i[6]=(p+x)*D,i[7]=0,i[8]=(g+S)*T,i[9]=(p-x)*T,i[10]=(1-(_+m))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=hs.set(i[0],i[1],i[2]).length();const a=hs.set(i[4],i[5],i[6]).length(),o=hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],hi.copy(this);const c=1/r,u=1/a,f=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=f,hi.elements[9]*=f,hi.elements[10]*=f,e.setFromRotationMatrix(hi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ki){const l=this.elements,c=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),_=(n+i)/(n-i);let h,g;if(o===ki)h=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===al)h=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=_,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ki){const l=this.elements,c=1/(e-t),u=1/(n-i),f=1/(a-r),_=(e+t)*c,h=(n+i)*u;let g,m;if(o===ki)g=(a+r)*f,m=-2*f;else if(o===al)g=r*f,m=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-_,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=m,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hs=new it,hi=new Le,__=new it(0,0,0),g_=new it(1,1,1),ji=new it,so=new it,kn=new it,Ih=new Le,Lh=new $a;class Wi{constructor(t=0,e=0,n=0,i=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],f=i[2],_=i[6],h=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(_,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(_,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(_,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Tf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let v_=0;const Uh=new it,ds=new $a,Ri=new Le,ao=new it,oa=new it,x_=new it,y_=new $a,Oh=new it(1,0,0),Nh=new it(0,1,0),Fh=new it(0,0,1),kh={type:"added"},S_={type:"removed"},fs={type:"childadded",child:null},Vl={type:"childremoved",child:null};class bn extends ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const t=new it,e=new Wi,n=new $a,i=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new Jt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(oa,ao,this.up):Ri.lookAt(ao,oa,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(Ri),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kh),fs.child=t,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S_),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,t,x_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,y_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),_=a(t.skeletons),h=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),_.length>0&&(n.skeletons=_),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}bn.DEFAULT_UP=new it(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new it,Pi=new it,Wl=new it,Di=new it,ps=new it,ms=new it,Bh=new it,Xl=new it,Yl=new it,ql=new it,$l=new Ne,Zl=new Ne,jl=new Ne;class pi{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),di.subVectors(t,e),i.cross(di);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){di.subVectors(i,e),Pi.subVectors(n,e),Wl.subVectors(t,e);const a=di.dot(di),o=di.dot(Pi),l=di.dot(Wl),c=Pi.dot(Pi),u=Pi.dot(Wl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const _=1/f,h=(c*l-o*u)*_,g=(a*u-o*l)*_;return r.set(1-h-g,g,h)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return $l.setScalar(0),Zl.setScalar(0),jl.setScalar(0),$l.fromBufferAttribute(t,e),Zl.fromBufferAttribute(t,n),jl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(t,e,n,i){return di.subVectors(n,e),Pi.subVectors(t,e),di.cross(Pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),di.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return pi.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ps.subVectors(i,n),ms.subVectors(r,n),Xl.subVectors(t,n);const l=ps.dot(Xl),c=ms.dot(Xl);if(l<=0&&c<=0)return e.copy(n);Yl.subVectors(t,i);const u=ps.dot(Yl),f=ms.dot(Yl);if(u>=0&&f<=u)return e.copy(i);const _=l*f-u*c;if(_<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ps,a);ql.subVectors(t,r);const h=ps.dot(ql),g=ms.dot(ql);if(g>=0&&h<=g)return e.copy(r);const m=h*c-l*g;if(m<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ms,o);const p=u*g-h*f;if(p<=0&&f-u>=0&&h-g>=0)return Bh.subVectors(r,i),o=(f-u)/(f-u+(h-g)),e.copy(i).addScaledVector(Bh,o);const d=1/(p+m+_);return a=m*d,o=_*d,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Kl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ue.workingColorSpace){if(t=r_(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return ue.toWorkingColorSpace(this,i),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){const n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return ue.fromWorkingColorSpace(rn.copy(this),t),Math.round(ae(rn.r*255,0,255))*65536+Math.round(ae(rn.g*255,0,255))*256+Math.round(ae(rn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(rn.copy(this),e);const n=rn.r,i=rn.g,r=rn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Tn){ue.fromWorkingColorSpace(rn.copy(this),t);const e=rn.r,n=rn.g,i=rn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(oo);const n=Ul(Ki.h,oo.h,e),i=Ul(Ki.s,oo.s,e),r=Ul(Ki.l,oo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Zt;Zt.NAMES=Af;let b_=0;class ea extends ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=Ds,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==gr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ac&&(n.blendDst=this.blendDst),this.blendEquation!==kr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Cf extends ea{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Be=new it,lo=new Se;let M_=0;class xn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ra(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ra(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ra(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ra(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ra(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),i=En(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),i=En(i,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Th&&(t.usage=this.usage),t}}class Rf extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pf extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Hi extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let E_=0;const Qn=new Le,Jl=new bn,_s=new it,Bn=new Za,la=new Za,Ze=new it;class gi extends ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ef(t)?Pf:Rf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Hi(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Za);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ja);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(Bn.min,la.min),Bn.expandByPoint(Ze),Ze.addVectors(Bn.max,la.max),Bn.expandByPoint(Ze)):(Bn.expandByPoint(la.min),Bn.expandByPoint(la.max))}Bn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ze.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Ze.add(_s)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new it,l[L]=new it;const c=new it,u=new it,f=new it,_=new Se,h=new Se,g=new Se,m=new it,p=new it;function d(L,E,w){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,w),_.fromBufferAttribute(r,L),h.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),u.sub(c),f.sub(c),h.sub(_),g.sub(_);const N=1/(h.x*g.y-g.x*h.y);isFinite(N)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(N),p.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(N),o[L].add(m),o[E].add(m),o[w].add(m),l[L].add(p),l[E].add(p),l[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,E=x.length;L<E;++L){const w=x[L],N=w.start,R=w.count;for(let O=N,b=N+R;O<b;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new it,y=new it,A=new it,D=new it;function T(L){A.fromBufferAttribute(i,L),D.copy(A);const E=o[L];S.copy(E),S.sub(A.multiplyScalar(A.dot(E))).normalize(),y.crossVectors(D,E);const N=y.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,N)}for(let L=0,E=x.length;L<E;++L){const w=x[L],N=w.start,R=w.count;for(let O=N,b=N+R;O<b;O+=3)T(t.getX(O+0)),T(t.getX(O+1)),T(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let _=0,h=n.count;_<h;_++)n.setXYZ(_,0,0,0);const i=new it,r=new it,a=new it,o=new it,l=new it,c=new it,u=new it,f=new it;if(t)for(let _=0,h=t.count;_<h;_+=3){const g=t.getX(_+0),m=t.getX(_+1),p=t.getX(_+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let _=0,h=e.count;_<h;_+=3)i.fromBufferAttribute(e,_+0),r.fromBufferAttribute(e,_+1),a.fromBufferAttribute(e,_+2),u.subVectors(a,r),f.subVectors(i,r),u.cross(f),n.setXYZ(_+0,u.x,u.y,u.z),n.setXYZ(_+1,u.x,u.y,u.z),n.setXYZ(_+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,f=o.normalized,_=new c.constructor(l.length*u);let h=0,g=0;for(let m=0,p=l.length;m<p;m++){o.isInterleavedBufferAttribute?h=l[m]*o.data.stride+o.offset:h=l[m]*u;for(let d=0;d<u;d++)_[g++]=c[h++]}return new xn(_,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new gi,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const _=c[u],h=t(_,n);l.push(h)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,_=c.length;f<_;f++){const h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],f=r[c];for(let _=0,h=f.length;_<h;_++)u.push(f[_].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zh=new Le,Tr=new Yu,co=new ja,Hh=new it,uo=new it,ho=new it,fo=new it,Ql=new it,po=new it,Gh=new it,mo=new it;class vn extends bn{constructor(t=new gi,e=new Cf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(Ql.fromBufferAttribute(f,t),a?po.addScaledVector(Ql,u):po.addScaledVector(Ql.sub(e),u))}e.add(po)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(co.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(co,Hh)===null||Tr.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,_=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=_.length;g<m;g++){const p=_[g],d=a[p.materialIndex],x=Math.max(p.start,h.start),S=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let y=x,A=S;y<A;y+=3){const D=o.getX(y),T=o.getX(y+1),L=o.getX(y+2);i=_o(this,d,t,n,c,u,f,D,T,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,h.start),m=Math.min(o.count,h.start+h.count);for(let p=g,d=m;p<d;p+=3){const x=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);i=_o(this,a,t,n,c,u,f,x,S,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,m=_.length;g<m;g++){const p=_[g],d=a[p.materialIndex],x=Math.max(p.start,h.start),S=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let y=x,A=S;y<A;y+=3){const D=y,T=y+1,L=y+2;i=_o(this,d,t,n,c,u,f,D,T,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,h.start),m=Math.min(l.count,h.start+h.count);for(let p=g,d=m;p<d;p+=3){const x=p,S=p+1,y=p+2;i=_o(this,a,t,n,c,u,f,x,S,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function w_(s,t,e,n,i,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===gr,o),l===null)return null;mo.copy(o),mo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(mo);return c<e.near||c>e.far?null:{distance:c,point:mo.clone(),object:s}}function _o(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,uo),s.getVertexPosition(l,ho),s.getVertexPosition(c,fo);const u=w_(s,t,e,n,uo,ho,fo,Gh);if(u){const f=new it;pi.getBarycoord(Gh,uo,ho,fo,f),i&&(u.uv=pi.getInterpolatedAttribute(i,o,l,c,f,new Se)),r&&(u.uv1=pi.getInterpolatedAttribute(r,o,l,c,f,new Se)),a&&(u.normal=pi.getInterpolatedAttribute(a,o,l,c,f,new it),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const _={a:o,b:l,c,normal:new it,materialIndex:0};pi.getNormal(uo,ho,fo,_.normal),u.face=_,u.barycoord=f}return u}class Ka extends gi{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let _=0,h=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Hi(c,3)),this.setAttribute("normal",new Hi(u,3)),this.setAttribute("uv",new Hi(f,2));function g(m,p,d,x,S,y,A,D,T,L,E){const w=y/T,N=A/L,R=y/2,O=A/2,b=D/2,k=T+1,Y=L+1;let B=0,W=0;const H=new it;for(let F=0;F<Y;F++){const V=F*N-O;for(let Z=0;Z<k;Z++){const _t=Z*w-R;H[m]=_t*x,H[p]=V*S,H[d]=b,c.push(H.x,H.y,H.z),H[m]=0,H[p]=0,H[d]=D>0?1:-1,u.push(H.x,H.y,H.z),f.push(Z/T),f.push(1-F/L),B+=1}}for(let F=0;F<L;F++)for(let V=0;V<T;V++){const Z=_+V+k*F,_t=_+V+k*(F+1),q=_+(V+1)+k*(F+1),tt=_+(V+1)+k*F;l.push(Z,_t,tt),l.push(_t,q,tt),W+=6}o.addGroup(h,W,E),h+=W,_+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function pn(s){const t={};for(let e=0;e<s.length;e++){const n=qs(s[e]);for(const i in n)t[i]=n[i]}return t}function T_(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Df(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const A_={clone:qs,merge:pn};var C_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends ea{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C_,this.fragmentShader=R_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=T_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class If extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new it,Vh=new Se,Wh=new Se;class ei extends If{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hu*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,Vh,Wh),e.subVectors(Wh,Vh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,vs=1;class P_ extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ei(gs,vs,t,e);i.layers=this.layers,this.add(i);const r=new ei(gs,vs,t,e);r.layers=this.layers,this.add(r);const a=new ei(gs,vs,t,e);a.layers=this.layers,this.add(a);const o=new ei(gs,vs,t,e);o.layers=this.layers,this.add(o);const l=new ei(gs,vs,t,e);l.layers=this.layers,this.add(l);const c=new ei(gs,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===al)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),_=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(f,_,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Lf extends Sn{constructor(t,e,n,i,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Gs,super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class D_ extends ts{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lf(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ka(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:ur});r.uniforms.tEquirect.value=e;const a=new vn(i,r),o=e.minFilter;return e.minFilter===Hr&&(e.minFilter=si),new P_(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class rr extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I_={type:"move"};class tc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const m of t.hand.values()){const p=e.getJointPose(m,n),d=this._getHandJoint(c,m);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],_=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&_>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&_<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new rr;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class L_ extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ec=new it,U_=new it,O_=new Jt;class Lr{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ec.subVectors(n,e).cross(U_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ec),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||O_.getNormalMatrix(t),i=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ar=new ja,go=new it;class Uf{constructor(t=new Lr,e=new Lr,n=new Lr,i=new Lr,r=new Lr,a=new Lr){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],u=i[5],f=i[6],_=i[7],h=i[8],g=i[9],m=i[10],p=i[11],d=i[12],x=i[13],S=i[14],y=i[15];if(n[0].setComponents(l-r,_-c,p-h,y-d).normalize(),n[1].setComponents(l+r,_+c,p+h,y+d).normalize(),n[2].setComponents(l+a,_+u,p+g,y+x).normalize(),n[3].setComponents(l-a,_-u,p-g,y-x).normalize(),n[4].setComponents(l-o,_-f,p-m,y-S).normalize(),e===ki)n[5].setComponents(l+o,_+f,p+m,y+S).normalize();else if(e===al)n[5].setComponents(o,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){return Ar.center.set(0,0,0),Ar.radius=.7071067811865476,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(go.x=i.normal.x>0?t.max.x:t.min.x,go.y=i.normal.y>0?t.max.y:t.min.y,go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Of extends ea{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ll=new it,cl=new it,Xh=new Le,ca=new Yu,vo=new ja,nc=new it,Yh=new it;class N_ extends bn{constructor(t=new gi,e=new Of){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ll.fromBufferAttribute(e,i-1),cl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ll.distanceTo(cl);t.setAttribute("lineDistance",new Hi(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(i),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Xh.copy(i).invert(),ca.copy(t.ray).applyMatrix4(Xh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,_=n.attributes.position;if(u!==null){const h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let m=h,p=g-1;m<p;m+=c){const d=u.getX(m),x=u.getX(m+1),S=xo(this,t,ca,l,d,x,m);S&&e.push(S)}if(this.isLineLoop){const m=u.getX(g-1),p=u.getX(h),d=xo(this,t,ca,l,m,p,g-1);d&&e.push(d)}}else{const h=Math.max(0,a.start),g=Math.min(_.count,a.start+a.count);for(let m=h,p=g-1;m<p;m+=c){const d=xo(this,t,ca,l,m,m+1,m);d&&e.push(d)}if(this.isLineLoop){const m=xo(this,t,ca,l,g-1,h,g-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xo(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(ll.fromBufferAttribute(o,i),cl.fromBufferAttribute(o,r),e.distanceSqToSegment(ll,cl,nc,Yh)>n)return;nc.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(nc);if(!(c<t.near||c>t.far))return{distance:c,point:Yh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const qh=new it,$h=new it;class F_ extends N_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)qh.fromBufferAttribute(e,i),$h.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+qh.distanceTo($h);t.setAttribute("lineDistance",new Hi(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class k_ extends ea{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zh=new Le,du=new Yu,yo=new ja,So=new it;class B_ extends bn{constructor(t=new gi,e=new k_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(i),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Zh.copy(i).invert(),du.copy(t.ray).applyMatrix4(Zh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const _=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let g=_,m=h;g<m;g++){const p=c.getX(g);So.fromBufferAttribute(f,p),jh(So,p,l,i,t,e,this)}}else{const _=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let g=_,m=h;g<m;g++)So.fromBufferAttribute(f,g),jh(So,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jh(s,t,e,n,i,r,a){const o=du.distanceSqToPoint(s);if(o<e){const l=new it;du.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class z_ extends Sn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nf extends Sn{constructor(t,e,n,i,r,a,o,l,c,u=Is){if(u!==Is&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Is&&(n=Qr),n===void 0&&u===Xs&&(n=Ws),super(null,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:_i,this.minFilter=l!==void 0?l:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class yi extends gi{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,f=t/o,_=e/l,h=[],g=[],m=[],p=[];for(let d=0;d<u;d++){const x=d*_-a;for(let S=0;S<c;S++){const y=S*f-r;g.push(y,-x,0),m.push(0,0,1),p.push(S/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<o;x++){const S=x+c*d,y=x+c*(d+1),A=x+1+c*(d+1),D=x+1+c*d;h.push(S,y,D),h.push(y,A,D)}this.setIndex(h),this.setAttribute("position",new Hi(g,3)),this.setAttribute("normal",new Hi(m,3)),this.setAttribute("uv",new Hi(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yi(t.width,t.height,t.widthSegments,t.heightSegments)}}class H_ extends ea{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class G_ extends ea{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class V_ extends If{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class W_ extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class X_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Kh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Kh(){return performance.now()}function Jh(s,t,e,n){const i=Y_(n);switch(e){case _f:return s*t;case vf:return s*t;case xf:return s*t*2;case yf:return s*t/i.components*i.byteLength;case Gu:return s*t/i.components*i.byteLength;case Sf:return s*t*2/i.components*i.byteLength;case Vu:return s*t*2/i.components*i.byteLength;case gf:return s*t*3/i.components*i.byteLength;case mi:return s*t*4/i.components*i.byteLength;case Wu:return s*t*4/i.components*i.byteLength;case Vo:case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xo:case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case zc:case Gc:return Math.max(s,16)*Math.max(t,8)/4;case Bc:case Hc:return Math.max(s,8)*Math.max(t,8)/2;case Vc:case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case tu:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case eu:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nu:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case iu:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ru:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case su:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case qo:case au:case ou:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bf:case lu:return Math.ceil(s/4)*Math.ceil(t/4)*8;case cu:case uu:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y_(s){switch(s){case Vi:case ff:return{byteLength:1,components:1};case La:case pf:case Ya:return{byteLength:2,components:1};case zu:case Hu:return{byteLength:2,components:4};case Qr:case Bu:case Fi:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ku}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ku);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ff(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function q_(s){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,f=c.byteLength,_=s.createBuffer();s.bindBuffer(l,_),s.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:_,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,u);else{f.sort((h,g)=>h.start-g.start);let _=0;for(let h=1;h<f.length;h++){const g=f[_],m=f[h];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++_,f[_]=m)}f.length=_+1;for(let h=0,g=f.length;h<g;h++){const m=f[h];s.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var $_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,j_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,og=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,lg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,i0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,I0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,G0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ev=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,nv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,av=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ov=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,lv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,dv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,pv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,mv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_v=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,vv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,wv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:$_,alphahash_pars_fragment:Z_,alphamap_fragment:j_,alphamap_pars_fragment:K_,alphatest_fragment:J_,alphatest_pars_fragment:Q_,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:rg,beginnormal_vertex:sg,bsdfs:ag,iridescence_fragment:og,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:hg,clipping_planes_vertex:dg,color_fragment:fg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:_g,common:gg,cube_uv_reflection_fragment:vg,defaultnormal_vertex:xg,displacementmap_pars_vertex:yg,displacementmap_vertex:Sg,emissivemap_fragment:bg,emissivemap_pars_fragment:Mg,colorspace_fragment:Eg,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Cg,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:zg,envmap_vertex:Pg,fog_vertex:Dg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Ug,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Ng,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:kg,lights_pars_begin:Bg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:Yg,lights_fragment_begin:qg,lights_fragment_maps:$g,lights_fragment_end:Zg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:Qg,map_fragment:t0,map_pars_fragment:e0,map_particle_fragment:n0,map_particle_pars_fragment:i0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:s0,morphinstance_vertex:a0,morphcolor_vertex:o0,morphnormal_vertex:l0,morphtarget_pars_vertex:c0,morphtarget_vertex:u0,normal_fragment_begin:h0,normal_fragment_maps:d0,normal_pars_fragment:f0,normal_pars_vertex:p0,normal_vertex:m0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:y0,opaque_fragment:S0,packing:b0,premultiplied_alpha_fragment:M0,project_vertex:E0,dithering_fragment:w0,dithering_pars_fragment:T0,roughnessmap_fragment:A0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:P0,shadowmap_vertex:D0,shadowmask_pars_fragment:I0,skinbase_vertex:L0,skinning_pars_vertex:U0,skinning_vertex:O0,skinnormal_vertex:N0,specularmap_fragment:F0,specularmap_pars_fragment:k0,tonemapping_fragment:B0,tonemapping_pars_fragment:z0,transmission_fragment:H0,transmission_pars_fragment:G0,uv_pars_fragment:V0,uv_pars_vertex:W0,uv_vertex:X0,worldpos_vertex:Y0,background_vert:q0,background_frag:$0,backgroundCube_vert:Z0,backgroundCube_frag:j0,cube_vert:K0,cube_frag:J0,depth_vert:Q0,depth_frag:tv,distanceRGBA_vert:ev,distanceRGBA_frag:nv,equirect_vert:iv,equirect_frag:rv,linedashed_vert:sv,linedashed_frag:av,meshbasic_vert:ov,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:uv,meshmatcap_vert:hv,meshmatcap_frag:dv,meshnormal_vert:fv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:_v,meshphysical_vert:gv,meshphysical_frag:vv,meshtoon_vert:xv,meshtoon_frag:yv,points_vert:Sv,points_frag:bv,shadow_vert:Mv,shadow_frag:Ev,sprite_vert:wv,sprite_frag:Tv},At={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Si={basic:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:pn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:pn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:pn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:pn([At.points,At.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:pn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:pn([At.common,At.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:pn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:pn([At.sprite,At.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:pn([At.common,At.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:pn([At.lights,At.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Si.physical={uniforms:pn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const bo={r:0,b:0,g:0},Cr=new Wi,Av=new Le;function Cv(s,t,e,n,i,r,a){const o=new Zt(0);let l=r===!0?0:1,c,u,f=null,_=0,h=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function m(S){let y=!1;const A=g(S);A===null?d(o,l):A&&A.isColor&&(d(A,1),y=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(S,y){const A=g(y);A&&(A.isCubeTexture||A.mapping===Ml)?(u===void 0&&(u=new vn(new Ka(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:qs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Cr.copy(y.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Cr)),u.material.toneMapped=ue.getTransfer(A.colorSpace)!==_e,(f!==A||_!==A.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,f=A,_=A.version,h=s.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new vn(new yi(2,2),new Un({name:"BackgroundMaterial",uniforms:qs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ue.getTransfer(A.colorSpace)!==_e,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||_!==A.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,f=A,_=A.version,h=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,y){S.getRGB(bo,Df(s)),n.buffers.color.setClear(bo.r,bo.g,bo.b,y,a)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),l=y,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:m,addToRenderList:p,dispose:x}}function Rv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=_(null);let r=i,a=!1;function o(w,N,R,O,b){let k=!1;const Y=f(O,R,N);r!==Y&&(r=Y,c(r.object)),k=h(w,O,R,b),k&&g(w,O,R,b),b!==null&&t.update(b,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(w,N,R,O),b!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function f(w,N,R){const O=R.wireframe===!0;let b=n[w.id];b===void 0&&(b={},n[w.id]=b);let k=b[N.id];k===void 0&&(k={},b[N.id]=k);let Y=k[O];return Y===void 0&&(Y=_(l()),k[O]=Y),Y}function _(w){const N=[],R=[],O=[];for(let b=0;b<e;b++)N[b]=0,R[b]=0,O[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:R,attributeDivisors:O,object:w,attributes:{},index:null}}function h(w,N,R,O){const b=r.attributes,k=N.attributes;let Y=0;const B=R.getAttributes();for(const W in B)if(B[W].location>=0){const F=b[W];let V=k[W];if(V===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),F===void 0||F.attribute!==V||V&&F.data!==V.data)return!0;Y++}return r.attributesNum!==Y||r.index!==O}function g(w,N,R,O){const b={},k=N.attributes;let Y=0;const B=R.getAttributes();for(const W in B)if(B[W].location>=0){let F=k[W];F===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(F=w.instanceColor));const V={};V.attribute=F,F&&F.data&&(V.data=F.data),b[W]=V,Y++}r.attributes=b,r.attributesNum=Y,r.index=O}function m(){const w=r.newAttributes;for(let N=0,R=w.length;N<R;N++)w[N]=0}function p(w){d(w,0)}function d(w,N){const R=r.newAttributes,O=r.enabledAttributes,b=r.attributeDivisors;R[w]=1,O[w]===0&&(s.enableVertexAttribArray(w),O[w]=1),b[w]!==N&&(s.vertexAttribDivisor(w,N),b[w]=N)}function x(){const w=r.newAttributes,N=r.enabledAttributes;for(let R=0,O=N.length;R<O;R++)N[R]!==w[R]&&(s.disableVertexAttribArray(R),N[R]=0)}function S(w,N,R,O,b,k,Y){Y===!0?s.vertexAttribIPointer(w,N,R,b,k):s.vertexAttribPointer(w,N,R,O,b,k)}function y(w,N,R,O){m();const b=O.attributes,k=R.getAttributes(),Y=N.defaultAttributeValues;for(const B in k){const W=k[B];if(W.location>=0){let H=b[B];if(H===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),H!==void 0){const F=H.normalized,V=H.itemSize,Z=t.get(H);if(Z===void 0)continue;const _t=Z.buffer,q=Z.type,tt=Z.bytesPerElement,mt=q===s.INT||q===s.UNSIGNED_INT||H.gpuType===Bu;if(H.isInterleavedBufferAttribute){const ut=H.data,dt=ut.stride,St=H.offset;if(ut.isInstancedInterleavedBuffer){for(let Et=0;Et<W.locationSize;Et++)d(W.location+Et,ut.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let Et=0;Et<W.locationSize;Et++)S(W.location+Et,V/W.locationSize,q,F,dt*tt,(St+V/W.locationSize*Et)*tt,mt)}else{if(H.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)d(W.location+ut,H.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut);s.bindBuffer(s.ARRAY_BUFFER,_t);for(let ut=0;ut<W.locationSize;ut++)S(W.location+ut,V/W.locationSize,q,F,V*tt,V/W.locationSize*ut*tt,mt)}}else if(Y!==void 0){const F=Y[B];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(W.location,F);break;case 3:s.vertexAttrib3fv(W.location,F);break;case 4:s.vertexAttrib4fv(W.location,F);break;default:s.vertexAttrib1fv(W.location,F)}}}}x()}function A(){L();for(const w in n){const N=n[w];for(const R in N){const O=N[R];for(const b in O)u(O[b].object),delete O[b];delete N[R]}delete n[w]}}function D(w){if(n[w.id]===void 0)return;const N=n[w.id];for(const R in N){const O=N[R];for(const b in O)u(O[b].object),delete O[b];delete N[R]}delete n[w.id]}function T(w){for(const N in n){const R=n[N];if(R[w.id]===void 0)continue;const O=R[w.id];for(const b in O)u(O[b].object),delete O[b];delete R[w.id]}}function L(){E(),a=!0,r!==i&&(r=i,c(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:D,releaseStatesOfProgram:T,initAttributes:m,enableAttribute:p,disableUnusedAttributes:x}}function Pv(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,f){f!==0&&(s.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function o(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];e.update(h,n,1)}function l(c,u,f,_){if(f===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)a(c[g],u[g],_[g]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,_,0,f);let g=0;for(let m=0;m<f;m++)g+=u[m]*_[m];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==mi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const L=T===Ya&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vi&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Fi&&!L)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=e.logarithmicDepthBuffer===!0,_=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,D=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:_,maxTextures:h,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:A,maxSamples:D}}function Iv(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Lr,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,_){const h=f.length!==0||_||n!==0||i;return i=_,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,_){e=u(f,_,0)},this.setState=function(f,_,h){const g=f.clippingPlanes,m=f.clipIntersection,p=f.clipShadows,d=s.get(f);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{const x=r?0:n,S=x*4;let y=d.clippingState||null;l.value=y,y=u(g,_,S,h);for(let A=0;A!==S;++A)y[A]=e[A];d.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,_,h,g){const m=f!==null?f.length:0;let p=null;if(m!==0){if(p=l.value,g!==!0||p===null){const d=h+m*4,x=_.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,y=h;S!==m;++S,y+=4)a.copy(f[S]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function Lv(s){let t=new WeakMap;function e(a,o){return o===Oc?a.mapping=Gs:o===Nc&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Oc||o===Nc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new D_(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const As=4,Qh=[.125,.215,.35,.446,.526,.582],Br=20,ic=new V_,td=new Zt;let rc=null,sc=0,ac=0,oc=!1;const Ur=(1+Math.sqrt(5))/2,xs=1/Ur,ed=[new it(-Ur,xs,0),new it(Ur,xs,0),new it(-xs,0,Ur),new it(xs,0,Ur),new it(0,Ur,-xs),new it(0,Ur,xs),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],Uv=new it;class nd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Uv}=r;rc=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,sc,ac),this._renderer.xr.enabled=oc,t.scissorTest=!1,Mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:Ya,format:mi,colorSpace:Ys,depthBuffer:!1},i=id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=Nv(r,t,e)}return i}_compileMaterial(t){const e=new vn(this._lodPlanes[0],t);this._renderer.compile(e,ic)}_sceneToCubeUV(t,e,n,i,r){const l=new ei(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,_=f.autoClear,h=f.toneMapping;f.getClearColor(td),f.toneMapping=hr,f.autoClear=!1;const g=new Cf({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new vn(new Ka,g);let p=!1;const d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,p=!0):(g.color.copy(td),p=!0);for(let x=0;x<6;x++){const S=x%3;S===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):S===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));const y=this._cubeSize;Mo(i,S*y,x>2?y:0,y,y),f.setRenderTarget(i),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=_,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gs||t.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new vn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Mo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ic)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ed[(i-r-1)%ed.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new vn(this._lodPlanes[i],c),_=c.uniforms,h=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Br-1),m=r/g,p=isFinite(r)?1+Math.floor(u*m):Br;p>Br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Br}`);const d=[];let x=0;for(let T=0;T<Br;++T){const L=T/m,E=Math.exp(-L*L/2);d.push(E),T===0?x+=E:T<p&&(x+=2*E)}for(let T=0;T<d.length;T++)d[T]=d[T]/x;_.envMap.value=t.texture,_.samples.value=p,_.weights.value=d,_.latitudinal.value=a==="latitudinal",o&&(_.poleAxis.value=o);const{_lodMax:S}=this;_.dTheta.value=g,_.mipInt.value=S-n;const y=this._sizeLods[i],A=3*y*(i>S-As?i-S+As:0),D=4*(this._cubeSize-y);Mo(e,A,D,3*y,2*y),l.setRenderTarget(e),l.render(f,ic)}}function Ov(s){const t=[],e=[],n=[];let i=s;const r=s-As+1+Qh.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-As?l=Qh[a-s+As-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,f=1+c,_=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,m=3,p=2,d=1,x=new Float32Array(m*g*h),S=new Float32Array(p*g*h),y=new Float32Array(d*g*h);for(let D=0;D<h;D++){const T=D%3*2/3-1,L=D>2?0:-1,E=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(E,m*g*D),S.set(_,p*g*D);const w=[D,D,D,D,D,D];y.set(w,d*g*D)}const A=new gi;A.setAttribute("position",new xn(x,m)),A.setAttribute("uv",new xn(S,p)),A.setAttribute("faceIndex",new xn(y,d)),t.push(A),i>As&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function id(s,t,e){const n=new ts(s,t,e);return n.texture.mapping=Ml,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Nv(s,t,e){const n=new Float32Array(Br),i=new it(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function rd(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function sd(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function qu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Fv(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Oc||l===Nc,u=l===Gs||l===Vs;if(c||u){let f=t.get(o);const _=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==_)return e===null&&(e=new nd(s)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const h=o.image;return c&&h&&h.height>0||u&&h&&i(h)?(e===null&&(e=new nd(s)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function i(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function kv(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Bv(s,t,e,n){const i={},r=new WeakMap;function a(f){const _=f.target;_.index!==null&&t.remove(_.index);for(const g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",a),delete i[_.id];const h=r.get(_);h&&(t.remove(h),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function o(f,_){return i[_.id]===!0||(_.addEventListener("dispose",a),i[_.id]=!0,e.memory.geometries++),_}function l(f){const _=f.attributes;for(const h in _)t.update(_[h],s.ARRAY_BUFFER)}function c(f){const _=[],h=f.index,g=f.attributes.position;let m=0;if(h!==null){const x=h.array;m=h.version;for(let S=0,y=x.length;S<y;S+=3){const A=x[S+0],D=x[S+1],T=x[S+2];_.push(A,D,D,T,T,A)}}else if(g!==void 0){const x=g.array;m=g.version;for(let S=0,y=x.length/3-1;S<y;S+=3){const A=S+0,D=S+1,T=S+2;_.push(A,D,D,T,T,A)}}else return;const p=new(Ef(_)?Pf:Rf)(_,1);p.version=m;const d=r.get(f);d&&t.remove(d),r.set(f,p)}function u(f){const _=r.get(f);if(_){const h=f.index;h!==null&&_.version<h.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function zv(s,t,e){let n;function i(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function l(_,h){s.drawElements(n,h,r,_*a),e.update(h,n,1)}function c(_,h,g){g!==0&&(s.drawElementsInstanced(n,h,r,_*a,g),e.update(h,n,g))}function u(_,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,_,0,g);let p=0;for(let d=0;d<g;d++)p+=h[d];e.update(p,n,1)}function f(_,h,g,m){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<_.length;d++)c(_[d]/a,h[d],m[d]);else{p.multiDrawElementsInstancedWEBGL(n,h,0,r,_,0,m,0,g);let d=0;for(let x=0;x<g;x++)d+=h[x]*m[x];e.update(d,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Hv(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Gv(s,t,e){const n=new WeakMap,i=new Ne;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let _=n.get(o);if(_===void 0||_.count!==f){let w=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var h=w;_!==void 0&&_.texture.dispose();const g=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),m===!0&&(y=2),p===!0&&(y=3);let A=o.attributes.position.count*y,D=1;A>t.maxTextureSize&&(D=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const T=new Float32Array(A*D*4*f),L=new wf(T,A,D,f);L.type=Fi,L.needsUpdate=!0;const E=y*4;for(let N=0;N<f;N++){const R=d[N],O=x[N],b=S[N],k=A*D*4*N;for(let Y=0;Y<R.count;Y++){const B=Y*E;g===!0&&(i.fromBufferAttribute(R,Y),T[k+B+0]=i.x,T[k+B+1]=i.y,T[k+B+2]=i.z,T[k+B+3]=0),m===!0&&(i.fromBufferAttribute(O,Y),T[k+B+4]=i.x,T[k+B+5]=i.y,T[k+B+6]=i.z,T[k+B+7]=0),p===!0&&(i.fromBufferAttribute(b,Y),T[k+B+8]=i.x,T[k+B+9]=i.y,T[k+B+10]=i.z,T[k+B+11]=b.itemSize===4?i.w:1)}}_={count:f,texture:L,size:new Se(A,D)},n.set(o,_),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const m=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:r}}function Vv(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,f=t.get(l,u);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const _=l.skeleton;i.get(_)!==c&&(_.update(),i.set(_,c))}return f}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const kf=new Sn,ad=new Nf(1,1),Bf=new wf,zf=new p_,Hf=new Lf,od=[],ld=[],cd=new Float32Array(16),ud=new Float32Array(9),hd=new Float32Array(4);function na(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=od[i];if(r===void 0&&(r=new Float32Array(i),od[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function $e(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function El(s,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Wv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Xv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2fv(this.addr,t),$e(e,t)}}function Yv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;s.uniform3fv(this.addr,t),$e(e,t)}}function qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4fv(this.addr,t),$e(e,t)}}function $v(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;hd.set(n),s.uniformMatrix2fv(this.addr,!1,hd),$e(e,n)}}function Zv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;ud.set(n),s.uniformMatrix3fv(this.addr,!1,ud),$e(e,n)}}function jv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(qe(e,n))return;cd.set(n),s.uniformMatrix4fv(this.addr,!1,cd),$e(e,n)}}function Kv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Jv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2iv(this.addr,t),$e(e,t)}}function Qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3iv(this.addr,t),$e(e,t)}}function tx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4iv(this.addr,t),$e(e,t)}}function ex(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function nx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;s.uniform2uiv(this.addr,t),$e(e,t)}}function ix(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;s.uniform3uiv(this.addr,t),$e(e,t)}}function rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;s.uniform4uiv(this.addr,t),$e(e,t)}}function sx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ad.compareFunction=Mf,r=ad):r=kf,e.setTexture2D(t||r,i)}function ax(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zf,i)}function ox(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hf,i)}function lx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bf,i)}function cx(s){switch(s){case 5126:return Wv;case 35664:return Xv;case 35665:return Yv;case 35666:return qv;case 35674:return $v;case 35675:return Zv;case 35676:return jv;case 5124:case 35670:return Kv;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}function ux(s,t){s.uniform1fv(this.addr,t)}function hx(s,t){const e=na(t,this.size,2);s.uniform2fv(this.addr,e)}function dx(s,t){const e=na(t,this.size,3);s.uniform3fv(this.addr,e)}function fx(s,t){const e=na(t,this.size,4);s.uniform4fv(this.addr,e)}function px(s,t){const e=na(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mx(s,t){const e=na(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _x(s,t){const e=na(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function gx(s,t){s.uniform1iv(this.addr,t)}function vx(s,t){s.uniform2iv(this.addr,t)}function xx(s,t){s.uniform3iv(this.addr,t)}function yx(s,t){s.uniform4iv(this.addr,t)}function Sx(s,t){s.uniform1uiv(this.addr,t)}function bx(s,t){s.uniform2uiv(this.addr,t)}function Mx(s,t){s.uniform3uiv(this.addr,t)}function Ex(s,t){s.uniform4uiv(this.addr,t)}function wx(s,t,e){const n=this.cache,i=t.length,r=El(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||kf,r[a])}function Tx(s,t,e){const n=this.cache,i=t.length,r=El(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||zf,r[a])}function Ax(s,t,e){const n=this.cache,i=t.length,r=El(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Hf,r[a])}function Cx(s,t,e){const n=this.cache,i=t.length,r=El(e,i);qe(n,r)||(s.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function Rx(s){switch(s){case 5126:return ux;case 35664:return hx;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return _x;case 5124:case 35670:return gx;case 35667:case 35671:return vx;case 35668:case 35672:return xx;case 35669:case 35673:return yx;case 5125:return Sx;case 36294:return bx;case 36295:return Mx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Cx}}class Px{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cx(e.type)}}class Dx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rx(e.type)}}class Ix{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const lc=/(\w+)(\])?(\[|\.)?/g;function dd(s,t){s.seq.push(t),s.map[t.id]=t}function Lx(s,t,e){const n=s.name,i=n.length;for(lc.lastIndex=0;;){const r=lc.exec(n),a=lc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){dd(e,c===void 0?new Px(o,s,t):new Dx(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Ix(o),dd(e,f)),e=f}}}class $o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Lx(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function fd(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ux=37297;let Ox=0;function Nx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pd=new Jt;function Fx(s){ue._getMatrix(pd,ue.workingColorSpace,s);const t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(s)){case sl:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function md(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Nx(s.getShaderSource(t),a)}else return i}function kx(s,t){const e=Fx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bx(s,t){let e;switch(t){case Bm:e="Linear";break;case zm:e="Reinhard";break;case Hm:e="Cineon";break;case Gm:e="ACESFilmic";break;case Wm:e="AgX";break;case Xm:e="Neutral";break;case Vm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Eo=new it;function zx(){ue.getLuminanceCoefficients(Eo);const s=Eo.x.toFixed(4),t=Eo.y.toFixed(4),e=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Gx(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vx(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function fa(s){return s!==""}function _d(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(s){return s.replace(Wx,Yx)}const Xx=new Map;function Yx(s,t){let e=Qt[t];if(e===void 0){const n=Xx.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return fu(e)}const qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(s){return s.replace(qx,$x)}function $x(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function xd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vm?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ii&&(t="SHADOWMAP_TYPE_VSM"),t}function jx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gs:case Vs:t="ENVMAP_TYPE_CUBE";break;case Ml:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vs:t="ENVMAP_MODE_REFRACTION";break}return t}function Jx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case hf:t="ENVMAP_BLENDING_MULTIPLY";break;case Fm:t="ENVMAP_BLENDING_MIX";break;case km:t="ENVMAP_BLENDING_ADD";break}return t}function Qx(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ty(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Zx(e),c=jx(e),u=Kx(e),f=Jx(e),_=Qx(e),h=Hx(e),g=Gx(r),m=i.createProgram();let p,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),d.length>0&&(d+=`
`)):(p=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),d=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hr?"#define TONE_MAPPING":"",e.toneMapping!==hr?Qt.tonemapping_pars_fragment:"",e.toneMapping!==hr?Bx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,kx("linearToOutputTexel",e.outputColorSpace),zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=fu(a),a=_d(a,e),a=gd(a,e),o=fu(o),o=_d(o,e),o=gd(o,e),a=vd(a),o=vd(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=x+p+a,y=x+d+o,A=fd(i,i.VERTEX_SHADER,S),D=fd(i,i.FRAGMENT_SHADER,y);i.attachShader(m,A),i.attachShader(m,D),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(N){if(s.debug.checkShaderErrors){const R=i.getProgramInfoLog(m).trim(),O=i.getShaderInfoLog(A).trim(),b=i.getShaderInfoLog(D).trim();let k=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,A,D);else{const B=md(i,A,"vertex"),W=md(i,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+R+`
`+B+`
`+W)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(O===""||b==="")&&(Y=!1);Y&&(N.diagnostics={runnable:k,programLog:R,vertexShader:{log:O,prefix:p},fragmentShader:{log:b,prefix:d}})}i.deleteShader(A),i.deleteShader(D),L=new $o(i,m),E=Vx(i,m)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(m,Ux)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ox++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=D,this}let ey=0;class ny{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new iy(t),e.set(t,n)),n}}class iy{constructor(t){this.id=ey++,this.code=t,this.usedTimes=0}}function ry(s,t,e,n,i,r,a){const o=new Tf,l=new ny,c=new Set,u=[],f=i.logarithmicDepthBuffer,_=i.vertexTextures;let h=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,w,N,R,O){const b=R.fog,k=O.geometry,Y=E.isMeshStandardMaterial?R.environment:null,B=(E.isMeshStandardMaterial?e:t).get(E.envMap||Y),W=B&&B.mapping===Ml?B.image.height:null,H=g[E.type];E.precision!==null&&(h=i.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));const F=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,V=F!==void 0?F.length:0;let Z=0;k.morphAttributes.position!==void 0&&(Z=1),k.morphAttributes.normal!==void 0&&(Z=2),k.morphAttributes.color!==void 0&&(Z=3);let _t,q,tt,mt;if(H){const Pt=Si[H];_t=Pt.vertexShader,q=Pt.fragmentShader}else _t=E.vertexShader,q=E.fragmentShader,l.update(E),tt=l.getVertexShaderID(E),mt=l.getFragmentShaderID(E);const ut=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),St=O.isInstancedMesh===!0,Et=O.isBatchedMesh===!0,Ut=!!E.map,zt=!!E.matcap,bt=!!B,v=!!E.aoMap,at=!!E.lightMap,J=!!E.bumpMap,C=!!E.normalMap,U=!!E.displacementMap,X=!!E.emissiveMap,nt=!!E.metalnessMap,P=!!E.roughnessMap,M=E.anisotropy>0,z=E.clearcoat>0,Q=E.dispersion>0,$=E.iridescence>0,et=E.sheen>0,ht=E.transmission>0,ct=M&&!!E.anisotropyMap,gt=z&&!!E.clearcoatMap,Xt=z&&!!E.clearcoatNormalMap,ft=z&&!!E.clearcoatRoughnessMap,vt=$&&!!E.iridescenceMap,Ct=$&&!!E.iridescenceThicknessMap,Nt=et&&!!E.sheenColorMap,Rt=et&&!!E.sheenRoughnessMap,Gt=!!E.specularMap,Ht=!!E.specularColorMap,se=!!E.specularIntensityMap,G=ht&&!!E.transmissionMap,yt=ht&&!!E.thicknessMap,ot=!!E.gradientMap,lt=!!E.alphaMap,xt=E.alphaTest>0,Mt=!!E.alphaHash,Yt=!!E.extensions;let le=hr;E.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(le=s.toneMapping);const Pe={shaderID:H,shaderType:E.type,shaderName:E.name,vertexShader:_t,fragmentShader:q,defines:E.defines,customVertexShaderID:tt,customFragmentShaderID:mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:Et,batchingColor:Et&&O._colorsTexture!==null,instancing:St,instancingColor:St&&O.instanceColor!==null,instancingMorph:St&&O.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ys,alphaToCoverage:!!E.alphaToCoverage,map:Ut,matcap:zt,envMap:bt,envMapMode:bt&&B.mapping,envMapCubeUVHeight:W,aoMap:v,lightMap:at,bumpMap:J,normalMap:C,displacementMap:_&&U,emissiveMap:X,normalMapObjectSpace:C&&E.normalMapType===jm,normalMapTangentSpace:C&&E.normalMapType===Zm,metalnessMap:nt,roughnessMap:P,anisotropy:M,anisotropyMap:ct,clearcoat:z,clearcoatMap:gt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:ft,dispersion:Q,iridescence:$,iridescenceMap:vt,iridescenceThicknessMap:Ct,sheen:et,sheenColorMap:Nt,sheenRoughnessMap:Rt,specularMap:Gt,specularColorMap:Ht,specularIntensityMap:se,transmission:ht,transmissionMap:G,thicknessMap:yt,gradientMap:ot,opaque:E.transparent===!1&&E.blending===Ds&&E.alphaToCoverage===!1,alphaMap:lt,alphaTest:xt,alphaHash:Mt,combine:E.combine,mapUv:Ut&&m(E.map.channel),aoMapUv:v&&m(E.aoMap.channel),lightMapUv:at&&m(E.lightMap.channel),bumpMapUv:J&&m(E.bumpMap.channel),normalMapUv:C&&m(E.normalMap.channel),displacementMapUv:U&&m(E.displacementMap.channel),emissiveMapUv:X&&m(E.emissiveMap.channel),metalnessMapUv:nt&&m(E.metalnessMap.channel),roughnessMapUv:P&&m(E.roughnessMap.channel),anisotropyMapUv:ct&&m(E.anisotropyMap.channel),clearcoatMapUv:gt&&m(E.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&m(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&m(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&m(E.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&m(E.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&m(E.sheenRoughnessMap.channel),specularMapUv:Gt&&m(E.specularMap.channel),specularColorMapUv:Ht&&m(E.specularColorMap.channel),specularIntensityMapUv:se&&m(E.specularIntensityMap.channel),transmissionMapUv:G&&m(E.transmissionMap.channel),thicknessMapUv:yt&&m(E.thicknessMap.channel),alphaMapUv:lt&&m(E.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(C||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(Ut||lt),fog:!!b,useFog:E.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:dt,skinning:O.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Z,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ut&&E.map.isVideoTexture===!0&&ue.getTransfer(E.map.colorSpace)===_e,decodeVideoTextureEmissive:X&&E.emissiveMap.isVideoTexture===!0&&ue.getTransfer(E.emissiveMap.colorSpace)===_e,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ri,flipSided:E.side===Rn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Yt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&E.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function d(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const N in E.defines)w.push(N),w.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(x(w,E),S(w,E),w.push(s.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function x(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function S(E,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const w=g[E.type];let N;if(w){const R=Si[w];N=A_.clone(R.uniforms)}else N=E.uniforms;return N}function A(E,w){let N;for(let R=0,O=u.length;R<O;R++){const b=u[R];if(b.cacheKey===w){N=b,++N.usedTimes;break}}return N===void 0&&(N=new ty(s,w,E,r),u.push(N)),N}function D(E){if(--E.usedTimes===0){const w=u.indexOf(E);u[w]=u[u.length-1],u.pop(),E.destroy()}}function T(E){l.remove(E)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:A,releaseProgram:D,releaseShaderCache:T,programs:u,dispose:L}}function sy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ay(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function yd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Sd(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f,_,h,g,m,p){let d=s[t];return d===void 0?(d={id:f.id,object:f,geometry:_,material:h,groupOrder:g,renderOrder:f.renderOrder,z:m,group:p},s[t]=d):(d.id=f.id,d.object=f,d.geometry=_,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=m,d.group=p),t++,d}function o(f,_,h,g,m,p){const d=a(f,_,h,g,m,p);h.transmission>0?n.push(d):h.transparent===!0?i.push(d):e.push(d)}function l(f,_,h,g,m,p){const d=a(f,_,h,g,m,p);h.transmission>0?n.unshift(d):h.transparent===!0?i.unshift(d):e.unshift(d)}function c(f,_){e.length>1&&e.sort(f||ay),n.length>1&&n.sort(_||yd),i.length>1&&i.sort(_||yd)}function u(){for(let f=t,_=s.length;f<_;f++){const h=s[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:u,sort:c}}function oy(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Sd,s.set(n,[a])):i>=r.length?(a=new Sd,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ly(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new Zt};break;case"SpotLight":e={position:new it,direction:new it,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new it,halfWidth:new it,halfHeight:new it};break}return s[t.id]=e,e}}}function cy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let uy=0;function hy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function dy(s){const t=new ly,e=cy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new it);const i=new it,r=new Le,a=new Le;function o(c){let u=0,f=0,_=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let h=0,g=0,m=0,p=0,d=0,x=0,S=0,y=0,A=0,D=0,T=0;c.sort(hy);for(let E=0,w=c.length;E<w;E++){const N=c[E],R=N.color,O=N.intensity,b=N.distance,k=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=R.r*O,f+=R.g*O,_+=R.b*O;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(N.sh.coefficients[Y],O);T++}else if(N.isDirectionalLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const B=N.shadow,W=e.get(N);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=k,n.directionalShadowMatrix[h]=N.shadow.matrix,x++}n.directional[h]=Y,h++}else if(N.isSpotLight){const Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(R).multiplyScalar(O),Y.distance=b,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,n.spot[m]=Y;const B=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,B.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[m]=B.matrix,N.castShadow){const W=e.get(N);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,n.spotShadow[m]=W,n.spotShadowMap[m]=k,y++}m++}else if(N.isRectAreaLight){const Y=t.get(N);Y.color.copy(R).multiplyScalar(O),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),n.rectArea[p]=Y,p++}else if(N.isPointLight){const Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){const B=N.shadow,W=e.get(N);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=N.shadow.matrix,S++}n.point[g]=Y,g++}else if(N.isHemisphereLight){const Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(O),Y.groundColor.copy(N.groundColor).multiplyScalar(O),n.hemi[d]=Y,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=_;const L=n.hash;(L.directionalLength!==h||L.pointLength!==g||L.spotLength!==m||L.rectAreaLength!==p||L.hemiLength!==d||L.numDirectionalShadows!==x||L.numPointShadows!==S||L.numSpotShadows!==y||L.numSpotMaps!==A||L.numLightProbes!==T)&&(n.directional.length=h,n.spot.length=m,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+A-D,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=T,L.directionalLength=h,L.pointLength=g,L.spotLength=m,L.rectAreaLength=p,L.hemiLength=d,L.numDirectionalShadows=x,L.numPointShadows=S,L.numSpotShadows=y,L.numSpotMaps=A,L.numLightProbes=T,n.version=uy++)}function l(c,u){let f=0,_=0,h=0,g=0,m=0;const p=u.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){const S=c[d];if(S.isDirectionalLight){const y=n.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),f++}else if(S.isSpotLight){const y=n.spot[h];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),h++}else if(S.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const y=n.point[_];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),_++}else if(S.isHemisphereLight){const y=n.hemi[m];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function bd(s){const t=new dy(s),e=[],n=[];function i(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function fy(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new bd(s),t.set(i,[o])):r>=a.length?(o=new bd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _y(s,t,e){let n=new Uf;const i=new Se,r=new Se,a=new Ne,o=new H_({depthPacking:$m}),l=new G_,c={},u=e.maxTextureSize,f={[gr]:Rn,[Rn]:gr,[ri]:ri},_=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:py,fragmentShader:my}),h=_.clone();h.defines.HORIZONTAL_PASS=1;const g=new gi;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new vn(g,_),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let d=this.type;this.render=function(D,T,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const E=s.getRenderTarget(),w=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),R=s.state;R.setBlending(ur),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const O=d!==Ii&&this.type===Ii,b=d===Ii&&this.type!==Ii;for(let k=0,Y=D.length;k<Y;k++){const B=D[k],W=B.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const H=W.getFrameExtents();if(i.multiply(H),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/H.x),i.x=r.x*H.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/H.y),i.y=r.y*H.y,W.mapSize.y=r.y)),W.map===null||O===!0||b===!0){const V=this.type!==Ii?{minFilter:_i,magFilter:_i}:{};W.map!==null&&W.map.dispose(),W.map=new ts(i.x,i.y,V),W.map.texture.name=B.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const F=W.getViewportCount();for(let V=0;V<F;V++){const Z=W.getViewport(V);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),R.viewport(a),W.updateMatrices(B,V),n=W.getFrustum(),y(T,L,W.camera,B,this.type)}W.isPointLightShadow!==!0&&this.type===Ii&&x(W,L),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(E,w,N)};function x(D,T){const L=t.update(m);_.defines.VSM_SAMPLES!==D.blurSamples&&(_.defines.VSM_SAMPLES=D.blurSamples,h.defines.VSM_SAMPLES=D.blurSamples,_.needsUpdate=!0,h.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ts(i.x,i.y)),_.uniforms.shadow_pass.value=D.map.texture,_.uniforms.resolution.value=D.mapSize,_.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(T,null,L,_,m,null),h.uniforms.shadow_pass.value=D.mapPass.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(T,null,L,h,m,null)}function S(D,T,L,E){let w=null;const N=L.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(N!==void 0)w=N;else if(w=L.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const R=w.uuid,O=T.uuid;let b=c[R];b===void 0&&(b={},c[R]=b);let k=b[O];k===void 0&&(k=w.clone(),b[O]=k,T.addEventListener("dispose",A)),w=k}if(w.visible=T.visible,w.wireframe=T.wireframe,E===Ii?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const R=s.properties.get(w);R.light=L}return w}function y(D,T,L,E,w){if(D.visible===!1)return;if(D.layers.test(T.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&w===Ii)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,D.matrixWorld);const O=t.update(D),b=D.material;if(Array.isArray(b)){const k=O.groups;for(let Y=0,B=k.length;Y<B;Y++){const W=k[Y],H=b[W.materialIndex];if(H&&H.visible){const F=S(D,H,E,w);D.onBeforeShadow(s,D,T,L,O,F,W),s.renderBufferDirect(L,null,O,F,D,W),D.onAfterShadow(s,D,T,L,O,F,W)}}}else if(b.visible){const k=S(D,b,E,w);D.onBeforeShadow(s,D,T,L,O,k,null),s.renderBufferDirect(L,null,O,k,D,null),D.onAfterShadow(s,D,T,L,O,k,null)}}const R=D.children;for(let O=0,b=R.length;O<b;O++)y(R[O],T,L,E,w)}function A(D){D.target.removeEventListener("dispose",A);for(const L in c){const E=c[L],w=D.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const gy={[Cc]:Rc,[Pc]:Lc,[Dc]:Uc,[Hs]:Ic,[Rc]:Cc,[Lc]:Pc,[Uc]:Dc,[Ic]:Hs};function vy(s,t){function e(){let G=!1;const yt=new Ne;let ot=null;const lt=new Ne(0,0,0,0);return{setMask:function(xt){ot!==xt&&!G&&(s.colorMask(xt,xt,xt,xt),ot=xt)},setLocked:function(xt){G=xt},setClear:function(xt,Mt,Yt,le,Pe){Pe===!0&&(xt*=le,Mt*=le,Yt*=le),yt.set(xt,Mt,Yt,le),lt.equals(yt)===!1&&(s.clearColor(xt,Mt,Yt,le),lt.copy(yt))},reset:function(){G=!1,ot=null,lt.set(-1,0,0,0)}}}function n(){let G=!1,yt=!1,ot=null,lt=null,xt=null;return{setReversed:function(Mt){if(yt!==Mt){const Yt=t.get("EXT_clip_control");yt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const le=xt;xt=null,this.setClear(le)}yt=Mt},getReversed:function(){return yt},setTest:function(Mt){Mt?ut(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(Mt){ot!==Mt&&!G&&(s.depthMask(Mt),ot=Mt)},setFunc:function(Mt){if(yt&&(Mt=gy[Mt]),lt!==Mt){switch(Mt){case Cc:s.depthFunc(s.NEVER);break;case Rc:s.depthFunc(s.ALWAYS);break;case Pc:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case Dc:s.depthFunc(s.EQUAL);break;case Ic:s.depthFunc(s.GEQUAL);break;case Lc:s.depthFunc(s.GREATER);break;case Uc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=Mt}},setLocked:function(Mt){G=Mt},setClear:function(Mt){xt!==Mt&&(yt&&(Mt=1-Mt),s.clearDepth(Mt),xt=Mt)},reset:function(){G=!1,ot=null,lt=null,xt=null,yt=!1}}}function i(){let G=!1,yt=null,ot=null,lt=null,xt=null,Mt=null,Yt=null,le=null,Pe=null;return{setTest:function(Pt){G||(Pt?ut(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Pt){yt!==Pt&&!G&&(s.stencilMask(Pt),yt=Pt)},setFunc:function(Pt,Ot,Kt){(ot!==Pt||lt!==Ot||xt!==Kt)&&(s.stencilFunc(Pt,Ot,Kt),ot=Pt,lt=Ot,xt=Kt)},setOp:function(Pt,Ot,Kt){(Mt!==Pt||Yt!==Ot||le!==Kt)&&(s.stencilOp(Pt,Ot,Kt),Mt=Pt,Yt=Ot,le=Kt)},setLocked:function(Pt){G=Pt},setClear:function(Pt){Pe!==Pt&&(s.clearStencil(Pt),Pe=Pt)},reset:function(){G=!1,yt=null,ot=null,lt=null,xt=null,Mt=null,Yt=null,le=null,Pe=null}}}const r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let u={},f={},_=new WeakMap,h=[],g=null,m=!1,p=null,d=null,x=null,S=null,y=null,A=null,D=null,T=new Zt(0,0,0),L=0,E=!1,w=null,N=null,R=null,O=null,b=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,B=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=B>=1):W.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=B>=2);let H=null,F={};const V=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),_t=new Ne().fromArray(V),q=new Ne().fromArray(Z);function tt(G,yt,ot,lt){const xt=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(G,Mt),s.texParameteri(G,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(G,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Yt=0;Yt<ot;Yt++)G===s.TEXTURE_3D||G===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(yt+Yt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return Mt}const mt={};mt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Hs),J(!1),C(bh),ut(s.CULL_FACE),v(ur);function ut(G){u[G]!==!0&&(s.enable(G),u[G]=!0)}function dt(G){u[G]!==!1&&(s.disable(G),u[G]=!1)}function St(G,yt){return f[G]!==yt?(s.bindFramebuffer(G,yt),f[G]=yt,G===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=yt),G===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Et(G,yt){let ot=h,lt=!1;if(G){ot=_.get(yt),ot===void 0&&(ot=[],_.set(yt,ot));const xt=G.textures;if(ot.length!==xt.length||ot[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,Yt=xt.length;Mt<Yt;Mt++)ot[Mt]=s.COLOR_ATTACHMENT0+Mt;ot.length=xt.length,lt=!0}}else ot[0]!==s.BACK&&(ot[0]=s.BACK,lt=!0);lt&&s.drawBuffers(ot)}function Ut(G){return g!==G?(s.useProgram(G),g=G,!0):!1}const zt={[kr]:s.FUNC_ADD,[ym]:s.FUNC_SUBTRACT,[Sm]:s.FUNC_REVERSE_SUBTRACT};zt[bm]=s.MIN,zt[Mm]=s.MAX;const bt={[Em]:s.ZERO,[wm]:s.ONE,[Tm]:s.SRC_COLOR,[Tc]:s.SRC_ALPHA,[Im]:s.SRC_ALPHA_SATURATE,[Pm]:s.DST_COLOR,[Cm]:s.DST_ALPHA,[Am]:s.ONE_MINUS_SRC_COLOR,[Ac]:s.ONE_MINUS_SRC_ALPHA,[Dm]:s.ONE_MINUS_DST_COLOR,[Rm]:s.ONE_MINUS_DST_ALPHA,[Lm]:s.CONSTANT_COLOR,[Um]:s.ONE_MINUS_CONSTANT_COLOR,[Om]:s.CONSTANT_ALPHA,[Nm]:s.ONE_MINUS_CONSTANT_ALPHA};function v(G,yt,ot,lt,xt,Mt,Yt,le,Pe,Pt){if(G===ur){m===!0&&(dt(s.BLEND),m=!1);return}if(m===!1&&(ut(s.BLEND),m=!0),G!==xm){if(G!==p||Pt!==E){if((d!==kr||y!==kr)&&(s.blendEquation(s.FUNC_ADD),d=kr,y=kr),Pt)switch(G){case Ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jr:s.blendFunc(s.ONE,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Eh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Eh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}x=null,S=null,A=null,D=null,T.set(0,0,0),L=0,p=G,E=Pt}return}xt=xt||yt,Mt=Mt||ot,Yt=Yt||lt,(yt!==d||xt!==y)&&(s.blendEquationSeparate(zt[yt],zt[xt]),d=yt,y=xt),(ot!==x||lt!==S||Mt!==A||Yt!==D)&&(s.blendFuncSeparate(bt[ot],bt[lt],bt[Mt],bt[Yt]),x=ot,S=lt,A=Mt,D=Yt),(le.equals(T)===!1||Pe!==L)&&(s.blendColor(le.r,le.g,le.b,Pe),T.copy(le),L=Pe),p=G,E=!1}function at(G,yt){G.side===ri?dt(s.CULL_FACE):ut(s.CULL_FACE);let ot=G.side===Rn;yt&&(ot=!ot),J(ot),G.blending===Ds&&G.transparent===!1?v(ur):v(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const lt=G.stencilWrite;o.setTest(lt),lt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),X(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(G){w!==G&&(G?s.frontFace(s.CW):s.frontFace(s.CCW),w=G)}function C(G){G!==_m?(ut(s.CULL_FACE),G!==N&&(G===bh?s.cullFace(s.BACK):G===gm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),N=G}function U(G){G!==R&&(Y&&s.lineWidth(G),R=G)}function X(G,yt,ot){G?(ut(s.POLYGON_OFFSET_FILL),(O!==yt||b!==ot)&&(s.polygonOffset(yt,ot),O=yt,b=ot)):dt(s.POLYGON_OFFSET_FILL)}function nt(G){G?ut(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function P(G){G===void 0&&(G=s.TEXTURE0+k-1),H!==G&&(s.activeTexture(G),H=G)}function M(G,yt,ot){ot===void 0&&(H===null?ot=s.TEXTURE0+k-1:ot=H);let lt=F[ot];lt===void 0&&(lt={type:void 0,texture:void 0},F[ot]=lt),(lt.type!==G||lt.texture!==yt)&&(H!==ot&&(s.activeTexture(ot),H=ot),s.bindTexture(G,yt||mt[G]),lt.type=G,lt.texture=yt)}function z(){const G=F[H];G!==void 0&&G.type!==void 0&&(s.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Q(){try{s.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $(){try{s.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{s.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(){try{s.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{s.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gt(){try{s.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{s.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ft(){try{s.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{s.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ct(){try{s.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Nt(G){_t.equals(G)===!1&&(s.scissor(G.x,G.y,G.z,G.w),_t.copy(G))}function Rt(G){q.equals(G)===!1&&(s.viewport(G.x,G.y,G.z,G.w),q.copy(G))}function Gt(G,yt){let ot=c.get(yt);ot===void 0&&(ot=new WeakMap,c.set(yt,ot));let lt=ot.get(G);lt===void 0&&(lt=s.getUniformBlockIndex(yt,G.name),ot.set(G,lt))}function Ht(G,yt){const lt=c.get(yt).get(G);l.get(yt)!==lt&&(s.uniformBlockBinding(yt,lt,G.__bindingPointIndex),l.set(yt,lt))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},H=null,F={},f={},_=new WeakMap,h=[],g=null,m=!1,p=null,d=null,x=null,S=null,y=null,A=null,D=null,T=new Zt(0,0,0),L=0,E=!1,w=null,N=null,R=null,O=null,b=null,_t.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:dt,bindFramebuffer:St,drawBuffers:Et,useProgram:Ut,setBlending:v,setMaterial:at,setFlipSided:J,setCullFace:C,setLineWidth:U,setPolygonOffset:X,setScissorTest:nt,activeTexture:P,bindTexture:M,unbindTexture:z,compressedTexImage2D:Q,compressedTexImage3D:$,texImage2D:vt,texImage3D:Ct,updateUBOMapping:Gt,uniformBlockBinding:Ht,texStorage2D:Xt,texStorage3D:ft,texSubImage2D:et,texSubImage3D:ht,compressedTexSubImage2D:ct,compressedTexSubImage3D:gt,scissor:Nt,viewport:Rt,reset:se}}function xy(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap;let f;const _=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return h?new OffscreenCanvas(P,M):ol("canvas")}function m(P,M,z){let Q=1;const $=nt(P);if(($.width>z||$.height>z)&&(Q=z/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const et=Math.floor(Q*$.width),ht=Math.floor(Q*$.height);f===void 0&&(f=g(et,ht));const ct=M?g(et,ht):f;return ct.width=et,ct.height=ht,ct.getContext("2d").drawImage(P,0,0,et,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+et+"x"+ht+")."),ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,M,z,Q,$=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let et=M;if(M===s.RED&&(z===s.FLOAT&&(et=s.R32F),z===s.HALF_FLOAT&&(et=s.R16F),z===s.UNSIGNED_BYTE&&(et=s.R8)),M===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(et=s.R8UI),z===s.UNSIGNED_SHORT&&(et=s.R16UI),z===s.UNSIGNED_INT&&(et=s.R32UI),z===s.BYTE&&(et=s.R8I),z===s.SHORT&&(et=s.R16I),z===s.INT&&(et=s.R32I)),M===s.RG&&(z===s.FLOAT&&(et=s.RG32F),z===s.HALF_FLOAT&&(et=s.RG16F),z===s.UNSIGNED_BYTE&&(et=s.RG8)),M===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(et=s.RG8UI),z===s.UNSIGNED_SHORT&&(et=s.RG16UI),z===s.UNSIGNED_INT&&(et=s.RG32UI),z===s.BYTE&&(et=s.RG8I),z===s.SHORT&&(et=s.RG16I),z===s.INT&&(et=s.RG32I)),M===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(et=s.RGB8UI),z===s.UNSIGNED_SHORT&&(et=s.RGB16UI),z===s.UNSIGNED_INT&&(et=s.RGB32UI),z===s.BYTE&&(et=s.RGB8I),z===s.SHORT&&(et=s.RGB16I),z===s.INT&&(et=s.RGB32I)),M===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),z===s.UNSIGNED_INT&&(et=s.RGBA32UI),z===s.BYTE&&(et=s.RGBA8I),z===s.SHORT&&(et=s.RGBA16I),z===s.INT&&(et=s.RGBA32I)),M===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),M===s.RGBA){const ht=$?sl:ue.getTransfer(Q);z===s.FLOAT&&(et=s.RGBA32F),z===s.HALF_FLOAT&&(et=s.RGBA16F),z===s.UNSIGNED_BYTE&&(et=ht===_e?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(P,M){let z;return P?M===null||M===Qr||M===Ws?z=s.DEPTH24_STENCIL8:M===Fi?z=s.DEPTH32F_STENCIL8:M===La&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qr||M===Ws?z=s.DEPTH_COMPONENT24:M===Fi?z=s.DEPTH_COMPONENT32F:M===La&&(z=s.DEPTH_COMPONENT16),z}function A(P,M){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==_i&&P.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function D(P){const M=P.target;M.removeEventListener("dispose",D),L(M),M.isVideoTexture&&u.delete(M)}function T(P){const M=P.target;M.removeEventListener("dispose",T),w(M)}function L(P){const M=n.get(P);if(M.__webglInit===void 0)return;const z=P.source,Q=_.get(z);if(Q){const $=Q[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(P),Object.keys(Q).length===0&&_.delete(z)}n.remove(P)}function E(P){const M=n.get(P);s.deleteTexture(M.__webglTexture);const z=P.source,Q=_.get(z);delete Q[M.__cacheKey],a.memory.textures--}function w(P){const M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let $=0;$<M.__webglFramebuffer[Q].length;$++)s.deleteFramebuffer(M.__webglFramebuffer[Q][$]);else s.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=P.textures;for(let Q=0,$=z.length;Q<$;Q++){const et=n.get(z[Q]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(z[Q])}n.remove(P)}let N=0;function R(){N=0}function O(){const P=N;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),N+=1,P}function b(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function k(P,M){const z=n.get(P);if(P.isVideoTexture&&U(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,P,M);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+M)}function Y(P,M){const z=n.get(P);if(P.version>0&&z.__version!==P.version){q(z,P,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+M)}function B(P,M){const z=n.get(P);if(P.version>0&&z.__version!==P.version){q(z,P,M);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+M)}function W(P,M){const z=n.get(P);if(P.version>0&&z.__version!==P.version){tt(z,P,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+M)}const H={[Fc]:s.REPEAT,[zr]:s.CLAMP_TO_EDGE,[kc]:s.MIRRORED_REPEAT},F={[_i]:s.NEAREST,[Ym]:s.NEAREST_MIPMAP_NEAREST,[Qa]:s.NEAREST_MIPMAP_LINEAR,[si]:s.LINEAR,[Il]:s.LINEAR_MIPMAP_NEAREST,[Hr]:s.LINEAR_MIPMAP_LINEAR},V={[Km]:s.NEVER,[i_]:s.ALWAYS,[Jm]:s.LESS,[Mf]:s.LEQUAL,[Qm]:s.EQUAL,[n_]:s.GEQUAL,[t_]:s.GREATER,[e_]:s.NOTEQUAL};function Z(P,M){if(M.type===Fi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===si||M.magFilter===Il||M.magFilter===Qa||M.magFilter===Hr||M.minFilter===si||M.minFilter===Il||M.minFilter===Qa||M.minFilter===Hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,H[M.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,H[M.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,H[M.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,F[M.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,F[M.minFilter]),M.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,V[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_i||M.minFilter!==Qa&&M.minFilter!==Hr||M.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _t(P,M){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",D));const Q=M.source;let $=_.get(Q);$===void 0&&($={},_.set(Q,$));const et=b(M);if(et!==P.__cacheKey){$[et]===void 0&&($[et]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),$[et].usedTimes++;const ht=$[P.__cacheKey];ht!==void 0&&($[P.__cacheKey].usedTimes--,ht.usedTimes===0&&E(M)),P.__cacheKey=et,P.__webglTexture=$[et].texture}return z}function q(P,M,z){let Q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=s.TEXTURE_3D);const $=_t(P,M),et=M.source;e.bindTexture(Q,P.__webglTexture,s.TEXTURE0+z);const ht=n.get(et);if(et.version!==ht.__version||$===!0){e.activeTexture(s.TEXTURE0+z);const ct=ue.getPrimaries(ue.workingColorSpace),gt=M.colorSpace===Oi?null:ue.getPrimaries(M.colorSpace),Xt=M.colorSpace===Oi||ct===gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ft=m(M.image,!1,i.maxTextureSize);ft=X(M,ft);const vt=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type);let Nt=S(M.internalFormat,vt,Ct,M.colorSpace,M.isVideoTexture);Z(Q,M);let Rt;const Gt=M.mipmaps,Ht=M.isVideoTexture!==!0,se=ht.__version===void 0||$===!0,G=et.dataReady,yt=A(M,ft);if(M.isDepthTexture)Nt=y(M.format===Xs,M.type),se&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,Nt,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Nt,ft.width,ft.height,0,vt,Ct,null));else if(M.isDataTexture)if(Gt.length>0){Ht&&se&&e.texStorage2D(s.TEXTURE_2D,yt,Nt,Gt[0].width,Gt[0].height);for(let ot=0,lt=Gt.length;ot<lt;ot++)Rt=Gt[ot],Ht?G&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Rt.width,Rt.height,vt,Ct,Rt.data):e.texImage2D(s.TEXTURE_2D,ot,Nt,Rt.width,Rt.height,0,vt,Ct,Rt.data);M.generateMipmaps=!1}else Ht?(se&&e.texStorage2D(s.TEXTURE_2D,yt,Nt,ft.width,ft.height),G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,vt,Ct,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,ft.width,ft.height,0,vt,Ct,ft.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ht&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Nt,Gt[0].width,Gt[0].height,ft.depth);for(let ot=0,lt=Gt.length;ot<lt;ot++)if(Rt=Gt[ot],M.format!==mi)if(vt!==null)if(Ht){if(G)if(M.layerUpdates.size>0){const xt=Jh(Rt.width,Rt.height,M.format,M.type);for(const Mt of M.layerUpdates){const Yt=Rt.data.subarray(Mt*xt/Rt.data.BYTES_PER_ELEMENT,(Mt+1)*xt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,Mt,Rt.width,Rt.height,1,vt,Yt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,Rt.width,Rt.height,ft.depth,vt,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,Nt,Rt.width,Rt.height,ft.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?G&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,Rt.width,Rt.height,ft.depth,vt,Ct,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,Nt,Rt.width,Rt.height,ft.depth,0,vt,Ct,Rt.data)}else{Ht&&se&&e.texStorage2D(s.TEXTURE_2D,yt,Nt,Gt[0].width,Gt[0].height);for(let ot=0,lt=Gt.length;ot<lt;ot++)Rt=Gt[ot],M.format!==mi?vt!==null?Ht?G&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,Rt.width,Rt.height,vt,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,Nt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?G&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Rt.width,Rt.height,vt,Ct,Rt.data):e.texImage2D(s.TEXTURE_2D,ot,Nt,Rt.width,Rt.height,0,vt,Ct,Rt.data)}else if(M.isDataArrayTexture)if(Ht){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Nt,ft.width,ft.height,ft.depth),G)if(M.layerUpdates.size>0){const ot=Jh(ft.width,ft.height,M.format,M.type);for(const lt of M.layerUpdates){const xt=ft.data.subarray(lt*ot/ft.data.BYTES_PER_ELEMENT,(lt+1)*ot/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,ft.width,ft.height,1,vt,Ct,xt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,vt,Ct,ft.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,ft.width,ft.height,ft.depth,0,vt,Ct,ft.data);else if(M.isData3DTexture)Ht?(se&&e.texStorage3D(s.TEXTURE_3D,yt,Nt,ft.width,ft.height,ft.depth),G&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,vt,Ct,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,ft.width,ft.height,ft.depth,0,vt,Ct,ft.data);else if(M.isFramebufferTexture){if(se)if(Ht)e.texStorage2D(s.TEXTURE_2D,yt,Nt,ft.width,ft.height);else{let ot=ft.width,lt=ft.height;for(let xt=0;xt<yt;xt++)e.texImage2D(s.TEXTURE_2D,xt,Nt,ot,lt,0,vt,Ct,null),ot>>=1,lt>>=1}}else if(Gt.length>0){if(Ht&&se){const ot=nt(Gt[0]);e.texStorage2D(s.TEXTURE_2D,yt,Nt,ot.width,ot.height)}for(let ot=0,lt=Gt.length;ot<lt;ot++)Rt=Gt[ot],Ht?G&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,vt,Ct,Rt):e.texImage2D(s.TEXTURE_2D,ot,Nt,vt,Ct,Rt);M.generateMipmaps=!1}else if(Ht){if(se){const ot=nt(ft);e.texStorage2D(s.TEXTURE_2D,yt,Nt,ot.width,ot.height)}G&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Ct,ft)}else e.texImage2D(s.TEXTURE_2D,0,Nt,vt,Ct,ft);p(M)&&d(Q),ht.__version=et.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function tt(P,M,z){if(M.image.length!==6)return;const Q=_t(P,M),$=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+z);const et=n.get($);if($.version!==et.__version||Q===!0){e.activeTexture(s.TEXTURE0+z);const ht=ue.getPrimaries(ue.workingColorSpace),ct=M.colorSpace===Oi?null:ue.getPrimaries(M.colorSpace),gt=M.colorSpace===Oi||ht===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Xt=M.isCompressedTexture||M.image[0].isCompressedTexture,ft=M.image[0]&&M.image[0].isDataTexture,vt=[];for(let lt=0;lt<6;lt++)!Xt&&!ft?vt[lt]=m(M.image[lt],!0,i.maxCubemapSize):vt[lt]=ft?M.image[lt].image:M.image[lt],vt[lt]=X(M,vt[lt]);const Ct=vt[0],Nt=r.convert(M.format,M.colorSpace),Rt=r.convert(M.type),Gt=S(M.internalFormat,Nt,Rt,M.colorSpace),Ht=M.isVideoTexture!==!0,se=et.__version===void 0||Q===!0,G=$.dataReady;let yt=A(M,Ct);Z(s.TEXTURE_CUBE_MAP,M);let ot;if(Xt){Ht&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Gt,Ct.width,Ct.height);for(let lt=0;lt<6;lt++){ot=vt[lt].mipmaps;for(let xt=0;xt<ot.length;xt++){const Mt=ot[xt];M.format!==mi?Nt!==null?Ht?G&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,0,0,Mt.width,Mt.height,Nt,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,Gt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,0,0,Mt.width,Mt.height,Nt,Rt,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt,Gt,Mt.width,Mt.height,0,Nt,Rt,Mt.data)}}}else{if(ot=M.mipmaps,Ht&&se){ot.length>0&&yt++;const lt=nt(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Gt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ft){Ht?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,vt[lt].width,vt[lt].height,Nt,Rt,vt[lt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Gt,vt[lt].width,vt[lt].height,0,Nt,Rt,vt[lt].data);for(let xt=0;xt<ot.length;xt++){const Yt=ot[xt].image[lt].image;Ht?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,0,0,Yt.width,Yt.height,Nt,Rt,Yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,Gt,Yt.width,Yt.height,0,Nt,Rt,Yt.data)}}else{Ht?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Nt,Rt,vt[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Gt,Nt,Rt,vt[lt]);for(let xt=0;xt<ot.length;xt++){const Mt=ot[xt];Ht?G&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,0,0,Nt,Rt,Mt.image[lt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt+1,Gt,Nt,Rt,Mt.image[lt])}}}p(M)&&d(s.TEXTURE_CUBE_MAP),et.__version=$.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function mt(P,M,z,Q,$,et){const ht=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),gt=S(z.internalFormat,ht,ct,z.colorSpace),Xt=n.get(M),ft=n.get(z);if(ft.__renderTarget=M,!Xt.__hasExternalTextures){const vt=Math.max(1,M.width>>et),Ct=Math.max(1,M.height>>et);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,et,gt,vt,Ct,M.depth,0,ht,ct,null):e.texImage2D($,et,gt,vt,Ct,0,ht,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),C(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,$,ft.__webglTexture,0,J(M)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,$,ft.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(P,M,z){if(s.bindRenderbuffer(s.RENDERBUFFER,P),M.depthBuffer){const Q=M.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,et=y(M.stencilBuffer,$),ht=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=J(M);C(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,et,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,et,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,et,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,P)}else{const Q=M.textures;for(let $=0;$<Q.length;$++){const et=Q[$],ht=r.convert(et.format,et.colorSpace),ct=r.convert(et.type),gt=S(et.internalFormat,ht,ct,et.colorSpace),Xt=J(M);z&&C(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,gt,M.width,M.height):C(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,gt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,gt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function dt(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);const $=Q.__webglTexture,et=J(M);if(M.depthTexture.format===Is)C(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(M.depthTexture.format===Xs)C(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function St(P){const M=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=Q}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");dt(M.__webglFramebuffer,P)}else if(z){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=s.createRenderbuffer(),ut(M.__webglDepthbuffer[Q],P,!1);else{const $=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ut(M.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,$)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(P,M,z){const Q=n.get(P);M!==void 0&&mt(Q.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&St(P)}function Ut(P){const M=P.texture,z=n.get(P),Q=n.get(M);P.addEventListener("dispose",T);const $=P.textures,et=P.isWebGLCubeRenderTarget===!0,ht=$.length>1;if(ht||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=M.version,a.memory.textures++),et){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let gt=0;gt<M.mipmaps.length;gt++)z.__webglFramebuffer[ct][gt]=s.createFramebuffer()}else z.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)z.__webglFramebuffer[ct]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(ht)for(let ct=0,gt=$.length;ct<gt;ct++){const Xt=n.get($[ct]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&C(P)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<$.length;ct++){const gt=$[ct];z.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);const Xt=r.convert(gt.format,gt.colorSpace),ft=r.convert(gt.type),vt=S(gt.internalFormat,Xt,ft,gt.colorSpace,P.isXRRenderTarget===!0),Ct=J(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,vt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),Z(s.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)mt(z.__webglFramebuffer[ct][gt],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,gt);else mt(z.__webglFramebuffer[ct],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(M)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ht){for(let ct=0,gt=$.length;ct<gt;ct++){const Xt=$[ct],ft=n.get(Xt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),Z(s.TEXTURE_2D,Xt),mt(z.__webglFramebuffer,P,Xt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),p(Xt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,Q.__webglTexture),Z(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let gt=0;gt<M.mipmaps.length;gt++)mt(z.__webglFramebuffer[gt],P,M,s.COLOR_ATTACHMENT0,ct,gt);else mt(z.__webglFramebuffer,P,M,s.COLOR_ATTACHMENT0,ct,0);p(M)&&d(ct),e.unbindTexture()}P.depthBuffer&&St(P)}function zt(P){const M=P.textures;for(let z=0,Q=M.length;z<Q;z++){const $=M[z];if(p($)){const et=x(P),ht=n.get($).__webglTexture;e.bindTexture(et,ht),d(et),e.unbindTexture()}}}const bt=[],v=[];function at(P){if(P.samples>0){if(C(P)===!1){const M=P.textures,z=P.width,Q=P.height;let $=s.COLOR_BUFFER_BIT;const et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=n.get(P),ct=M.length>1;if(ct)for(let gt=0;gt<M.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let gt=0;gt<M.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[gt]);const Xt=n.get(M[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,z,Q,0,0,z,Q,$,s.NEAREST),l===!0&&(bt.length=0,v.length=0,bt.push(s.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(bt.push(et),v.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,v)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let gt=0;gt<M.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,ht.__webglColorRenderbuffer[gt]);const Xt=n.get(M[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const M=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function J(P){return Math.min(i.maxSamples,P.samples)}function C(P){const M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(P){const M=a.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function X(P,M){const z=P.colorSpace,Q=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Ys&&z!==Oi&&(ue.getTransfer(z)===_e?(Q!==mi||$!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=R,this.setTexture2D=k,this.setTexture2DArray=Y,this.setTexture3D=B,this.setTextureCube=W,this.rebindTextures=Et,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=C}function yy(s,t){function e(n,i=Oi){let r;const a=ue.getTransfer(i);if(n===Vi)return s.UNSIGNED_BYTE;if(n===zu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ff)return s.BYTE;if(n===pf)return s.SHORT;if(n===La)return s.UNSIGNED_SHORT;if(n===Bu)return s.INT;if(n===Qr)return s.UNSIGNED_INT;if(n===Fi)return s.FLOAT;if(n===Ya)return s.HALF_FLOAT;if(n===_f)return s.ALPHA;if(n===gf)return s.RGB;if(n===mi)return s.RGBA;if(n===vf)return s.LUMINANCE;if(n===xf)return s.LUMINANCE_ALPHA;if(n===Is)return s.DEPTH_COMPONENT;if(n===Xs)return s.DEPTH_STENCIL;if(n===yf)return s.RED;if(n===Gu)return s.RED_INTEGER;if(n===Sf)return s.RG;if(n===Vu)return s.RG_INTEGER;if(n===Wu)return s.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===Yo)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===zc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Wc)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===qc||n===$c||n===Zc||n===jc||n===Kc||n===Jc||n===Qc||n===tu||n===eu||n===nu||n===iu||n===ru||n===su)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tu)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eu)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nu)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===iu)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ru)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===au||n===ou)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===au)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bf||n===lu||n===cu||n===uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class My{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Sn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:Sy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vn(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ey extends ta{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,_=null,h=null,g=null;const m=new My,p=e.getContextAttributes();let d=null,x=null;const S=[],y=[],A=new Se;let D=null;const T=new ei;T.viewport=new Ne;const L=new ei;L.viewport=new Ne;const E=[T,L],w=new W_;let N=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=S[q];return tt===void 0&&(tt=new tc,S[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=S[q];return tt===void 0&&(tt=new tc,S[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=S[q];return tt===void 0&&(tt=new tc,S[q]=tt),tt.getHandSpace()};function O(q){const tt=y.indexOf(q.inputSource);if(tt===-1)return;const mt=S[tt];mt!==void 0&&(mt.update(q.inputSource,q.frame,c||a),mt.dispatchEvent({type:q.type,data:q.inputSource}))}function b(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",b),i.removeEventListener("inputsourceschange",k);for(let q=0;q<S.length;q++){const tt=y[q];tt!==null&&(y[q]=null,S[q].disconnect(tt))}N=null,R=null,m.reset(),t.setRenderTarget(d),h=null,_=null,f=null,i=null,x=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return _!==null?_:h},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",b),i.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(A),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ut=null,dt=null;p.depth&&(dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=p.stencil?Xs:Is,ut=p.stencil?Ws:Qr);const St={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=new XRWebGLBinding(i,e),_=f.createProjectionLayer(St),i.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),x=new ts(_.textureWidth,_.textureHeight,{format:mi,type:Vi,depthTexture:new Nf(_.textureWidth,_.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const mt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,e,mt),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new ts(h.framebufferWidth,h.framebufferHeight,{format:mi,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),_t.setContext(i),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(q){for(let tt=0;tt<q.removed.length;tt++){const mt=q.removed[tt],ut=y.indexOf(mt);ut>=0&&(y[ut]=null,S[ut].disconnect(mt))}for(let tt=0;tt<q.added.length;tt++){const mt=q.added[tt];let ut=y.indexOf(mt);if(ut===-1){for(let St=0;St<S.length;St++)if(St>=y.length){y.push(mt),ut=St;break}else if(y[St]===null){y[St]=mt,ut=St;break}if(ut===-1)break}const dt=S[ut];dt&&dt.connect(mt)}}const Y=new it,B=new it;function W(q,tt,mt){Y.setFromMatrixPosition(tt.matrixWorld),B.setFromMatrixPosition(mt.matrixWorld);const ut=Y.distanceTo(B),dt=tt.projectionMatrix.elements,St=mt.projectionMatrix.elements,Et=dt[14]/(dt[10]-1),Ut=dt[14]/(dt[10]+1),zt=(dt[9]+1)/dt[5],bt=(dt[9]-1)/dt[5],v=(dt[8]-1)/dt[0],at=(St[8]+1)/St[0],J=Et*v,C=Et*at,U=ut/(-v+at),X=U*-v;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(X),q.translateZ(U),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),dt[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const nt=Et+U,P=Ut+U,M=J-X,z=C+(ut-X),Q=zt*Ut/P*nt,$=bt*Ut/P*nt;q.projectionMatrix.makePerspective(M,z,Q,$,nt,P),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function H(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,mt=q.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),w.near=L.near=T.near=tt,w.far=L.far=T.far=mt,(N!==w.near||R!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,R=w.far),T.layers.mask=q.layers.mask|2,L.layers.mask=q.layers.mask|4,w.layers.mask=T.layers.mask|L.layers.mask;const ut=q.parent,dt=w.cameras;H(w,ut);for(let St=0;St<dt.length;St++)H(dt[St],ut);dt.length===2?W(w,T,L):w.projectionMatrix.copy(T.projectionMatrix),F(q,w,ut)};function F(q,tt,mt){mt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=hu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(_===null&&h===null))return l},this.setFoveation=function(q){l=q,_!==null&&(_.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)};let V=null;function Z(q,tt){if(u=tt.getViewerPose(c||a),g=tt,u!==null){const mt=u.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let ut=!1;mt.length!==w.cameras.length&&(w.cameras.length=0,ut=!0);for(let Et=0;Et<mt.length;Et++){const Ut=mt[Et];let zt=null;if(h!==null)zt=h.getViewport(Ut);else{const v=f.getViewSubImage(_,Ut);zt=v.viewport,Et===0&&(t.setRenderTargetTextures(x,v.colorTexture,_.ignoreDepthValues?void 0:v.depthStencilTexture),t.setRenderTarget(x))}let bt=E[Et];bt===void 0&&(bt=new ei,bt.layers.enable(Et),bt.viewport=new Ne,E[Et]=bt),bt.matrix.fromArray(Ut.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Ut.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(zt.x,zt.y,zt.width,zt.height),Et===0&&(w.matrix.copy(bt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),ut===!0&&w.cameras.push(bt)}const dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){const Et=f.getDepthInformation(mt[0]);Et&&Et.isValid&&Et.texture&&m.init(t,Et,i.renderState)}}for(let mt=0;mt<S.length;mt++){const ut=y[mt],dt=S[mt];ut!==null&&dt!==void 0&&dt.update(ut,tt,c||a)}V&&V(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const _t=new Ff;_t.setAnimationLoop(Z),this.setAnimationLoop=function(q){V=q},this.dispose=function(){}}}const Rr=new Wi,wy=new Le;function Ty(s,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Df(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,x,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),_(p,d),d.isMeshPhysicalMaterial&&h(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),m(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,x,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Rn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Rn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=t.get(d),S=x.envMap,y=x.envMapRotation;S&&(p.envMap.value=S,Rr.copy(y),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),p.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(Rr)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,x,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function _(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function h(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function m(p,d){const x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ay(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const y=S.program;n.uniformBlockBinding(x,y)}function c(x,S){let y=i[x.id];y===void 0&&(g(x),y=u(x),i[x.id]=y,x.addEventListener("dispose",p));const A=S.program;n.updateUBOMapping(x,A);const D=t.render.frame;r[x.id]!==D&&(_(x),r[x.id]=D)}function u(x){const S=f();x.__bindingPointIndex=S;const y=s.createBuffer(),A=x.__size,D=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,D),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(x){const S=i[x.id],y=x.uniforms,A=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let D=0,T=y.length;D<T;D++){const L=Array.isArray(y[D])?y[D]:[y[D]];for(let E=0,w=L.length;E<w;E++){const N=L[E];if(h(N,D,E,A)===!0){const R=N.__offset,O=Array.isArray(N.value)?N.value:[N.value];let b=0;for(let k=0;k<O.length;k++){const Y=O[k],B=m(Y);typeof Y=="number"||typeof Y=="boolean"?(N.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,R+b,N.__data)):Y.isMatrix3?(N.__data[0]=Y.elements[0],N.__data[1]=Y.elements[1],N.__data[2]=Y.elements[2],N.__data[3]=0,N.__data[4]=Y.elements[3],N.__data[5]=Y.elements[4],N.__data[6]=Y.elements[5],N.__data[7]=0,N.__data[8]=Y.elements[6],N.__data[9]=Y.elements[7],N.__data[10]=Y.elements[8],N.__data[11]=0):(Y.toArray(N.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,R,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,S,y,A){const D=x.value,T=S+"_"+y;if(A[T]===void 0)return typeof D=="number"||typeof D=="boolean"?A[T]=D:A[T]=D.clone(),!0;{const L=A[T];if(typeof D=="number"||typeof D=="boolean"){if(L!==D)return A[T]=D,!0}else if(L.equals(D)===!1)return L.copy(D),!0}return!1}function g(x){const S=x.uniforms;let y=0;const A=16;for(let T=0,L=S.length;T<L;T++){const E=Array.isArray(S[T])?S[T]:[S[T]];for(let w=0,N=E.length;w<N;w++){const R=E[w],O=Array.isArray(R.value)?R.value:[R.value];for(let b=0,k=O.length;b<k;b++){const Y=O[b],B=m(Y),W=y%A,H=W%B.boundary,F=W+H;y+=H,F!==0&&A-F<B.storage&&(y+=A-F),R.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=B.storage}}}const D=y%A;return D>0&&(y+=A-D),x.__size=y,x.__cache={},this}function m(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function d(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:c,dispose:d}}class Cy{constructor(t={}){const{canvas:e=s_(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;const g=new Uint32Array(4),m=new Int32Array(4);let p=null,d=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=hr,this.toneMappingExposure=1;const y=this;let A=!1,D=0,T=0,L=null,E=-1,w=null;const N=new Ne,R=new Ne;let O=null;const b=new Zt(0);let k=0,Y=e.width,B=e.height,W=1,H=null,F=null;const V=new Ne(0,0,Y,B),Z=new Ne(0,0,Y,B);let _t=!1;const q=new Uf;let tt=!1,mt=!1;this.transmissionResolutionScale=1;const ut=new Le,dt=new Le,St=new it,Et=new Ne,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function bt(){return L===null?W:1}let v=n;function at(I,K){return e.getContext(I,K)}try{const I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ku}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),v===null){const K="webgl2";if(v=at(K,I),v===null)throw at(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let J,C,U,X,nt,P,M,z,Q,$,et,ht,ct,gt,Xt,ft,vt,Ct,Nt,Rt,Gt,Ht,se,G;function yt(){J=new kv(v),J.init(),Ht=new yy(v,J),C=new Dv(v,J,t,Ht),U=new vy(v,J),C.reverseDepthBuffer&&_&&U.buffers.depth.setReversed(!0),X=new Hv(v),nt=new sy,P=new xy(v,J,U,nt,C,Ht,X),M=new Lv(y),z=new Fv(y),Q=new q_(v),se=new Rv(v,Q),$=new Bv(v,Q,X,se),et=new Vv(v,$,Q,X),Nt=new Gv(v,C,P),ft=new Iv(nt),ht=new ry(y,M,z,J,C,se,ft),ct=new Ty(y,nt),gt=new oy,Xt=new fy(J),Ct=new Cv(y,M,z,U,et,h,l),vt=new _y(y,et,C),G=new Ay(v,X,C,U),Rt=new Pv(v,J,X),Gt=new zv(v,J,X),X.programs=ht.programs,y.capabilities=C,y.extensions=J,y.properties=nt,y.renderLists=gt,y.shadowMap=vt,y.state=U,y.info=X}yt();const ot=new Ey(y,v);this.xr=ot,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const I=J.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=J.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(I){I!==void 0&&(W=I,this.setSize(Y,B,!1))},this.getSize=function(I){return I.set(Y,B)},this.setSize=function(I,K,st=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=I,B=K,e.width=Math.floor(I*W),e.height=Math.floor(K*W),st===!0&&(e.style.width=I+"px",e.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(Y*W,B*W).floor()},this.setDrawingBufferSize=function(I,K,st){Y=I,B=K,W=st,e.width=Math.floor(I*st),e.height=Math.floor(K*st),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(N)},this.getViewport=function(I){return I.copy(V)},this.setViewport=function(I,K,st,rt){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,K,st,rt),U.viewport(N.copy(V).multiplyScalar(W).round())},this.getScissor=function(I){return I.copy(Z)},this.setScissor=function(I,K,st,rt){I.isVector4?Z.set(I.x,I.y,I.z,I.w):Z.set(I,K,st,rt),U.scissor(R.copy(Z).multiplyScalar(W).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(I){U.setScissorTest(_t=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){F=I},this.getClearColor=function(I){return I.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,st=!0){let rt=0;if(I){let j=!1;if(L!==null){const pt=L.texture.format;j=pt===Wu||pt===Vu||pt===Gu}if(j){const pt=L.texture.type,Tt=pt===Vi||pt===Qr||pt===La||pt===Ws||pt===zu||pt===Hu,It=Ct.getClearColor(),Dt=Ct.getClearAlpha(),Bt=It.r,Wt=It.g,kt=It.b;Tt?(g[0]=Bt,g[1]=Wt,g[2]=kt,g[3]=Dt,v.clearBufferuiv(v.COLOR,0,g)):(m[0]=Bt,m[1]=Wt,m[2]=kt,m[3]=Dt,v.clearBufferiv(v.COLOR,0,m))}else rt|=v.COLOR_BUFFER_BIT}K&&(rt|=v.DEPTH_BUFFER_BIT),st&&(rt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ct.dispose(),gt.dispose(),Xt.dispose(),nt.dispose(),M.dispose(),z.dispose(),et.dispose(),se.dispose(),G.dispose(),ht.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",wt),ot.removeEventListener("sessionend",$t),Ft.stop()};function lt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const I=X.autoReset,K=vt.enabled,st=vt.autoUpdate,rt=vt.needsUpdate,j=vt.type;yt(),X.autoReset=I,vt.enabled=K,vt.autoUpdate=st,vt.needsUpdate=rt,vt.type=j}function Mt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Yt(I){const K=I.target;K.removeEventListener("dispose",Yt),le(K)}function le(I){Pe(I),nt.remove(I)}function Pe(I){const K=nt.get(I).programs;K!==void 0&&(K.forEach(function(st){ht.releaseProgram(st)}),I.isShaderMaterial&&ht.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,st,rt,j,pt){K===null&&(K=Ut);const Tt=j.isMesh&&j.matrixWorld.determinant()<0,It=Nn(I,K,st,rt,j);U.setMaterial(rt,Tt);let Dt=st.index,Bt=1;if(rt.wireframe===!0){if(Dt=$.getWireframeAttribute(st),Dt===void 0)return;Bt=2}const Wt=st.drawRange,kt=st.attributes.position;let jt=Wt.start*Bt,de=(Wt.start+Wt.count)*Bt;pt!==null&&(jt=Math.max(jt,pt.start*Bt),de=Math.min(de,(pt.start+pt.count)*Bt)),Dt!==null?(jt=Math.max(jt,0),de=Math.min(de,Dt.count)):kt!=null&&(jt=Math.max(jt,0),de=Math.min(de,kt.count));const ke=de-jt;if(ke<0||ke===1/0)return;se.setup(j,rt,It,st,Dt);let De,ce=Rt;if(Dt!==null&&(De=Q.get(Dt),ce=Gt,ce.setIndex(De)),j.isMesh)rt.wireframe===!0?(U.setLineWidth(rt.wireframeLinewidth*bt()),ce.setMode(v.LINES)):ce.setMode(v.TRIANGLES);else if(j.isLine){let Vt=rt.linewidth;Vt===void 0&&(Vt=1),U.setLineWidth(Vt*bt()),j.isLineSegments?ce.setMode(v.LINES):j.isLineLoop?ce.setMode(v.LINE_LOOP):ce.setMode(v.LINE_STRIP)}else j.isPoints?ce.setMode(v.POINTS):j.isSprite&&ce.setMode(v.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ce.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ce.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Vt=j._multiDrawStarts,Qe=j._multiDrawCounts,fe=j._multiDrawCount,ci=Dt?Q.get(Dt).bytesPerElement:1,ss=nt.get(rt).currentProgram.getUniforms();for(let Fn=0;Fn<fe;Fn++)ss.setValue(v,"_gl_DrawID",Fn),ce.render(Vt[Fn]/ci,Qe[Fn])}else if(j.isInstancedMesh)ce.renderInstances(jt,ke,j.count);else if(st.isInstancedBufferGeometry){const Vt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Qe=Math.min(st.instanceCount,Vt);ce.renderInstances(jt,ke,Qe)}else ce.render(jt,ke)};function Pt(I,K,st){I.transparent===!0&&I.side===ri&&I.forceSinglePass===!1?(I.side=Rn,I.needsUpdate=!0,ve(I,K,st),I.side=gr,I.needsUpdate=!0,ve(I,K,st),I.side=ri):ve(I,K,st)}this.compile=function(I,K,st=null){st===null&&(st=I),d=Xt.get(st),d.init(K),S.push(d),st.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),I!==st&&I.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();const rt=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const pt=j.material;if(pt)if(Array.isArray(pt))for(let Tt=0;Tt<pt.length;Tt++){const It=pt[Tt];Pt(It,st,j),rt.add(It)}else Pt(pt,st,j),rt.add(pt)}),d=S.pop(),rt},this.compileAsync=function(I,K,st=null){const rt=this.compile(I,K,st);return new Promise(j=>{function pt(){if(rt.forEach(function(Tt){nt.get(Tt).currentProgram.isReady()&&rt.delete(Tt)}),rt.size===0){j(I);return}setTimeout(pt,10)}J.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ot=null;function Kt(I){Ot&&Ot(I)}function wt(){Ft.stop()}function $t(){Ft.start()}const Ft=new Ff;Ft.setAnimationLoop(Kt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(I){Ot=I,ot.setAnimationLoop(I),I===null?Ft.stop():Ft.start()},ot.addEventListener("sessionstart",wt),ot.addEventListener("sessionend",$t),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(K),K=ot.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,K,L),d=Xt.get(I,S.length),d.init(K),S.push(d),dt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q.setFromProjectionMatrix(dt),mt=this.localClippingEnabled,tt=ft.init(this.clippingPlanes,mt),p=gt.get(I,x.length),p.init(),x.push(p),ot.enabled===!0&&ot.isPresenting===!0){const pt=y.xr.getDepthSensingMesh();pt!==null&&qt(pt,K,-1/0,y.sortObjects)}qt(I,K,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(H,F),zt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,zt&&Ct.addToRenderList(p,I),this.info.render.frame++,tt===!0&&ft.beginShadows();const st=d.state.shadowsArray;vt.render(st,I,K),tt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=p.opaque,j=p.transmissive;if(d.setupLights(),K.isArrayCamera){const pt=K.cameras;if(j.length>0)for(let Tt=0,It=pt.length;Tt<It;Tt++){const Dt=pt[Tt];re(rt,j,I,Dt)}zt&&Ct.render(I);for(let Tt=0,It=pt.length;Tt<It;Tt++){const Dt=pt[Tt];Ue(p,I,Dt,Dt.viewport)}}else j.length>0&&re(rt,j,I,K),zt&&Ct.render(I),Ue(p,I,K);L!==null&&T===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),I.isScene===!0&&I.onAfterRender(y,I,K),se.resetDefaultState(),E=-1,w=null,S.pop(),S.length>0?(d=S[S.length-1],tt===!0&&ft.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function qt(I,K,st,rt){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)st=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||q.intersectsSprite(I)){rt&&Et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(dt);const Tt=et.update(I),It=I.material;It.visible&&p.push(I,Tt,It,st,Et.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||q.intersectsObject(I))){const Tt=et.update(I),It=I.material;if(rt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Et.copy(I.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Et.copy(Tt.boundingSphere.center)),Et.applyMatrix4(I.matrixWorld).applyMatrix4(dt)),Array.isArray(It)){const Dt=Tt.groups;for(let Bt=0,Wt=Dt.length;Bt<Wt;Bt++){const kt=Dt[Bt],jt=It[kt.materialIndex];jt&&jt.visible&&p.push(I,Tt,jt,st,Et.z,kt)}}else It.visible&&p.push(I,Tt,It,st,Et.z,null)}}const pt=I.children;for(let Tt=0,It=pt.length;Tt<It;Tt++)qt(pt[Tt],K,st,rt)}function Ue(I,K,st,rt){const j=I.opaque,pt=I.transmissive,Tt=I.transparent;d.setupLightsView(st),tt===!0&&ft.setGlobalState(y.clippingPlanes,st),rt&&U.viewport(N.copy(rt)),j.length>0&&be(j,K,st),pt.length>0&&be(pt,K,st),Tt.length>0&&be(Tt,K,st),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function re(I,K,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[rt.id]===void 0&&(d.state.transmissionRenderTarget[rt.id]=new ts(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Ya:Vi,minFilter:Hr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const pt=d.state.transmissionRenderTarget[rt.id],Tt=rt.viewport||N;pt.setSize(Tt.z*y.transmissionResolutionScale,Tt.w*y.transmissionResolutionScale);const It=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(b),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),zt&&Ct.render(st);const Dt=y.toneMapping;y.toneMapping=hr;const Bt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),d.setupLightsView(rt),tt===!0&&ft.setGlobalState(y.clippingPlanes,rt),be(I,st,rt),P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt),J.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let kt=0,jt=K.length;kt<jt;kt++){const de=K[kt],ke=de.object,De=de.geometry,ce=de.material,Vt=de.group;if(ce.side===ri&&ke.layers.test(rt.layers)){const Qe=ce.side;ce.side=Rn,ce.needsUpdate=!0,Ge(ke,st,rt,De,ce,Vt),ce.side=Qe,ce.needsUpdate=!0,Wt=!0}}Wt===!0&&(P.updateMultisampleRenderTarget(pt),P.updateRenderTargetMipmap(pt))}y.setRenderTarget(It),y.setClearColor(b,k),Bt!==void 0&&(rt.viewport=Bt),y.toneMapping=Dt}function be(I,K,st){const rt=K.isScene===!0?K.overrideMaterial:null;for(let j=0,pt=I.length;j<pt;j++){const Tt=I[j],It=Tt.object,Dt=Tt.geometry,Bt=rt===null?Tt.material:rt,Wt=Tt.group;It.layers.test(st.layers)&&Ge(It,K,st,Dt,Bt,Wt)}}function Ge(I,K,st,rt,j,pt){I.onBeforeRender(y,K,st,rt,j,pt),I.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(y,K,st,rt,I,pt),j.transparent===!0&&j.side===ri&&j.forceSinglePass===!1?(j.side=Rn,j.needsUpdate=!0,y.renderBufferDirect(st,K,rt,j,I,pt),j.side=gr,j.needsUpdate=!0,y.renderBufferDirect(st,K,rt,j,I,pt),j.side=ri):y.renderBufferDirect(st,K,rt,j,I,pt),I.onAfterRender(y,K,st,rt,j,pt)}function ve(I,K,st){K.isScene!==!0&&(K=Ut);const rt=nt.get(I),j=d.state.lights,pt=d.state.shadowsArray,Tt=j.state.version,It=ht.getParameters(I,j.state,pt,K,st),Dt=ht.getProgramCacheKey(It);let Bt=rt.programs;rt.environment=I.isMeshStandardMaterial?K.environment:null,rt.fog=K.fog,rt.envMap=(I.isMeshStandardMaterial?z:M).get(I.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,Bt===void 0&&(I.addEventListener("dispose",Yt),Bt=new Map,rt.programs=Bt);let Wt=Bt.get(Dt);if(Wt!==void 0){if(rt.currentProgram===Wt&&rt.lightsStateVersion===Tt)return he(I,It),Wt}else It.uniforms=ht.getUniforms(I),I.onBeforeCompile(It,y),Wt=ht.acquireProgram(It,Dt),Bt.set(Dt,Wt),rt.uniforms=It.uniforms;const kt=rt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(kt.clippingPlanes=ft.uniform),he(I,It),rt.needsLights=un(I),rt.lightsStateVersion=Tt,rt.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.lightProbe.value=j.state.probe,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.directionalShadowMap.value=j.state.directionalShadowMap,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotShadowMap.value=j.state.spotShadowMap,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMap.value=j.state.pointShadowMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),rt.currentProgram=Wt,rt.uniformsList=null,Wt}function xe(I){if(I.uniformsList===null){const K=I.currentProgram.getUniforms();I.uniformsList=$o.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function he(I,K){const st=nt.get(I);st.outputColorSpace=K.outputColorSpace,st.batching=K.batching,st.batchingColor=K.batchingColor,st.instancing=K.instancing,st.instancingColor=K.instancingColor,st.instancingMorph=K.instancingMorph,st.skinning=K.skinning,st.morphTargets=K.morphTargets,st.morphNormals=K.morphNormals,st.morphColors=K.morphColors,st.morphTargetsCount=K.morphTargetsCount,st.numClippingPlanes=K.numClippingPlanes,st.numIntersection=K.numClipIntersection,st.vertexAlphas=K.vertexAlphas,st.vertexTangents=K.vertexTangents,st.toneMapping=K.toneMapping}function Nn(I,K,st,rt,j){K.isScene!==!0&&(K=Ut),P.resetTextureUnits();const pt=K.fog,Tt=rt.isMeshStandardMaterial?K.environment:null,It=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ys,Dt=(rt.isMeshStandardMaterial?z:M).get(rt.envMap||Tt),Bt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Wt=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),kt=!!st.morphAttributes.position,jt=!!st.morphAttributes.normal,de=!!st.morphAttributes.color;let ke=hr;rt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ke=y.toneMapping);const De=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,ce=De!==void 0?De.length:0,Vt=nt.get(rt),Qe=d.state.lights;if(tt===!0&&(mt===!0||I!==w)){const hn=I===w&&rt.id===E;ft.setState(rt,I,hn)}let fe=!1;rt.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Qe.state.version||Vt.outputColorSpace!==It||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==Dt||rt.fog===!0&&Vt.fog!==pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ft.numPlanes||Vt.numIntersection!==ft.numIntersection)||Vt.vertexAlphas!==Bt||Vt.vertexTangents!==Wt||Vt.morphTargets!==kt||Vt.morphNormals!==jt||Vt.morphColors!==de||Vt.toneMapping!==ke||Vt.morphTargetsCount!==ce)&&(fe=!0):(fe=!0,Vt.__version=rt.version);let ci=Vt.currentProgram;fe===!0&&(ci=ve(rt,K,j));let ss=!1,Fn=!1,ia=!1;const Ee=ci.getUniforms(),Kn=Vt.uniforms;if(U.useProgram(ci.program)&&(ss=!0,Fn=!0,ia=!0),rt.id!==E&&(E=rt.id,Fn=!0),ss||w!==I){U.buffers.depth.getReversed()?(ut.copy(I.projectionMatrix),o_(ut),l_(ut),Ee.setValue(v,"projectionMatrix",ut)):Ee.setValue(v,"projectionMatrix",I.projectionMatrix),Ee.setValue(v,"viewMatrix",I.matrixWorldInverse);const Mn=Ee.map.cameraPosition;Mn!==void 0&&Mn.setValue(v,St.setFromMatrixPosition(I.matrixWorld)),C.logarithmicDepthBuffer&&Ee.setValue(v,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Ee.setValue(v,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,Fn=!0,ia=!0)}if(j.isSkinnedMesh){Ee.setOptional(v,j,"bindMatrix"),Ee.setOptional(v,j,"bindMatrixInverse");const hn=j.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ee.setValue(v,"boneTexture",hn.boneTexture,P))}j.isBatchedMesh&&(Ee.setOptional(v,j,"batchingTexture"),Ee.setValue(v,"batchingTexture",j._matricesTexture,P),Ee.setOptional(v,j,"batchingIdTexture"),Ee.setValue(v,"batchingIdTexture",j._indirectTexture,P),Ee.setOptional(v,j,"batchingColorTexture"),j._colorsTexture!==null&&Ee.setValue(v,"batchingColorTexture",j._colorsTexture,P));const Jn=st.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&Nt.update(j,st,ci),(Fn||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,Ee.setValue(v,"receiveShadow",j.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Kn.envMap.value=Dt,Kn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&K.environment!==null&&(Kn.envMapIntensity.value=K.environmentIntensity),Fn&&(Ee.setValue(v,"toneMappingExposure",y.toneMappingExposure),Vt.needsLights&&Me(Kn,ia),pt&&rt.fog===!0&&ct.refreshFogUniforms(Kn,pt),ct.refreshMaterialUniforms(Kn,rt,W,B,d.state.transmissionRenderTarget[I.id]),$o.upload(v,xe(Vt),Kn,P)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&($o.upload(v,xe(Vt),Kn,P),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Ee.setValue(v,"center",j.center),Ee.setValue(v,"modelViewMatrix",j.modelViewMatrix),Ee.setValue(v,"normalMatrix",j.normalMatrix),Ee.setValue(v,"modelMatrix",j.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const hn=rt.uniformsGroups;for(let Mn=0,Rl=hn.length;Mn<Rl;Mn++){const Mr=hn[Mn];G.update(Mr,ci),G.bind(Mr,ci)}}return ci}function Me(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function un(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(I,K,st){nt.get(I.texture).__webglTexture=K,nt.get(I.depthTexture).__webglTexture=st;const rt=nt.get(I);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,K){const st=nt.get(I);st.__webglFramebuffer=K,st.__useDefaultFramebuffer=K===void 0};const jn=v.createFramebuffer();this.setRenderTarget=function(I,K=0,st=0){L=I,D=K,T=st;let rt=!0,j=null,pt=!1,Tt=!1;if(I){const Dt=nt.get(I);if(Dt.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(v.FRAMEBUFFER,null),rt=!1;else if(Dt.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Dt.__hasExternalTextures)P.rebindTextures(I,nt.get(I.texture).__webglTexture,nt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const kt=I.depthTexture;if(Dt.__boundDepthTexture!==kt){if(kt!==null&&nt.has(kt)&&(I.width!==kt.image.width||I.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}const Bt=I.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Tt=!0);const Wt=nt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Wt[K])?j=Wt[K][st]:j=Wt[K],pt=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?j=nt.get(I).__webglMultisampledFramebuffer:Array.isArray(Wt)?j=Wt[st]:j=Wt,N.copy(I.viewport),R.copy(I.scissor),O=I.scissorTest}else N.copy(V).multiplyScalar(W).floor(),R.copy(Z).multiplyScalar(W).floor(),O=_t;if(st!==0&&(j=jn),U.bindFramebuffer(v.FRAMEBUFFER,j)&&rt&&U.drawBuffers(I,j),U.viewport(N),U.scissor(R),U.setScissorTest(O),pt){const Dt=nt.get(I.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+K,Dt.__webglTexture,st)}else if(Tt){const Dt=nt.get(I.texture),Bt=K;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,Dt.__webglTexture,st,Bt)}else if(I!==null&&st!==0){const Dt=nt.get(I.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Dt.__webglTexture,st)}E=-1},this.readRenderTargetPixels=function(I,K,st,rt,j,pt,Tt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){U.bindFramebuffer(v.FRAMEBUFFER,It);try{const Dt=I.texture,Bt=Dt.format,Wt=Dt.type;if(!C.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!C.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-rt&&st>=0&&st<=I.height-j&&v.readPixels(K,st,rt,j,Ht.convert(Bt),Ht.convert(Wt),pt)}finally{const Dt=L!==null?nt.get(L).__webglFramebuffer:null;U.bindFramebuffer(v.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(I,K,st,rt,j,pt,Tt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){const Dt=I.texture,Bt=Dt.format,Wt=Dt.type;if(!C.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!C.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=I.width-rt&&st>=0&&st<=I.height-j){U.bindFramebuffer(v.FRAMEBUFFER,It);const kt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,kt),v.bufferData(v.PIXEL_PACK_BUFFER,pt.byteLength,v.STREAM_READ),v.readPixels(K,st,rt,j,Ht.convert(Bt),Ht.convert(Wt),0);const jt=L!==null?nt.get(L).__webglFramebuffer:null;U.bindFramebuffer(v.FRAMEBUFFER,jt);const de=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await a_(v,de,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,kt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,pt),v.deleteBuffer(kt),v.deleteSync(de),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,K=null,st=0){I.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,I=arguments[1]);const rt=Math.pow(2,-st),j=Math.floor(I.image.width*rt),pt=Math.floor(I.image.height*rt),Tt=K!==null?K.x:0,It=K!==null?K.y:0;P.setTexture2D(I,0),v.copyTexSubImage2D(v.TEXTURE_2D,st,0,0,Tt,It,j,pt),U.unbindTexture()};const Ve=v.createFramebuffer(),We=v.createFramebuffer();this.copyTextureToTexture=function(I,K,st=null,rt=null,j=0,pt=null){I.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,I=arguments[1],K=arguments[2],pt=arguments[3]||0,st=null),pt===null&&(j!==0?(Ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=j,j=0):pt=0);let Tt,It,Dt,Bt,Wt,kt,jt,de,ke;const De=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(st!==null)Tt=st.max.x-st.min.x,It=st.max.y-st.min.y,Dt=st.isBox3?st.max.z-st.min.z:1,Bt=st.min.x,Wt=st.min.y,kt=st.isBox3?st.min.z:0;else{const Jn=Math.pow(2,-j);Tt=Math.floor(De.width*Jn),It=Math.floor(De.height*Jn),I.isDataArrayTexture?Dt=De.depth:I.isData3DTexture?Dt=Math.floor(De.depth*Jn):Dt=1,Bt=0,Wt=0,kt=0}rt!==null?(jt=rt.x,de=rt.y,ke=rt.z):(jt=0,de=0,ke=0);const ce=Ht.convert(K.format),Vt=Ht.convert(K.type);let Qe;K.isData3DTexture?(P.setTexture3D(K,0),Qe=v.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(P.setTexture2DArray(K,0),Qe=v.TEXTURE_2D_ARRAY):(P.setTexture2D(K,0),Qe=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,K.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,K.unpackAlignment);const fe=v.getParameter(v.UNPACK_ROW_LENGTH),ci=v.getParameter(v.UNPACK_IMAGE_HEIGHT),ss=v.getParameter(v.UNPACK_SKIP_PIXELS),Fn=v.getParameter(v.UNPACK_SKIP_ROWS),ia=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,De.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,De.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Bt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Wt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,kt);const Ee=I.isDataArrayTexture||I.isData3DTexture,Kn=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){const Jn=nt.get(I),hn=nt.get(K),Mn=nt.get(Jn.__renderTarget),Rl=nt.get(hn.__renderTarget);U.bindFramebuffer(v.READ_FRAMEBUFFER,Mn.__webglFramebuffer),U.bindFramebuffer(v.DRAW_FRAMEBUFFER,Rl.__webglFramebuffer);for(let Mr=0;Mr<Dt;Mr++)Ee&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,nt.get(I).__webglTexture,j,kt+Mr),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,nt.get(K).__webglTexture,pt,ke+Mr)),v.blitFramebuffer(Bt,Wt,Tt,It,jt,de,Tt,It,v.DEPTH_BUFFER_BIT,v.NEAREST);U.bindFramebuffer(v.READ_FRAMEBUFFER,null),U.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(j!==0||I.isRenderTargetTexture||nt.has(I)){const Jn=nt.get(I),hn=nt.get(K);U.bindFramebuffer(v.READ_FRAMEBUFFER,Ve),U.bindFramebuffer(v.DRAW_FRAMEBUFFER,We);for(let Mn=0;Mn<Dt;Mn++)Ee?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Jn.__webglTexture,j,kt+Mn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Jn.__webglTexture,j),Kn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,hn.__webglTexture,pt,ke+Mn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,hn.__webglTexture,pt),j!==0?v.blitFramebuffer(Bt,Wt,Tt,It,jt,de,Tt,It,v.COLOR_BUFFER_BIT,v.NEAREST):Kn?v.copyTexSubImage3D(Qe,pt,jt,de,ke+Mn,Bt,Wt,Tt,It):v.copyTexSubImage2D(Qe,pt,jt,de,Bt,Wt,Tt,It);U.bindFramebuffer(v.READ_FRAMEBUFFER,null),U.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Kn?I.isDataTexture||I.isData3DTexture?v.texSubImage3D(Qe,pt,jt,de,ke,Tt,It,Dt,ce,Vt,De.data):K.isCompressedArrayTexture?v.compressedTexSubImage3D(Qe,pt,jt,de,ke,Tt,It,Dt,ce,De.data):v.texSubImage3D(Qe,pt,jt,de,ke,Tt,It,Dt,ce,Vt,De):I.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,pt,jt,de,Tt,It,ce,Vt,De.data):I.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,pt,jt,de,De.width,De.height,ce,De.data):v.texSubImage2D(v.TEXTURE_2D,pt,jt,de,Tt,It,ce,Vt,De);v.pixelStorei(v.UNPACK_ROW_LENGTH,fe),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ci),v.pixelStorei(v.UNPACK_SKIP_PIXELS,ss),v.pixelStorei(v.UNPACK_SKIP_ROWS,Fn),v.pixelStorei(v.UNPACK_SKIP_IMAGES,ia),pt===0&&K.generateMipmaps&&v.generateMipmap(Qe),U.unbindTexture()},this.copyTextureToTexture3D=function(I,K,st=null,rt=null,j=0){return I.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,I=arguments[2],K=arguments[3],j=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,K,st,rt,j)},this.initRenderTarget=function(I){nt.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),U.unbindTexture()},this.resetState=function(){D=0,T=0,L=null,U.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}function Md({colorTexture:s,depthTexture:t,maskTexture:e,accentPrimary:n="#00e5ff",accentSecondary:i="#8b5cf6"}){return new Un({transparent:!0,depthWrite:!0,side:ri,uniforms:{uColorMap:{value:s},uDepthMap:{value:t},uMaskMap:{value:e},uTime:{value:0},uDepthStrength:{value:.32},uStrataBurst:{value:0},uImpactWave:{value:0},uShockDistort:{value:0},uStudioExposure:{value:1},uDarknessReveal:{value:1},uLightSweepPos:{value:-1.5},uLightSweepIntensity:{value:0},uRimAngle:{value:.4},uRimIntensity:{value:.45},uLedPulse:{value:.35},uOpacity:{value:1},uAccentPrimary:{value:new Zt(n)},uAccentSecondary:{value:new Zt(i)}},vertexShader:`
      uniform sampler2D uDepthMap;
      uniform sampler2D uMaskMap;
      uniform float uTime;
      uniform float uDepthStrength;
      uniform float uStrataBurst;
      uniform float uImpactWave;

      varying vec2 vUv;
      varying float vDepth;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        float depth = texture2D(uDepthMap, uv).r;
        float strata = texture2D(uMaskMap, uv).b;
        vDepth = depth;

        vec3 pos = position;

        // 2.5D bas-relief extrusion proportional to interior distance
        float zRelief = depth * uDepthStrength;

        // Scene 02 non-destructive depth-strata surge
        float burstWave = sin(uv.y * 6.2831 + uTime * 3.0) * 0.045 * uStrataBurst;
        float strataPush = (depth * 0.7 + strata * 0.3) * uStrataBurst * 0.85;
        pos.z += zRelief + strataPush + burstWave * depth;

        // Scene 04 radial shockwave ripple across mesh surface
        if (uImpactWave > 0.001) {
          float dist = length(uv - vec2(0.5));
          float ring = exp(-pow((dist - uImpactWave * 0.75) * 9.0, 2.0));
          pos.z += ring * 0.24 * (0.3 + depth * 0.7);
          pos.xy += normalize(uv - vec2(0.5) + 0.0001) * ring * 0.035;
        }

        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform sampler2D uColorMap;
      uniform sampler2D uMaskMap;
      uniform float uTime;
      uniform float uShockDistort;
      uniform float uStudioExposure;
      uniform float uDarknessReveal;
      uniform float uLightSweepPos;
      uniform float uLightSweepIntensity;
      uniform float uRimAngle;
      uniform float uRimIntensity;
      uniform float uLedPulse;
      uniform float uOpacity;
      uniform vec3 uAccentPrimary;
      uniform vec3 uAccentSecondary;

      varying vec2 vUv;
      varying float vDepth;
      varying vec3 vWorldPos;

      void main() {
        vec2 uv = vUv;

        // Procedural radial energy distortion during Scene 04 Impact
        if (uShockDistort > 0.001) {
          vec2 centered = uv - vec2(0.5);
          float r = length(centered);
          vec2 dir = centered / max(r, 0.0001);
          float ripple = sin(r * 34.0 - uTime * 18.0) * exp(-r * 2.5);
          uv += dir * ripple * 0.018 * uShockDistort;
        }

        vec4 texel = texture2D(uColorMap, clamp(uv, 0.0, 1.0));
        if (texel.a < 0.025) discard;

        // Chromatic fringe only during heavy energy impact
        vec3 baseColor = texel.rgb;
        if (uShockDistort > 0.01) {
          vec2 dir = normalize(vUv - vec2(0.5) + 0.0001);
          float shift = 0.006 * uShockDistort;
          float rCh = texture2D(uColorMap, clamp(uv + dir * shift, 0.0, 1.0)).r;
          float bCh = texture2D(uColorMap, clamp(uv - dir * shift, 0.0, 1.0)).b;
          baseColor.r = mix(baseColor.r, rCh, 0.65);
          baseColor.b = mix(baseColor.b, bCh, 0.65);
        }

        vec3 mask = texture2D(uMaskMap, vUv).rgb;
        float edgeRim = mask.r;
        float ledMask = mask.g;

        // Studio darkness & reveal lighting
        float revealFactor = clamp(uDarknessReveal, 0.0, 1.0);
        vec3 litColor = baseColor * mix(0.03, uStudioExposure, revealFactor);

        // Directional rim light around actual silhouette contours
        vec2 centeredUv = vUv - vec2(0.5);
        vec2 rimDir = vec2(cos(uRimAngle), sin(uRimAngle));
        float directional = clamp(dot(normalize(centeredUv + 0.0001), rimDir) * 0.5 + 0.5, 0.0, 1.0);
        float rimGlow = edgeRim * pow(directional, 1.4) * uRimIntensity;
        vec3 rimTint = mix(uAccentPrimary, uAccentSecondary, clamp(1.0 - vUv.x * 0.7, 0.0, 1.0));
        litColor += rimTint * rimGlow * 0.95;

        // Opposite subtle secondary rim
        float oppDirectional = clamp(dot(normalize(centeredUv + 0.0001), -rimDir) * 0.5 + 0.5, 0.0, 1.0);
        litColor += uAccentSecondary * edgeRim * pow(oppDirectional, 2.0) * (uRimIntensity * 0.45);

        // Cinematic laser light sweep traveling across product (Scene 01 / Hero)
        if (uLightSweepIntensity > 0.001) {
          float sweepCoord = vUv.x * 0.85 + vUv.y * 0.35;
          float beam = exp(-pow((sweepCoord - uLightSweepPos) * 8.5, 2.0));
          float contourBoost = 0.35 + edgeRim * 0.85 + vDepth * 0.35;
          litColor += uAccentPrimary * beam * uLightSweepIntensity * contourBoost * 1.4;
          litColor += vec3(1.0) * pow(beam, 3.0) * uLightSweepIntensity * 0.35;
        }

        // Emissive LED indicator breathing
        float pulse = 0.7 + 0.3 * sin(uTime * 3.2);
        litColor += uAccentPrimary * ledMask * uLedPulse * pulse * 0.75;

        // Energy impact flash rim
        if (uShockDistort > 0.001) {
          litColor += mix(uAccentPrimary, uAccentSecondary, 0.45) * edgeRim * uShockDistort * 1.2;
        }

        // Smooth edge alpha preservation
        float outAlpha = smoothstep(0.025, 0.14, texel.a) * uOpacity;
        gl_FragColor = vec4(litColor, outAlpha);
      }
    `})}function Ry({colorTexture:s,depthTexture:t,tintColor:e="#00e5ff"}){return new Un({transparent:!0,depthWrite:!1,blending:Jr,side:ri,uniforms:{uColorMap:{value:s},uDepthMap:{value:t},uTint:{value:new Zt(e)},uOpacity:{value:0},uStrataMin:{value:0},uStrataMax:{value:1}},vertexShader:`
      uniform sampler2D uDepthMap;
      varying vec2 vUv;
      varying float vDepth;
      void main() {
        vUv = uv;
        vDepth = texture2D(uDepthMap, uv).r;
        vec3 pos = position;
        pos.z += vDepth * 0.22;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uColorMap;
      uniform vec3 uTint;
      uniform float uOpacity;
      uniform float uStrataMin;
      uniform float uStrataMax;
      varying vec2 vUv;
      varying float vDepth;

      void main() {
        if (uOpacity <= 0.002) discard;
        vec4 texel = texture2D(uColorMap, vUv);
        if (texel.a < 0.05) discard;
        float band = smoothstep(uStrataMin - 0.12, uStrataMin + 0.08, vDepth) *
                     (1.0 - smoothstep(uStrataMax - 0.08, uStrataMax + 0.14, vDepth));
        float luma = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
        vec3 col = mix(texel.rgb, uTint, 0.68) * (0.45 + luma * 0.9);
        float alpha = texel.a * (0.35 + band * 0.65) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function Py(s="#00e5ff"){return new Un({transparent:!0,depthWrite:!1,blending:Jr,uniforms:{uColor:{value:new Zt(s)},uProgress:{value:0},uIntensity:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uProgress;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.002) discard;
        float xDist = abs(vUv.x - 0.5) * 2.0;
        float widthMask = 1.0 - smoothstep(uProgress * 0.95 - 0.15, uProgress + 0.05, xDist);
        float yCore = exp(-abs(vUv.y - 0.5) * 38.0);
        float yHalo = exp(-abs(vUv.y - 0.5) * 9.0);
        float shimmer = 0.85 + 0.15 * sin(vUv.x * 28.0 - uTime * 8.0);
        vec3 col = mix(uColor, vec3(1.0), yCore * 0.85);
        float alpha = (yCore * 1.1 + yHalo * 0.45) * widthMask * shimmer * uIntensity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `})}function Dy(s="#00e5ff",t="#8b5cf6"){return new Un({transparent:!0,depthWrite:!1,blending:Jr,side:ri,uniforms:{uPrimary:{value:new Zt(s)},uSecondary:{value:new Zt(t)},uProgress:{value:0},uIntensity:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      uniform float uProgress;
      uniform float uIntensity;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (uIntensity <= 0.002) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float angle = atan(p.y, p.x);

        float radius1 = mix(0.05, 0.96, uProgress);
        float radius2 = mix(0.02, 0.78, max(0.0, uProgress - 0.12));

        float ring1 = exp(-pow((r - radius1) * 26.0, 2.0));
        float ring2 = exp(-pow((r - radius2) * 18.0, 2.0));

        float plasma = 0.72 + 0.28 * sin(angle * 10.0 + uTime * 6.0) * cos(r * 24.0 - uTime * 10.0);
        float fadeOut = 1.0 - smoothstep(0.68, 1.0, uProgress);
        float edgeMask = 1.0 - smoothstep(0.92, 1.0, r);

        vec3 col = uPrimary * ring1 * 1.45 + uSecondary * ring2 * 1.15;
        col += vec3(1.0) * pow(ring1, 3.0) * 0.55;

        float alpha = (ring1 + ring2 * 0.75) * plasma * fadeOut * edgeMask * uIntensity;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
      }
    `})}function Iy(s="#00e5ff",t="#8b5cf6",e="#05070c"){return new Un({transparent:!0,depthWrite:!1,uniforms:{uPrimary:{value:new Zt(s)},uSecondary:{value:new Zt(t)},uFloorBase:{value:new Zt(e)},uOpacity:{value:0},uShadowStrength:{value:.75},uRimAngle:{value:0},uTime:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      uniform vec3 uFloorBase;
      uniform float uOpacity;
      uniform float uShadowStrength;
      uniform float uRimAngle;
      uniform float uTime;
      varying vec2 vUv;

      void main() {
        if (uOpacity <= 0.002) discard;
        vec2 p = (vUv - 0.5) * 2.0;
        float dist = length(p);

        // Contact shadow beneath floating product
        float contactShadow = exp(-dot(p * vec2(1.4, 2.2), p * vec2(1.4, 2.2)) * 4.5);

        // Subtle reflective concentric rings & moving rim bounce
        float ring = smoothstep(0.012, 0.0, abs(fract(dist * 4.5 - 0.1) - 0.5)) * (1.0 - smoothstep(0.25, 0.9, dist));
        vec2 lightDir = vec2(cos(uRimAngle), sin(uRimAngle));
        float bounce = clamp(dot(normalize(p + 0.001), lightDir) * 0.5 + 0.5, 0.0, 1.0);

        vec3 reflection = mix(uPrimary, uSecondary, bounce) * (0.28 + ring * 0.35) * (1.0 - smoothstep(0.15, 0.85, dist));
        vec3 col = mix(uFloorBase + reflection, vec3(0.0), contactShadow * uShadowStrength);

        float alpha = (1.0 - smoothstep(0.38, 0.96, dist)) * uOpacity;
        gl_FragColor = vec4(col, alpha);
      }
    `})}class Ly{constructor({isMobile:t=!1,primaryColor:e="#00e5ff",secondaryColor:n="#8b5cf6"}={}){this.isMobile=t,this.count=t?160:340,this.streakCount=t?28:56,this.group=new rr,this.burstAmount=0,this.radialShock=0,this.streakIntensity=0,this.ambientOpacity=.45,this._initParticles(e,n),this._initLightStreaks(e,n)}_initParticles(t,e){const n=this.count,i=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*3),o=new Float32Array(n);for(let l=0;l<n;l++){const c=l*3,u=Math.random()*Math.PI*2,f=.6+Math.random()*4.2,_=(Math.random()-.5)*3.2,h=(Math.random()-.5)*3.5-.4,g=Math.cos(u)*f;i[c]=g,i[c+1]=_,i[c+2]=h,r[c]=g,r[c+1]=_,r[c+2]=h;const m=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1);a[c]=Math.sin(p)*Math.cos(m),a[c+1]=Math.sin(p)*Math.sin(m),a[c+2]=Math.cos(p)*.7,o[l]=Math.random()}this.particleGeometry=new gi,this.particleGeometry.setAttribute("position",new xn(i,3)),this.particleGeometry.setAttribute("aBasePos",new xn(r,3)),this.particleGeometry.setAttribute("aBurstDir",new xn(a,3)),this.particleGeometry.setAttribute("aSeed",new xn(o,1)),this.particleMaterial=new Un({transparent:!0,depthWrite:!1,blending:Jr,uniforms:{uTime:{value:0},uBurst:{value:0},uRadialShock:{value:0},uOpacity:{value:.55},uPointScale:{value:this.isMobile?22:30},uPrimary:{value:new Zt(t)},uSecondary:{value:new Zt(e)}},vertexShader:`
        attribute vec3 aBasePos;
        attribute vec3 aBurstDir;
        attribute float aSeed;

        uniform float uTime;
        uniform float uBurst;
        uniform float uRadialShock;
        uniform float uPointScale;

        varying float vMix;
        varying float vAlpha;

        void main() {
          vec3 pos = aBasePos;
          // Gentle ambient drift
          pos.y += sin(uTime * 0.7 + aSeed * 12.0) * 0.16;
          pos.x += cos(uTime * 0.5 + aSeed * 9.0) * 0.12;

          // Scene 02 particle explosion burst from center
          vec3 explosion = aBurstDir * (0.35 + aSeed * 3.4) * uBurst;
          pos = mix(pos, explosion, clamp(uBurst * 1.15, 0.0, 1.0));

          // Scene 04 radial shockwave push
          if (uRadialShock > 0.001) {
            vec3 radial = normalize(vec3(aBurstDir.x, aBurstDir.y, aBurstDir.z * 0.35) + 0.0001);
            pos = mix(pos, radial * (0.4 + uRadialShock * 4.5 * (0.5 + aSeed * 0.7)), clamp(uRadialShock * 1.3, 0.0, 1.0));
          }

          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;
          float sizeBoost = 1.0 + uBurst * 0.8 + uRadialShock * 1.1;
          gl_PointSize = (uPointScale * (0.5 + aSeed * 0.9) * sizeBoost) / max(0.8, -mvPos.z);

          vMix = aSeed;
          vAlpha = 0.4 + 0.6 * sin(uTime * 2.0 + aSeed * 15.0) * 0.5 + 0.5;
        }
      `,fragmentShader:`
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        uniform float uOpacity;
        varying float vMix;
        varying float vAlpha;

        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float d = length(c);
          if (d > 0.5) discard;
          float core = exp(-d * d * 18.0);
          vec3 col = mix(uPrimary, uSecondary, step(0.48, vMix));
          col = mix(col, vec3(1.0), core * 0.45);
          gl_FragColor = vec4(col, core * vAlpha * uOpacity);
        }
      `}),this.points=new B_(this.particleGeometry,this.particleMaterial),this.group.add(this.points)}_initLightStreaks(t,e){const n=this.streakCount,i=new Float32Array(n*2*3),r=[];for(let a=0;a<n;a++){const o=a/n*Math.PI*2+(Math.random()-.5)*.25,l=(Math.random()-.5)*1.4,c=.2+Math.random()*.4,u=.5+Math.random()*1.3,f=Math.cos(o),_=Math.sin(o);r.push({dx:f,dy:_,z:l,r0:c,len:u,speed:.6+Math.random()*.9});const h=a*6;i[h]=f*c,i[h+1]=_*c,i[h+2]=l,i[h+3]=f*(c+u),i[h+4]=_*(c+u),i[h+5]=l}this.streakDirs=r,this.streakGeometry=new gi,this.streakGeometry.setAttribute("position",new xn(i,3)),this.streakMaterial=new Of({color:new Zt(t),transparent:!0,opacity:0,blending:Jr,depthWrite:!1}),this.streakSecondaryColor=new Zt(e),this.streaks=new F_(this.streakGeometry,this.streakMaterial),this.group.add(this.streaks)}setAccentColors(t,e){this.particleMaterial.uniforms.uPrimary.value.set(t),this.particleMaterial.uniforms.uSecondary.value.set(e),this.streakMaterial.color.set(t),this.streakSecondaryColor.set(e)}update(t){if(this.particleMaterial.uniforms.uTime.value=t,this.particleMaterial.uniforms.uBurst.value=this.burstAmount,this.particleMaterial.uniforms.uRadialShock.value=this.radialShock,this.particleMaterial.uniforms.uOpacity.value=this.ambientOpacity,this.streakMaterial.opacity=this.streakIntensity,this.streakIntensity>.01){const e=this.streakGeometry.getAttribute("position"),n=e.array,i=Math.max(this.burstAmount,this.radialShock);for(let r=0;r<this.streakCount;r++){const a=this.streakDirs[r],o=a.r0+i*2.8*a.speed,l=Math.max(.05,o-a.len*(.4+i*.9)),c=r*6;n[c]=a.dx*l,n[c+1]=a.dy*l,n[c+2]=a.z,n[c+3]=a.dx*o,n[c+4]=a.dy*o,n[c+5]=a.z}e.needsUpdate=!0}}dispose(){this.particleGeometry.dispose(),this.particleMaterial.dispose(),this.streakGeometry.dispose(),this.streakMaterial.dispose()}}class Uy{constructor({canvas:t,fallbackEl:e,onStatusChange:n}){this.canvas=t,this.fallbackEl=e,this.onStatusChange=n||(()=>{}),this.isMobile=window.matchMedia("(max-width: 768px)").matches,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.webglSupported=!1,this.pointer={x:0,y:0,targetX:0,targetY:0},this.clock=new X_,this.rafId=null,this.disposed=!1,this.textures=[],this.productMeshes=[],this.echoMeshes=[],this.islandMeshes=[],this.processedAsset=null,this.accentPrimary="#00e5ff",this.accentSecondary="#8b5cf6",this.floorBaseColor="#05070c",this.rigState={camX:0,camY:0,camZ:4.6,camFov:40,camTargetX:0,camTargetY:0,camTargetZ:0,orbitYaw:0,orbitPitch:0,orbitRadius:0,shakeAmp:0,prodX:0,prodY:0,prodZ:0,prodRotX:0,prodRotY:0,prodRotZ:0,prodScale:1,prodOpacity:1,depthStrength:.3,strataBurst:0,explodeAmount:0,impactWave:0,shockDistort:0,darknessReveal:1,studioExposure:1.05,lightSweepPos:-1.5,lightSweepIntensity:0,rimAngle:.4,rimIntensity:.5,ledPulse:.4,beamProgress:0,beamIntensity:0,floorOpacity:0,shockProgress:0,shockIntensity:0,burstAmount:0,radialShock:0,streakIntensity:0,ambientOpacity:.45},this._initRenderer(),this._bindEvents(),this._startLoop()}_initRenderer(){try{const t=this.canvas.getContext("webgl2",{alpha:!0,antialias:!this.isMobile,powerPreference:"high-performance"})||this.canvas.getContext("webgl",{alpha:!0,antialias:!this.isMobile,powerPreference:"high-performance"});if(!t)throw new Error("WebGL context unavailable");this.renderer=new Cy({canvas:this.canvas,context:t,alpha:!0,antialias:!this.isMobile,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Tn,this.updateViewportMetrics(),this.scene=new L_,this.camera=new ei(40,window.innerWidth/window.innerHeight,.1,40),this.camera.position.set(0,0,4.6),this.stageGroup=new rr,this.productPivot=new rr,this.explosionGroup=new rr,this.productPivot.add(this.explosionGroup),this.stageGroup.add(this.productPivot),this.scene.add(this.stageGroup),this.beamMaterial=Py(this.accentPrimary),this.beamGeometry=new yi(8.5,.42,1,1),this.beamMesh=new vn(this.beamGeometry,this.beamMaterial),this.beamMesh.position.set(0,0,-.35),this.stageGroup.add(this.beamMesh),this.floorMaterial=Iy(this.accentPrimary,this.accentSecondary,this.floorBaseColor),this.floorGeometry=new yi(7.2,7.2,1,1),this.floorMesh=new vn(this.floorGeometry,this.floorMaterial),this.floorMesh.rotation.x=-Math.PI/2,this.floorMesh.position.set(0,-1.25,0),this.stageGroup.add(this.floorMesh),this.shockwaveMaterial=Dy(this.accentPrimary,this.accentSecondary),this.shockwaveGeometry=new yi(5.6,5.6,1,1),this.shockwaveMesh=new vn(this.shockwaveGeometry,this.shockwaveMaterial),this.shockwaveMesh.position.set(0,0,-.2),this.stageGroup.add(this.shockwaveMesh),this.particles=new Ly({isMobile:this.isMobile,primaryColor:this.accentPrimary,secondaryColor:this.accentSecondary}),this.stageGroup.add(this.particles.group),this.webglSupported=!0,this.fallbackEl&&(this.fallbackEl.hidden=!0),this.canvas.hidden=!1,this.onStatusChange({webgl:!0})}catch(t){this.webglSupported=!1,this.canvas.hidden=!0,this.fallbackEl&&(this.fallbackEl.hidden=!1),this.onStatusChange({webgl:!1,reason:(t==null?void 0:t.message)||"WebGL disabled"})}}updateViewportMetrics(){this.isMobile=window.matchMedia("(max-width: 768px)").matches;const t=window.innerWidth,e=Math.max(1,window.innerHeight);if(this.renderer){const i=this.isMobile?1.5:2;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,i)),this.renderer.setSize(t,e,!1)}this.camera&&(this.camera.aspect=t/e,this.camera.updateProjectionMatrix());const n=t/e;this.responsiveScale=n<.75?.72:n<1?.84:1}_bindEvents(){this._onResize=()=>this.updateViewportMetrics(),this._onPointerMove=t=>{const e=t.clientX/Math.max(1,window.innerWidth)*2-1,n=-(t.clientY/Math.max(1,window.innerHeight)*2-1);this.pointer.targetX=Math.max(-1,Math.min(1,e)),this.pointer.targetY=Math.max(-1,Math.min(1,n))},this._onTouchMove=t=>{if(!t.touches||!t.touches[0])return;const e=t.touches[0],n=e.clientX/Math.max(1,window.innerWidth)*2-1,i=-(e.clientY/Math.max(1,window.innerHeight)*2-1);this.pointer.targetX=Math.max(-1,Math.min(1,n)),this.pointer.targetY=Math.max(-1,Math.min(1,i))},window.addEventListener("resize",this._onResize,{passive:!0}),window.addEventListener("pointermove",this._onPointerMove,{passive:!0}),window.addEventListener("touchmove",this._onTouchMove,{passive:!0})}setThemeAndAccents({accentPrimary:t,accentSecondary:e,floorBaseColor:n}){if(this.accentPrimary=t||this.accentPrimary,this.accentSecondary=e||this.accentSecondary,this.floorBaseColor=n||this.floorBaseColor,!!this.webglSupported){this.beamMaterial.uniforms.uColor.value.set(this.accentPrimary),this.shockwaveMaterial.uniforms.uPrimary.value.set(this.accentPrimary),this.shockwaveMaterial.uniforms.uSecondary.value.set(this.accentSecondary),this.floorMaterial.uniforms.uPrimary.value.set(this.accentPrimary),this.floorMaterial.uniforms.uSecondary.value.set(this.accentSecondary),this.floorMaterial.uniforms.uFloorBase.value.set(this.floorBaseColor),this.particles.setAccentColors(this.accentPrimary,this.accentSecondary);for(const i of this.productMeshes)i.material.uniforms.uAccentPrimary.value.set(this.accentPrimary),i.material.uniforms.uAccentSecondary.value.set(this.accentSecondary);this.echoMeshes.forEach((i,r)=>{i.material.uniforms.uTint.value.set(r%2===0?this.accentPrimary:this.accentSecondary)})}}_disposeProductRig(){for(const t of this.productMeshes)this.explosionGroup.remove(t.mesh),t.geometry.dispose(),t.material.dispose();this.productMeshes=[];for(const t of this.echoMeshes)this.explosionGroup.remove(t.mesh),t.geometry.dispose(),t.material.dispose();this.echoMeshes=[];for(const t of this.islandMeshes)this.explosionGroup.remove(t.mesh),t.geometry.dispose(),t.material.dispose();this.islandMeshes=[];for(const t of this.textures)t.dispose();this.textures=[]}_makeCanvasTexture(t,{isColor:e=!1}={}){const n=new z_(t);return n.colorSpace=e?Tn:Oi,n.minFilter=si,n.magFilter=si,n.generateMipmaps=!1,n.needsUpdate=!0,this.textures.push(n),n}setProcessedProduct(t){if(this.processedAsset=t,this.fallbackEl){const g=this.fallbackEl.querySelector("img");g&&(g.src=t.previewDataUrl)}if(!this.webglSupported)return;this._disposeProductRig();const e=this._makeCanvasTexture(t.colorCanvas,{isColor:!0}),n=this._makeCanvasTexture(t.depthCanvas,{isColor:!1}),i=this._makeCanvasTexture(t.maskCanvas,{isColor:!1}),r=2.65;let a=r,o=r/Math.max(.25,t.aspectRatio);o>2.2&&(o=2.2,a=o*t.aspectRatio);const l=this.isMobile?48:88,c=Math.max(24,Math.round(l/Math.max(.4,t.aspectRatio))),u=new yi(a,o,l,c),f=Md({colorTexture:e,depthTexture:n,maskTexture:i,accentPrimary:this.accentPrimary,accentSecondary:this.accentSecondary}),_=new vn(u,f);if(this.explosionGroup.add(_),this.productMeshes.push({mesh:_,geometry:u,material:f}),t.segmentationMode==="isolated-islands"&&t.islands.length>=2){const g=[new it(-1.1,.65,.75),new it(1.15,.55,.55),new it(-.75,-.75,.45),new it(.85,-.6,.85),new it(0,.95,.95),new it(0,-.9,.6)];t.islands.forEach((m,p)=>{const d=this._makeCanvasTexture(m.canvas,{isColor:!0}),x=a*m.normWidth,S=o*m.normHeight,y=new yi(x,S,24,24),A=Md({colorTexture:d,depthTexture:n,maskTexture:i,accentPrimary:this.accentPrimary,accentSecondary:this.accentSecondary}),D=new vn(y,A),T=new it(m.offsetX*a,m.offsetY*o,.04*p);D.position.copy(T),D.visible=!1,this.explosionGroup.add(D),this.islandMeshes.push({mesh:D,geometry:y,material:A,basePos:T,explodeVec:g[p%g.length],rotVec:new it((p%2===0?1:-1)*.45,(p%3===0?-1:1)*.65,(p%2===0?-1:1)*.35)})})}[{strataMin:.55,strataMax:1,dir:new it(-.95,.55,.85),rot:new it(.18,-.32,.14),tint:this.accentPrimary},{strataMin:.4,strataMax:.9,dir:new it(.95,.45,.65),rot:new it(-.16,.34,-.16),tint:this.accentSecondary},{strataMin:.2,strataMax:.7,dir:new it(-.7,-.6,-.45),rot:new it(.22,.2,-.12),tint:this.accentPrimary},{strataMin:0,strataMax:.5,dir:new it(.75,-.5,-.65),rot:new it(-.2,-.22,.14),tint:this.accentSecondary}].forEach(g=>{const m=new yi(a,o,28,20),p=Ry({colorTexture:e,depthTexture:n,tintColor:g.tint});p.uniforms.uStrataMin.value=g.strataMin,p.uniforms.uStrataMax.value=g.strataMax;const d=new vn(m,p);this.explosionGroup.add(d),this.echoMeshes.push({mesh:d,geometry:m,material:p,dir:g.dir,rot:g.rot})}),this.floorMesh.position.y=-(o*.52)}_startLoop(){const t=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(t);const e=this.clock.getElapsedTime();this.pointer.x+=(this.pointer.targetX-this.pointer.x)*.08,this.pointer.y+=(this.pointer.targetY-this.pointer.y)*.08;const n=this.rigState,i=this.reducedMotion?.25:1;if(!this.webglSupported){this._updateFallbackDom(e,i);return}let r=n.camX,a=n.camY,o=n.camZ;n.orbitRadius>.05&&(r+=Math.sin(n.orbitYaw)*n.orbitRadius,o=Math.cos(n.orbitYaw)*n.orbitRadius,a+=Math.sin(n.orbitPitch)*n.orbitRadius*.62);const l=n.shakeAmp>.001?Math.sin(e*48)*n.shakeAmp*i:0,c=n.shakeAmp>.001?Math.cos(e*53)*n.shakeAmp*.75*i:0;this.camera.position.set(r+this.pointer.x*.14*i+l,a+this.pointer.y*.1*i+c,o),Math.abs(this.camera.fov-n.camFov)>.05&&(this.camera.fov=n.camFov,this.camera.updateProjectionMatrix()),this.camera.lookAt(n.camTargetX,n.camTargetY,n.camTargetZ);const u=Math.sin(e*1.45)*.032*i,f=Math.sin(e*.85)*.03*i;this.productPivot.position.set(n.prodX,n.prodY+u,n.prodZ),this.productPivot.rotation.set(n.prodRotX-this.pointer.y*.08*i,n.prodRotY+f+this.pointer.x*.11*i,n.prodRotZ);const _=n.prodScale*(this.responsiveScale||1);this.productPivot.scale.setScalar(_);const h=this.islandMeshes.length>=2&&n.explodeAmount>.04;for(const g of this.productMeshes){g.mesh.visible=!h;const m=g.material.uniforms;m.uTime.value=e,m.uDepthStrength.value=n.depthStrength,m.uStrataBurst.value=n.strataBurst,m.uImpactWave.value=n.impactWave,m.uShockDistort.value=n.shockDistort,m.uDarknessReveal.value=n.darknessReveal,m.uStudioExposure.value=n.studioExposure,m.uLightSweepPos.value=n.lightSweepPos,m.uLightSweepIntensity.value=n.lightSweepIntensity,m.uRimAngle.value=n.rimAngle+this.pointer.x*.35,m.uRimIntensity.value=n.rimIntensity,m.uLedPulse.value=n.ledPulse,m.uOpacity.value=n.prodOpacity}this.islandMeshes.length>=2&&this.islandMeshes.forEach(g=>{if(g.mesh.visible=h,!h)return;g.mesh.position.set(g.basePos.x+g.explodeVec.x*n.explodeAmount,g.basePos.y+g.explodeVec.y*n.explodeAmount,g.basePos.z+g.explodeVec.z*n.explodeAmount),g.mesh.rotation.set(g.rotVec.x*n.explodeAmount,g.rotVec.y*n.explodeAmount,g.rotVec.z*n.explodeAmount);const m=g.material.uniforms;m.uTime.value=e,m.uDarknessReveal.value=n.darknessReveal,m.uStudioExposure.value=n.studioExposure,m.uRimAngle.value=n.rimAngle,m.uRimIntensity.value=n.rimIntensity*1.25,m.uOpacity.value=n.prodOpacity}),this.echoMeshes.forEach((g,m)=>{const p=n.explodeAmount;if(g.mesh.visible=p>.005,!g.mesh.visible)return;const d=p*(this.isMobile?.8:1);g.mesh.position.set(g.dir.x*d,g.dir.y*d,g.dir.z*d-.06*(m+1)),g.mesh.rotation.set(g.rot.x*p,g.rot.y*p,g.rot.z*p),g.mesh.scale.setScalar(1+p*(.08+m*.035)),g.material.uniforms.uOpacity.value=Math.sin(Math.min(1,p)*Math.PI)*.62}),this.beamMaterial.uniforms.uTime.value=e,this.beamMaterial.uniforms.uProgress.value=n.beamProgress,this.beamMaterial.uniforms.uIntensity.value=n.beamIntensity,this.floorMaterial.uniforms.uTime.value=e,this.floorMaterial.uniforms.uOpacity.value=n.floorOpacity,this.floorMaterial.uniforms.uRimAngle.value=n.rimAngle,this.floorMesh.position.x=n.prodX,this.shockwaveMaterial.uniforms.uTime.value=e,this.shockwaveMaterial.uniforms.uProgress.value=n.shockProgress,this.shockwaveMaterial.uniforms.uIntensity.value=n.shockIntensity,this.shockwaveMesh.position.set(n.prodX,n.prodY,n.prodZ-.15),this.particles.burstAmount=n.burstAmount,this.particles.radialShock=n.radialShock,this.particles.streakIntensity=n.streakIntensity,this.particles.ambientOpacity=n.ambientOpacity,this.particles.update(e),this.renderer.render(this.scene,this.camera)};t()}_updateFallbackDom(t,e){if(!this.fallbackEl)return;const n=this.fallbackEl.querySelector(".fallback-product");if(!n)return;const i=this.rigState,r=i.prodX*90,a=(i.prodY+Math.sin(t*1.4)*.03)*-90,o=i.prodZ*80,l=(i.prodRotX*57.3-i.orbitPitch*22)*e,c=(i.prodRotY+i.orbitYaw*.65)*57.3*e,u=i.prodRotZ*57.3*e,f=i.prodScale*(1+i.explodeAmount*.18);n.style.opacity=String(Math.max(.05,i.darknessReveal*i.prodOpacity)),n.style.transform=`perspective(950px) translate3d(${r}px, ${a}px, ${o}px) rotateX(${l}deg) rotateY(${c}deg) rotateZ(${u}deg) scale(${f})`}dispose(){this.disposed=!0,this.rafId&&cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("touchmove",this._onTouchMove),this._disposeProductRig(),this.beamGeometry&&this.beamGeometry.dispose(),this.beamMaterial&&this.beamMaterial.dispose(),this.floorGeometry&&this.floorGeometry.dispose(),this.floorMaterial&&this.floorMaterial.dispose(),this.shockwaveGeometry&&this.shockwaveGeometry.dispose(),this.shockwaveMaterial&&this.shockwaveMaterial.dispose(),this.particles&&this.particles.dispose(),this.renderer&&this.renderer.dispose()}}function Li(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Gf(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var qn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ua={duration:.5,overwrite:!1,delay:0},$u,en,we,ai=1e8,ge=1/ai,pu=Math.PI*2,Oy=pu/4,Ny=0,Vf=Math.sqrt,Fy=Math.cos,ky=Math.sin,Je=function(t){return typeof t=="string"},Ie=function(t){return typeof t=="function"},Xi=function(t){return typeof t=="number"},Zu=function(t){return typeof t>"u"},Ti=function(t){return typeof t=="object"},Pn=function(t){return t!==!1},ju=function(){return typeof window<"u"},wo=function(t){return Ie(t)||Je(t)},Wf=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},cn=Array.isArray,By=/random\([^)]+\)/g,zy=/,\s*/g,Ed=/(?:-?\.?\d|\.)+/gi,Xf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Cs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,cc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Yf=/[+-]=-?[.\d]+/,Hy=/[^,'"\[\]\s]+/gi,Gy=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ce,vi,mu,Ku,$n={},ul={},qf,$f=function(t){return(ul=$s(t,$n))&&On},Ju=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Oa=function(t,e){return!e&&console.warn(t)},Zf=function(t,e){return t&&($n[t]=e)&&ul&&(ul[t]=e)||$n},Na=function(){return 0},Vy={suppressEvents:!0,isStart:!0,kill:!1},Zo={suppressEvents:!0,kill:!1},Wy={suppressEvents:!0},Qu={},dr=[],_u={},jf,Gn={},uc={},wd=30,jo=[],th="",eh=function(t){var e=t[0],n,i;if(Ti(e)||Ie(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=jo.length;i--&&!jo[i].targetTest(e););n=jo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new vp(t[i],n)))||t.splice(i,1);return t},Wr=function(t){return t._gsap||eh(oi(t))[0]._gsap},Kf=function(t,e,n){return(n=t[e])&&Ie(n)?t[e]():Zu(n)&&t.getAttribute&&t.getAttribute(e)||n},Dn=function(t,e){return(t=t.split(",")).forEach(e)||t},Oe=function(t){return Math.round(t*1e5)/1e5||0},Ae=function(t){return Math.round(t*1e7)/1e7||0},Us=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},Xy=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},hl=function(){var t=dr.length,e=dr.slice(0),n,i;for(_u={},dr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},nh=function(t){return!!(t._initted||t._startAt||t.add)},Jf=function(t,e,n,i){dr.length&&!en&&hl(),t.render(e,n,!!(en&&e<0&&nh(t))),dr.length&&!en&&hl()},Qf=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Hy).length<2?e:Je(t)?t.trim():t},tp=function(t){return t},Zn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Yy=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},$s=function(t,e){for(var n in e)t[n]=e[n];return t},Td=function s(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=Ti(e[n])?s(t[n]||(t[n]={}),e[n]):e[n]);return t},dl=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},Sa=function(t){var e=t.parent||Ce,n=t.keyframes?Yy(cn(t.keyframes)):Zn;if(Pn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},qy=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},ep=function(t,e,n,i,r){var a=t[i],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=a,e.parent=e._dp=t,e},wl=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=e._prev,a=e._next;r?r._next=a:t[n]===e&&(t[n]=a),a?a._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},vr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Xr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},$y=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},gu=function(t,e,n,i){return t._startAt&&(en?t._startAt.revert(Zo):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Zy=function s(t){return!t||t._ts&&s(t.parent)},Ad=function(t){return t._repeat?Zs(t._tTime,t=t.duration()+t._rDelay)*t:0},Zs=function(t,e){var n=Math.floor(t=Ae(t/e));return t&&n===t?n-1:n},fl=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Tl=function(t){return t._end=Ae(t._start+(t._tDur/Math.abs(t._ts||t._rts||ge)||0))},Al=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Ae(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Tl(t),n._dirty||Xr(n,t)),t},np=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=fl(t.rawTime(),e),(!e._dur||Ja(0,e.totalDuration(),n)-e._tTime>ge)&&e.render(n,!0)),Xr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ge}},bi=function(t,e,n,i){return e.parent&&vr(e),e._start=Ae((Xi(n)?n:!n&&pl(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==Ce?ti(t,n,e):t._time)+e._delay),e._end=Ae(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),ep(t,e,"_first","_last",t._sort?"_start":0),pl(e)||(t._recent=e),i||np(t,e),t._ts<0&&Al(t,t._tTime),t},ip=function(t,e){return($n.ScrollTrigger||Ju("scrollTrigger",e))&&$n.ScrollTrigger.create(e,t)},rp=function(t,e,n,i,r){if(rh(t,e,r),!t._initted)return 1;if(!n&&t._pt&&!en&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&jf!==Wn.frame)return dr.push(t),t._lazy=[r,i],1},jy=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},pl=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Ky=function(t,e,n,i){var r=t.ratio,a=e<0||!e&&(!t._start&&jy(t)&&!(!t._initted&&pl(t))||(t._ts<0||t._dp._ts<0)&&!pl(t))?0:1,o=t._rDelay,l=0,c,u,f;if(o&&t._repeat&&(l=Ja(0,t._tDur,e),u=Zs(l,o),t._yoyo&&u&1&&(a=1-a),u!==Zs(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||en||i||t._zTime===ge||!e&&t._zTime){if(!t._initted&&rp(t,e,i,n,l))return;for(f=t._zTime,t._zTime=e||(n?ge:0),n||(n=e&&!f),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&gu(t,e,n,!0),t._onUpdate&&!n&&Xn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Xn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&vr(t,1),!n&&!en&&(Xn(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Jy=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},js=function(t,e,n,i){var r=t._repeat,a=Ae(e)||0,o=t._tTime/t._tDur;return o&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Ae(a*(r+1)+t._rDelay*r):a,o>0&&!i&&Al(t,t._tTime=t._tDur*o),t.parent&&Tl(t),n||Xr(t.parent,t),t},Cd=function(t){return t instanceof An?Xr(t):js(t,t._dur)},Qy={_start:0,endTime:Na,totalDuration:Na},ti=function s(t,e,n){var i=t.labels,r=t._recent||Qy,a=t.duration()>=ai?r.endTime(!1):t._dur,o,l,c;return Je(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:n).totalDuration()/100:1)):o<0?(e in i||(i[e]=a),i[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&n&&(l=l/100*(cn(n)?n[0]:n).totalDuration()),o>1?s(t,e.substr(0,o-1),n)+l:a+l)):e==null?a:+e},ba=function(t,e,n){var i=Xi(e[1]),r=(i?2:1)+(t<2?0:1),a=e[r],o,l;if(i&&(a.duration=e[1]),a.parent=n,t){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Pn(l.vars.inherit)&&l.parent;a.immediateRender=Pn(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new He(e[0],a,e[r+1])},br=function(t,e){return t||t===0?e(t):e},Ja=function(t,e,n){return n<t?t:n>e?e:n},on=function(t,e){return!Je(t)||!(e=Gy.exec(t))?"":e[1]},tS=function(t,e,n){return br(n,function(i){return Ja(t,e,i)})},vu=[].slice,sp=function(t,e){return t&&Ti(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&Ti(t[0]))&&!t.nodeType&&t!==vi},eS=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var r;return Je(i)&&!e||sp(i,1)?(r=n).push.apply(r,oi(i)):n.push(i)})||n},oi=function(t,e,n){return we&&!e&&we.selector?we.selector(t):Je(t)&&!n&&(mu||!Ks())?vu.call((e||Ku).querySelectorAll(t),0):cn(t)?eS(t,n):sp(t)?vu.call(t,0):t?[t]:[]},xu=function(t){return t=oi(t)[0]||Oa("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return oi(e,n.querySelectorAll?n:n===t?Oa("Invalid scope")||Ku.createElement("div"):t)}},ap=function(t){return t.sort(function(){return .5-Math.random()})},op=function(t){if(Ie(t))return t;var e=Ti(t)?t:{each:t},n=Yr(e.ease),i=e.from||0,r=parseFloat(e.base)||0,a={},o=i>0&&i<1,l=isNaN(i)||o,c=e.axis,u=i,f=i;return Je(i)?u=f={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(u=i[0],f=i[1]),function(_,h,g){var m=(g||e).length,p=a[m],d,x,S,y,A,D,T,L,E;if(!p){if(E=e.grid==="auto"?0:(e.grid||[1,ai])[1],!E){for(T=-ai;T<(T=g[E++].getBoundingClientRect().left)&&E<m;);E<m&&E--}for(p=a[m]=[],d=l?Math.min(E,m)*u-.5:i%E,x=E===ai?0:l?m*f/E-.5:i/E|0,T=0,L=ai,D=0;D<m;D++)S=D%E-d,y=x-(D/E|0),p[D]=A=c?Math.abs(c==="y"?y:S):Vf(S*S+y*y),A>T&&(T=A),A<L&&(L=A);i==="random"&&ap(p),p.max=T-L,p.min=L,p.v=m=(parseFloat(e.amount)||parseFloat(e.each)*(E>m?m-1:c?c==="y"?m/E:E:Math.max(E,m/E))||0)*(i==="edges"?-1:1),p.b=m<0?r-m:r,p.u=on(e.amount||e.each)||0,n=n&&m<0?pS(n):n}return m=(p[_]-p.min)/p.max||0,Ae(p.b+(n?n(m):m)*p.v)+p.u}},yu=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=Ae(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(Xi(n)?0:on(n))}},lp=function(t,e){var n=cn(t),i,r;return!n&&Ti(t)&&(i=n=t.radius||ai,t.values?(t=oi(t.values),(r=!Xi(t[0]))&&(i*=i)):t=yu(t.increment)),br(e,n?Ie(t)?function(a){return r=t(a),Math.abs(r-a)<=i?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=ai,u=0,f=t.length,_,h;f--;)r?(_=t[f].x-o,h=t[f].y-l,_=_*_+h*h):_=Math.abs(t[f]-o),_<c&&(c=_,u=f);return u=!i||c<=i?t[u]:a,r||u===a||Xi(a)?u:u+on(a)}:yu(t))},cp=function(t,e,n,i){return br(cn(t)?!e:n===!0?!!(n=0):!i,function(){return cn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},nS=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(r,a){return a(r)},i)}},iS=function(t,e){return function(n){return t(parseFloat(n))+(e||on(n))}},rS=function(t,e,n){return hp(t,e,0,1,n)},up=function(t,e,n){return br(n,function(i){return t[~~e(i)]})},sS=function s(t,e,n){var i=e-t;return cn(t)?up(t,s(0,t.length),e):br(n,function(r){return(i+(r-t)%i)%i+t})},aS=function s(t,e,n){var i=e-t,r=i*2;return cn(t)?up(t,s(0,t.length-1),e):br(n,function(a){return a=(r+(a-t)%r)%r||0,t+(a>i?r-a:a)})},Fa=function(t){return t.replace(By,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(zy);return cp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},hp=function(t,e,n,i,r){var a=e-t,o=i-n;return br(r,function(l){return n+((l-t)/a*o||0)})},oS=function s(t,e,n,i){var r=isNaN(t+e)?0:function(h){return(1-h)*t+h*e};if(!r){var a=Je(t),o={},l,c,u,f,_;if(n===!0&&(i=1)&&(n=null),a)t={p:t},e={p:e};else if(cn(t)&&!cn(e)){for(u=[],f=t.length,_=f-2,c=1;c<f;c++)u.push(s(t[c-1],t[c]));f--,r=function(g){g*=f;var m=Math.min(_,~~g);return u[m](g-m)},n=e}else i||(t=$s(cn(t)?[]:{},t));if(!u){for(l in e)ih.call(o,t,l,"get",e[l]);r=function(g){return oh(g,o)||(a?t.p:t)}}}return br(n,r)},Rd=function(t,e,n){var i=t.labels,r=ai,a,o,l;for(a in i)o=i[a]-e,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Xn=function(t,e,n){var i=t.vars,r=i[e],a=we,o=t._ctx,l,c,u;if(r)return l=i[e+"Params"],c=i.callbackScope||t,n&&dr.length&&hl(),o&&(we=o),u=l?r.apply(c,l):r.call(c),we=a,u},pa=function(t){return vr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!en),t.progress()<1&&Xn(t,"onInterrupt"),t},Rs,dp=[],fp=function(t){if(t)if(t=!t.name&&t.default||t,ju()||t.headless){var e=t.name,n=Ie(t),i=e&&!n&&t.init?function(){this._props=[]}:t,r={init:Na,render:oh,add:ih,kill:ES,modifier:MS,rawVars:0},a={targetTest:0,get:0,getSetter:ah,aliases:{},register:0};if(Ks(),t!==i){if(Gn[e])return;Zn(i,Zn(dl(t,r),a)),$s(i.prototype,$s(r,dl(t,a))),Gn[i.prop=e]=i,t.targetTest&&(jo.push(i),Qu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Zf(e,i),t.register&&t.register(On,i,In)}else dp.push(t)},ye=255,ma={aqua:[0,ye,ye],lime:[0,ye,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ye],navy:[0,0,128],white:[ye,ye,ye],olive:[128,128,0],yellow:[ye,ye,0],orange:[ye,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ye,0,0],pink:[ye,192,203],cyan:[0,ye,ye],transparent:[ye,ye,ye,0]},hc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ye+.5|0},pp=function(t,e,n){var i=t?Xi(t)?[t>>16,t>>8&ye,t&ye]:0:ma.black,r,a,o,l,c,u,f,_,h,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ma[t])i=ma[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ye,i&ye,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ye,t&ye]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Ed),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,a=u<=.5?u*(c+1):u+c-u*c,r=u*2-a,i.length>3&&(i[3]*=1),i[0]=hc(l+1/3,r,a),i[1]=hc(l,r,a),i[2]=hc(l-1/3,r,a);else if(~t.indexOf("="))return i=t.match(Xf),n&&i.length<4&&(i[3]=1),i}else i=t.match(Ed)||ma.transparent;i=i.map(Number)}return e&&!g&&(r=i[0]/ye,a=i[1]/ye,o=i[2]/ye,f=Math.max(r,a,o),_=Math.min(r,a,o),u=(f+_)/2,f===_?l=c=0:(h=f-_,c=u>.5?h/(2-f-_):h/(f+_),l=f===r?(a-o)/h+(a<o?6:0):f===a?(o-r)/h+2:(r-a)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},mp=function(t){var e=[],n=[],i=-1;return t.split(fr).forEach(function(r){var a=r.match(Cs)||[];e.push.apply(e,a),n.push(i+=a.length+1)}),e.c=n,e},Pd=function(t,e,n){var i="",r=(t+i).match(fr),a=e?"hsla(":"rgba(",o=0,l,c,u,f;if(!r)return t;if(r=r.map(function(_){return(_=pp(_,e,1))&&a+(e?_[0]+","+_[1]+"%,"+_[2]+"%,"+_[3]:_.join(","))+")"}),n&&(u=mp(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(fr,"1").split(Cs),f=c.length-1;o<f;o++)i+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=t.split(fr),f=c.length-1;o<f;o++)i+=c[o]+r[o];return i+c[f]},fr=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ma)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),lS=/hsl[a]?\(/,_p=function(t){var e=t.join(" "),n;if(fr.lastIndex=0,fr.test(e))return n=lS.test(e),t[1]=Pd(t[1],n),t[0]=Pd(t[0],n,mp(t[1])),!0},ka,Wn=(function(){var s=Date.now,t=500,e=33,n=s(),i=n,r=1e3/240,a=r,o=[],l,c,u,f,_,h,g=function m(p){var d=s()-i,x=p===!0,S,y,A,D;if((d>t||d<0)&&(n+=d-e),i+=d,A=i-n,S=A-a,(S>0||x)&&(D=++f.frame,_=A-f.time*1e3,f.time=A=A/1e3,a+=S+(S>=r?0:r-S),y=1),x||(l=c(m)),y)for(h=0;h<o.length;h++)o[h](A,_,D,p)};return f={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return _/(1e3/(p||60))},wake:function(){qf&&(!mu&&ju()&&(vi=mu=window,Ku=vi.document||{},$n.gsap=On,(vi.gsapVersions||(vi.gsapVersions=[])).push(On.version),$f(ul||vi.GreenSockGlobals||!vi.gsap&&vi||{}),dp.forEach(fp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,a-f.time*1e3+1|0)},ka=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),ka=0,c=Na},lagSmoothing:function(p,d){t=p||1/0,e=Math.min(d||33,t)},fps:function(p){r=1e3/(p||240),a=f.time*1e3+r},add:function(p,d,x){var S=d?function(y,A,D,T){p(y,A,D,T),f.remove(S)}:p;return f.remove(p),o[x?"unshift":"push"](S),Ks(),S},remove:function(p,d){~(d=o.indexOf(p))&&o.splice(d,1)&&h>=d&&h--},_listeners:o},f})(),Ks=function(){return!ka&&Wn.wake()},oe={},cS=/^[\d.\-M][\d.\-,\s]/,uS=/["']/g,hS=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],r=1,a=n.length,o,l,c;r<a;r++)l=n[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[i]=isNaN(c)?c.replace(uS,"").trim():+c,i=l.substr(o+1).trim();return e},dS=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},fS=function(t){var e=(t+"").split("("),n=oe[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[hS(e[1])]:dS(t).split(",").map(Qf)):oe._CE&&cS.test(t)?oe._CE("",t):n},pS=function(t){return function(e){return 1-t(1-e)}},Yr=function(t,e){return t&&(Ie(t)?t:oe[t]||fS(t))||e},rs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:n,easeInOut:i},a;return Dn(t,function(o){oe[o]=$n[o]=r,oe[a=o.toLowerCase()]=n;for(var l in r)oe[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=oe[o+"."+l]=r[l]}),r},gp=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},dc=function s(t,e,n){var i=e>=1?e:1,r=(n||(t?.3:.45))/(e<1?e:1),a=r/pu*(Math.asin(1/i)||0),o=function(u){return u===1?1:i*Math.pow(2,-10*u)*ky((u-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:gp(o);return r=pu/r,l.config=function(c,u){return s(t,c,u)},l},fc=function s(t,e){e===void 0&&(e=1.70158);var n=function(a){return a?--a*a*((e+1)*a+e)+1:0},i=t==="out"?n:t==="in"?function(r){return 1-n(1-r)}:gp(n);return i.config=function(r){return s(t,r)},i};Dn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;rs(s+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});oe.Linear.easeNone=oe.none=oe.Linear.easeIn;rs("Elastic",dc("in"),dc("out"),dc());(function(s,t){var e=1/t,n=2*e,i=2.5*e,r=function(o){return o<e?s*o*o:o<n?s*Math.pow(o-1.5/t,2)+.75:o<i?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};rs("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);rs("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});rs("Circ",function(s){return-(Vf(1-s*s)-1)});rs("Sine",function(s){return s===1?1:-Fy(s*Oy)+1});rs("Back",fc("in"),fc("out"),fc());oe.SteppedEase=oe.steps=$n.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),r=e?1:0,a=1-ge;return function(o){return((i*Ja(0,a,o)|0)+r)*n}}};Ua.ease=oe["quad.out"];Dn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return th+=s+","+s+"Params,"});var vp=function(t,e){this.id=Ny++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Kf,this.set=e?e.getSetter:ah},Ba=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,js(this,+e.duration,1,1),this.data=e.data,we&&(this._ctx=we,we.data.push(this)),ka||Wn.wake()}var t=s.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,js(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Ks(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Al(this,n),!r._dp||r.parent||np(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&bi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ge||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Jf(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ad(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ad(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Zs(this._tTime,r)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-ge?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?fl(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-ge?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Ja(-Math.abs(this._delay),o,r),i!==!1),Tl(this),$y(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ks(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==ge,a;if(r)for(this._tTime-=ge,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=i+ge){r=!1;break}a=a._next}this.totalTime(i,r)}return this},t.startTime=function(n){if(arguments.length){this._start=Ae(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&bi(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Pn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?fl(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Wy);var i=en;return en=n,nh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),en=i,this},t.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Cd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Cd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(ti(this,n),Pn(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Pn(i)),this._dur||(this._zTime=-ge),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ge:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ge,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-ge)},t.eventCallback=function(n,i,r){var a=this.vars;return arguments.length>1?(i?(a[n]=i,r&&(a[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete a[n],this):a[n]},t.then=function(n){var i=this,r=i._prom;return new Promise(function(a){var o=Ie(n)?n:tp,l=function(){var u=i.then;i.then=null,r&&r(),Ie(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=u),a(o),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){pa(this)},s})();Zn(Ba.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ge,_prom:0,_ps:!1,_rts:1});var An=(function(s){Gf(t,s);function t(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Pn(n.sortChildren),Ce&&bi(n.parent||Ce,Li(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&ip(Li(r),n.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,a){return ba(0,arguments,this),this},e.from=function(i,r,a){return ba(1,arguments,this),this},e.fromTo=function(i,r,a,o){return ba(2,arguments,this),this},e.set=function(i,r,a){return r.duration=0,r.parent=this,Sa(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new He(i,r,ti(this,a),1),this},e.call=function(i,r,a){return bi(this,He.delayedCall(0,i,r),a)},e.staggerTo=function(i,r,a,o,l,c,u){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new He(i,a,ti(this,l)),this},e.staggerFrom=function(i,r,a,o,l,c,u){return a.runBackwards=1,Sa(a).immediateRender=Pn(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},e.staggerFromTo=function(i,r,a,o,l,c,u,f){return o.startAt=a,Sa(o).immediateRender=Pn(o.immediateRender),this.staggerTo(i,r,o,l,c,u,f)},e.render=function(i,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Ae(i),f=this._zTime<0!=i<0&&(this._initted||!c),_,h,g,m,p,d,x,S,y,A,D,T;if(this!==Ce&&u>l&&i>=0&&(u=l),u!==this._tTime||a||f){if(o!==this._time&&c&&(u+=this._time-o,i+=this._time-o),_=u,y=this._start,S=this._ts,d=!S,f&&(c||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(D=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,a);if(_=Ae(u%p),u===l?(m=this._repeat,_=c):(A=Ae(u/p),m=~~A,m&&m===A&&(_=c,m--),_>c&&(_=c)),A=Zs(this._tTime,p),!o&&this._tTime&&A!==m&&this._tTime-A*p-this._dur<=0&&(A=m),D&&m&1&&(_=c-_,T=1),m!==A&&!this._lock){var L=D&&A&1,E=L===(D&&m&1);if(m<A&&(L=!L),o=L?0:u%c?c:u,this._lock=1,this.render(o||(T?0:Ae(m*p)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&Xn(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,A=m),o&&o!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,E&&(this._lock=2,o=L?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!d)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=Jy(this,Ae(o),Ae(_)),x&&(u-=_-(_=x._start))),this._tTime=u,this._time=_,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&u&&c&&!r&&!A&&(Xn(this,"onStart"),this._tTime!==u))return this;if(_>=o&&i>=0)for(h=this._first;h;){if(g=h._next,(h._act||_>=h._start)&&h._ts&&x!==h){if(h.parent!==this)return this.render(i,r,a);if(h.render(h._ts>0?(_-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(_-h._start)*h._ts,r,a),_!==this._time||!this._ts&&!d){x=0,g&&(u+=this._zTime=-ge);break}}h=g}else{h=this._last;for(var w=i<0?i:_;h;){if(g=h._prev,(h._act||w<=h._end)&&h._ts&&x!==h){if(h.parent!==this)return this.render(i,r,a);if(h.render(h._ts>0?(w-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(w-h._start)*h._ts,r,a||en&&nh(h)),_!==this._time||!this._ts&&!d){x=0,g&&(u+=this._zTime=w?-ge:ge);break}}h=g}}if(x&&!r&&(this.pause(),x.render(_>=o?0:-ge)._zTime=_>=o?1:-1,this._ts))return this._start=y,Tl(this),this.render(i,r,a);this._onUpdate&&!r&&Xn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&vr(this,1),!r&&!(i<0&&!o)&&(u||o||!l)&&(Xn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var a=this;if(Xi(r)||(r=ti(this,r,i)),!(i instanceof Ba)){if(cn(i))return i.forEach(function(o){return a.add(o,r)}),this;if(Je(i))return this.addLabel(i,r);if(Ie(i))i=He.delayedCall(0,i);else return this}return this!==i?bi(this,i,r):this},e.getChildren=function(i,r,a,o){i===void 0&&(i=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-ai);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof He?r&&l.push(c):(a&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(i){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===i)return r[a]},e.remove=function(i){return Je(i)?this.removeLabel(i):Ie(i)?this.killTweensOf(i):(i.parent===this&&wl(this,i),i===this._recent&&(this._recent=this._last),Xr(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ae(Wn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=ti(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,a){var o=He.delayedCall(0,r||Na,a);return o.data="isPause",this._hasPause=1,bi(this,o,ti(this,i))},e.removePause=function(i){var r=this._first;for(i=ti(this,i);r;)r._start===i&&r.data==="isPause"&&vr(r),r=r._next},e.killTweensOf=function(i,r,a){for(var o=this.getTweensOf(i,a),l=o.length;l--;)sr!==o[l]&&o[l].kill(i,r);return this},e.getTweensOf=function(i,r){for(var a=[],o=oi(i),l=this._first,c=Xi(r),u;l;)l instanceof He?Xy(l._targets,o)&&(c?(!sr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(u=l.getTweensOf(o,r)).length&&a.push.apply(a,u),l=l._next;return a},e.tweenTo=function(i,r){r=r||{};var a=this,o=ti(a,i),l=r,c=l.startAt,u=l.onStart,f=l.onStartParams,_=l.immediateRender,h,g=He.to(a,Zn({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||ge,onStart:function(){if(a.pause(),!h){var p=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());g._dur!==p&&js(g,p,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,f||[])}},r));return _?g.render(0):g},e.tweenFromTo=function(i,r,a){return this.tweenTo(r,Zn({startAt:{time:ti(this,i)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),Rd(this,ti(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),Rd(this,ti(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ge)},e.shiftChildren=function(i,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(i=Ae(i);o;)o._start>=a&&(o._start+=i,o._end+=i),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=i);return Xr(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Xr(this)},e.totalDuration=function(i){var r=0,a=this,o=a._last,l=ai,c,u,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-i:i));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,bi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(r-=u,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=Ae(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;js(a,a===Ce&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(i){if(Ce._ts&&(Jf(Ce,fl(i,Ce)),jf=Wn.frame),Wn.frame>=wd){wd+=qn.autoSleep||120;var r=Ce._first;if((!r||!r._ts)&&qn.autoSleep&&Wn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Wn.sleep()}}},t})(Ba);Zn(An.prototype,{_lock:0,_hasPause:0,_forcing:0});var mS=function(t,e,n,i,r,a,o){var l=new In(this._pt,t,e,0,1,Mp,null,r),c=0,u=0,f,_,h,g,m,p,d,x;for(l.b=n,l.e=i,n+="",i+="",(d=~i.indexOf("random("))&&(i=Fa(i)),a&&(x=[n,i],a(x,t,e),n=x[0],i=x[1]),_=n.match(cc)||[];f=cc.exec(i);)g=f[0],m=i.substring(c,f.index),h?h=(h+1)%5:m.substr(-5)==="rgba("&&(h=1),g!==_[u++]&&(p=parseFloat(_[u-1])||0,l._pt={_next:l._pt,p:m||u===1?m:",",s:p,c:g.charAt(1)==="="?Us(p,g)-p:parseFloat(g)-p,m:h&&h<4?Math.round:0},c=cc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=o,(Yf.test(i)||d)&&(l.e=0),this._pt=l,l},ih=function(t,e,n,i,r,a,o,l,c,u){Ie(i)&&(i=i(r||0,t,a));var f=t[e],_=n!=="get"?n:Ie(f)?c?t[e.indexOf("set")||!Ie(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,h=Ie(f)?c?yS:Sp:sh,g;if(Je(i)&&(~i.indexOf("random(")&&(i=Fa(i)),i.charAt(1)==="="&&(g=Us(_,i)+(on(_)||0),(g||g===0)&&(i=g))),!u||_!==i||Su)return!isNaN(_*i)&&i!==""?(g=new In(this._pt,t,e,+_||0,i-(_||0),typeof f=="boolean"?bS:bp,0,h),c&&(g.fp=c),o&&g.modifier(o,this,t),this._pt=g):(!f&&!(e in t)&&Ju(e,i),mS.call(this,t,e,_,i,h,l||qn.stringFilter,c))},_S=function(t,e,n,i,r){if(Ie(t)&&(t=Ma(t,r,e,n,i)),!Ti(t)||t.style&&t.nodeType||cn(t)||Wf(t))return Je(t)?Ma(t,r,e,n,i):t;var a={},o;for(o in t)a[o]=Ma(t[o],r,e,n,i);return a},xp=function(t,e,n,i,r,a){var o,l,c,u;if(Gn[t]&&(o=new Gn[t]).init(r,o.rawVars?e[t]:_S(e[t],i,r,a,n),n,i,a)!==!1&&(n._pt=l=new In(n._pt,r,t,0,1,o.render,o,0,o.priority),n!==Rs))for(c=n._ptLookup[n._targets.indexOf(r)],u=o._props.length;u--;)c[o._props[u]]=l;return o},sr,Su,rh=function s(t,e,n){var i=t.vars,r=i.ease,a=i.startAt,o=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,f=i.yoyoEase,_=i.keyframes,h=i.autoRevert,g=t._dur,m=t._startAt,p=t._targets,d=t.parent,x=d&&d.data==="nested"?d.vars.targets:p,S=t._overwrite==="auto"&&!$u,y=t.timeline,A=i.easeReverse||f,D,T,L,E,w,N,R,O,b,k,Y,B,W;if(y&&(!_||!r)&&(r="none"),t._ease=Yr(r,Ua.ease),t._rEase=A&&(Yr(A)||t._ease),t._from=!y&&!!i.runBackwards,t._from&&(t.ratio=1),!y||_&&!i.stagger){if(O=p[0]?Wr(p[0]).harness:0,B=O&&i[O.prop],D=dl(i,Qu),m&&(m._zTime<0&&m.progress(1),e<0&&u&&o&&!h?m.render(-1,!0):m.revert(u&&g?Zo:Vy),m._lazy=0),a){if(vr(t._startAt=He.set(p,Zn({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!m&&Pn(l),startAt:null,delay:0,onUpdate:c&&function(){return Xn(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(en||!o&&!h)&&t._startAt.revert(Zo),o&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!m){if(e&&(o=!1),L=Zn({overwrite:!1,data:"isFromStart",lazy:o&&!m&&Pn(l),immediateRender:o,stagger:0,parent:d},D),B&&(L[O.prop]=B),vr(t._startAt=He.set(p,L)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(en?t._startAt.revert(Zo):t._startAt.render(-1,!0)),t._zTime=e,!o)s(t._startAt,ge,ge);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&Pn(l)||l&&!g,T=0;T<p.length;T++){if(w=p[T],R=w._gsap||eh(p)[T]._gsap,t._ptLookup[T]=k={},_u[R.id]&&dr.length&&hl(),Y=x===p?T:x.indexOf(w),O&&(b=new O).init(w,B||D,t,Y,x)!==!1&&(t._pt=E=new In(t._pt,w,b.name,0,1,b.render,b,0,b.priority),b._props.forEach(function(H){k[H]=E}),b.priority&&(N=1)),!O||B)for(L in D)Gn[L]&&(b=xp(L,D,t,Y,w,x))?b.priority&&(N=1):k[L]=E=ih.call(t,w,L,"get",D[L],Y,x,0,i.stringFilter);t._op&&t._op[T]&&t.kill(w,t._op[T]),S&&t._pt&&(sr=t,Ce.killTweensOf(w,k,t.globalTime(e)),W=!t.parent,sr=0),t._pt&&l&&(_u[R.id]=1)}N&&Ep(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!W,_&&e<=0&&y.render(ai,!0,!0)},gS=function(t,e,n,i,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,f,_,h;if(!c)for(c=t._ptCache[e]=[],_=t._ptLookup,h=t._targets.length;h--;){if(u=_[h][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Su=1,t.vars[e]="+=0",rh(t,o),Su=0,l?Oa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(i||i===0)&&!r?i:u.s+(i||0)+a*u.c,u.c=n-u.s,f.e&&(f.e=Oe(n)+on(f.e)),f.b&&(f.b=u.s+on(f.b))},vS=function(t,e){var n=t[0]?Wr(t[0]).harness:0,i=n&&n.aliases,r,a,o,l;if(!i)return e;r=$s({},e);for(a in i)if(a in r)for(l=i[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},xS=function(t,e,n,i){var r=e.ease||i||"power1.inOut",a,o;if(cn(e))o=n[t]||(n[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Ma=function(t,e,n,i,r){return Ie(t)?t.call(e,n,i,r):Je(t)&&~t.indexOf("random(")?Fa(t):t},ml=th+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",yp={};Dn(ml+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return yp[s]=1});ml=ml.split(",");var He=(function(s){Gf(t,s);function t(n,i,r,a){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=s.call(this,a?i:Sa(i))||this;var l=o.vars,c=l.duration,u=l.delay,f=l.immediateRender,_=l.stagger,h=l.overwrite,g=l.keyframes,m=l.defaults,p=l.scrollTrigger,d=i.parent||Ce,x=(cn(n)||Wf(n)?Xi(n[0]):"length"in i)?[n]:oi(n),S,y,A,D,T,L,E,w;if(o._targets=x.length?eh(x):Oa("GSAP target "+n+" not found. https://gsap.com",!qn.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,g||_||wo(c)||wo(u)){i=o.vars;var N=i.easeReverse||i.yoyoEase;if(S=o.timeline=new An({data:"nested",defaults:m||{},targets:d&&d.data==="nested"?d.vars.targets:x}),S.kill(),S.parent=S._dp=Li(o),S._start=0,_||wo(c)||wo(u)){if(D=x.length,E=_&&op(_),Ti(_))for(T in _)~ml.indexOf(T)&&(w||(w={}),w[T]=_[T]);for(y=0;y<D;y++)A=dl(i,yp),A.stagger=0,N&&(A.easeReverse=N),w&&$s(A,w),L=x[y],A.duration=+Ma(c,Li(o),y,L,x),A.delay=(+Ma(u,Li(o),y,L,x)||0)-o._delay,!_&&D===1&&A.delay&&(o._delay=u=A.delay,o._start+=u,A.delay=0),S.to(L,A,E?E(y,L,x):0),S._ease=oe.none;S.duration()?c=u=0:o.timeline=0}else if(g){Sa(Zn(S.vars.defaults,{ease:"none"})),S._ease=Yr(g.ease||i.ease||"none");var R=0,O,b,k;if(cn(g))g.forEach(function(Y){return S.to(x,Y,">")}),S.duration();else{A={};for(T in g)T==="ease"||T==="easeEach"||xS(T,g[T],A,g.easeEach);for(T in A)for(O=A[T].sort(function(Y,B){return Y.t-B.t}),R=0,y=0;y<O.length;y++)b=O[y],k={ease:b.e,duration:(b.t-(y?O[y-1].t:0))/100*c},k[T]=b.v,S.to(x,k,R),R+=k.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return h===!0&&!$u&&(sr=Li(o),Ce.killTweensOf(x),sr=0),bi(d,Li(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(f||!c&&!g&&o._start===Ae(d._time)&&Pn(f)&&Zy(Li(o))&&d.data!=="nested")&&(o._tTime=-ge,o.render(Math.max(0,-u)||0)),p&&ip(Li(o),p),o}var e=t.prototype;return e.render=function(i,r,a){var o=this._time,l=this._tDur,c=this._dur,u=i<0,f=i>l-ge&&!u?l:i<ge?0:i,_,h,g,m,p,d,x,S;if(!c)Ky(this,i,r,a);else if(f!==this._tTime||!i||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(_=f,S=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(m*100+i,r,a);if(_=Ae(f%m),f===l?(g=this._repeat,_=c):(p=Ae(f/m),g=~~p,g&&g===p?(_=c,g--):_>c&&(_=c)),d=this._yoyo&&g&1,d&&(_=c-_),p=Zs(this._tTime,m),_===o&&!a&&this._initted&&g===p)return this._tTime=f,this;g!==p&&this.vars.repeatRefresh&&!d&&!this._lock&&_!==m&&this._initted&&(this._lock=a=1,this.render(Ae(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(rp(this,u?i:_,a,r,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,r,a)}if(this._rEase){var y=_<o;if(y!==this._inv){var A=y?o:c-o;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=A?(y?-1:1)/A:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((_-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(_/c);if(this._from&&(this.ratio=x=1-x),this._tTime=f,this._time=_,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!r&&!p&&(Xn(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(x,h.d),h=h._next;S&&S.render(i<0?i:S._dur*S._ease(_/this._dur),r,a)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&gu(this,i,r,a),Xn(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&Xn(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&gu(this,i,!0,!0),(i||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&vr(this,1),!r&&!(u&&!o)&&(f||o||d)&&(Xn(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,a,o,l){ka||Wn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||rh(this,c),u=this._ease(c/this._dur),gS(this,i,r,a,o,u,c,l)?this.resetTo(i,r,a,o,1):(Al(this,0),this.parent||ep(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?pa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!en),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,sr&&sr.vars.overwrite!==!0)._first||pa(this),this.parent&&a!==this.timeline.totalDuration()&&js(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=i?oi(i):o,c=this._ptLookup,u=this._pt,f,_,h,g,m,p,d;if((!r||r==="all")&&qy(o,l))return r==="all"&&(this._pt=0),pa(this);for(f=this._op=this._op||[],r!=="all"&&(Je(r)&&(m={},Dn(r,function(x){return m[x]=1}),r=m),r=vS(o,r)),d=o.length;d--;)if(~l.indexOf(o[d])){_=c[d],r==="all"?(f[d]=r,g=_,h={}):(h=f[d]=f[d]||{},g=r);for(m in g)p=_&&_[m],p&&((!("kill"in p.d)||p.d.kill(m)===!0)&&wl(this,p,"_pt"),delete _[m]),h!=="all"&&(h[m]=1)}return this._initted&&!this._pt&&u&&pa(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return ba(1,arguments)},t.delayedCall=function(i,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(i,r,a){return ba(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,a){return Ce.killTweensOf(i,r,a)},t})(Ba);Zn(He.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Dn("staggerTo,staggerFrom,staggerFromTo",function(s){He[s]=function(){var t=new An,e=vu.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var sh=function(t,e,n){return t[e]=n},Sp=function(t,e,n){return t[e](n)},yS=function(t,e,n,i){return t[e](i.fp,n)},SS=function(t,e,n){return t.setAttribute(e,n)},ah=function(t,e){return Ie(t[e])?Sp:Zu(t[e])&&t.setAttribute?SS:sh},bp=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},bS=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Mp=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},oh=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},MS=function(t,e,n,i){for(var r=this._pt,a;r;)a=r._next,r.p===i&&r.modifier(t,e,n),r=a},ES=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?wl(this,e,"_pt"):e.dep||(n=1),e=i;return!n},wS=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Ep=function(t){for(var e=t._pt,n,i,r,a;e;){for(n=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:a)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:a=e,e=n}t._pt=r},In=(function(){function s(e,n,i,r,a,o,l,c,u){this.t=n,this.s=r,this.c=a,this.p=i,this.r=o||bp,this.d=l||this,this.set=c||sh,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=wS,this.m=n,this.mt=r,this.tween=i},s})();Dn(th+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Qu[s]=1});$n.TweenMax=$n.TweenLite=He;$n.TimelineLite=$n.TimelineMax=An;Ce=new An({sortChildren:!1,defaults:Ua,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});qn.stringFilter=_p;var qr=[],Ko={},TS=[],Dd=0,AS=0,pc=function(t){return(Ko[t]||TS).map(function(e){return e()})},za=function(){var t=Date.now(),e=[];t-Dd>2&&(pc("matchMediaInit"),qr.forEach(function(n){var i=n.queries,r=n.conditions,a,o,l,c;for(o in i)a=vi.matchMedia(i[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(n.revert(),l&&e.push(n))}),pc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Dd=t,pc("matchMedia"))},wp=(function(){function s(e,n){this.selector=n&&xu(n),this.data=[],this._r=[],this.isReverted=!1,this.id=AS++,e&&this.add(e)}var t=s.prototype;return t.add=function(n,i,r){Ie(n)&&(r=i,i=n,n=Ie);var a=this,o=function(){var c=we,u=a.selector,f;return c&&c!==a&&c.data.push(a),r&&(a.selector=xu(r)),we=a,f=i.apply(a,arguments),Ie(f)&&a._r.push(f),we=c,a.selector=u,a.isReverted=!1,f};return a.last=o,n===Ie?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},t.ignore=function(n){var i=we;we=null,n(this),we=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof He&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof An?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof He)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i){for(var a=qr.length;a--;)qr[a].id===this.id&&qr.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(za):o.removeEventListener("change",za)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},s})(),CS=(function(){function s(e){this.contexts=[],this.scope=e,we&&we.data.push(this)}var t=s.prototype;return t.add=function(n,i,r){Ti(n)||(n={matches:n});var a=new wp(0,r||this.scope),o=a.conditions={},l,c,u;we&&!a.selector&&(a.selector=we.selector),this.contexts.push(a),i=a.add("onMatch",i),a.queries=n;for(c in n)c==="all"?u=1:(l=vi.matchMedia(n[c]),l&&(qr.indexOf(a)<0&&qr.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(za):l.addEventListener("change",za),(a._mqs||(a._mqs=[])).push(l)));return u&&i(a,function(f){return a.add(null,f)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),_l={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return fp(i)})},timeline:function(t){return new An(t)},getTweensOf:function(t,e){return Ce.getTweensOf(t,e)},getProperty:function(t,e,n,i){Je(t)&&(t=oi(t)[0]);var r=Wr(t||{}).get,a=n?tp:Qf;return n==="native"&&(n=""),t&&(e?a((Gn[e]&&Gn[e].get||r)(t,e,n,i)):function(o,l,c){return a((Gn[o]&&Gn[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,n){if(t=oi(t),t.length>1){var i=t.map(function(u){return On.quickSetter(u,e,n)}),r=i.length;return function(u){for(var f=r;f--;)i[f](u)}}t=t[0]||{};var a=Gn[e],o=Wr(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(u){var f=new a;Rs._pt=0,f.init(t,n?u+n:u,Rs,0,[t]),f.render(1,f),Rs._pt&&oh(1,Rs)}:o.set(t,l);return a?c:function(u){return c(t,l,n?u+n:u,o,1)}},quickTo:function(t,e,n){var i,r=On.to(t,Zn((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),a=function(l,c,u){return r.resetTo(e,l,c,u)};return a.tween=r,a},isTweening:function(t){return Ce.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Yr(t.ease,Ua.ease)),Td(Ua,t||{})},config:function(t){return Td(qn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,r=t.defaults,a=t.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!Gn[o]&&!$n[o]&&Oa(e+" effect requires "+o+" plugin.")}),uc[e]=function(o,l,c){return n(oi(o),Zn(l||{},r),c)},a&&(An.prototype[e]=function(o,l,c){return this.add(uc[e](o,Ti(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){oe[t]=Yr(e)},parseEase:function(t,e){return arguments.length?Yr(t,e):oe},getById:function(t){return Ce.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new An(t),i,r;for(n.smoothChildTiming=Pn(t.smoothChildTiming),Ce.remove(n),n._dp=0,n._time=n._tTime=Ce._time,i=Ce._first;i;)r=i._next,(e||!(!i._dur&&i instanceof He&&i.vars.onComplete===i._targets[0]))&&bi(n,i,i._start-i._delay),i=r;return bi(Ce,n,0),n},context:function(t,e){return t?new wp(t,e):we},matchMedia:function(t){return new CS(t)},matchMediaRefresh:function(){return qr.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||za()},addEventListener:function(t,e){var n=Ko[t]||(Ko[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ko[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:sS,wrapYoyo:aS,distribute:op,random:cp,snap:lp,normalize:rS,getUnit:on,clamp:tS,splitColor:pp,toArray:oi,selector:xu,mapRange:hp,pipe:nS,unitize:iS,interpolate:oS,shuffle:ap},install:$f,effects:uc,ticker:Wn,updateRoot:An.updateRoot,plugins:Gn,globalTimeline:Ce,core:{PropTween:In,globals:Zf,Tween:He,Timeline:An,Animation:Ba,getCache:Wr,_removeLinkedListItem:wl,reverting:function(){return en},context:function(t){return t&&we&&(we.data.push(t),t._ctx=we),we},suppressOverwrites:function(t){return $u=t}}};Dn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return _l[s]=He[s]});Wn.add(An.updateRoot);Rs=_l.to({},{duration:0});var RS=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},PS=function(t,e){var n=t._targets,i,r,a;for(i in e)for(r=n.length;r--;)a=t._ptLookup[r][i],a&&(a=a.d)&&(a._pt&&(a=RS(a,i)),a&&a.modifier&&a.modifier(e[i],t,n[r],i))},mc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(o){var l,c;if(Je(r)&&(l={},Dn(r,function(u){return l[u]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}PS(o,r)}}}},On=_l.registerPlugin({name:"attr",init:function(t,e,n,i,r){var a,o,l;this.tween=n;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],i,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var n=e._pt;n;)en?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},mc("roundProps",yu),mc("modifiers"),mc("snap",lp))||_l;He.version=An.version=On.version="3.15.1";qf=1;ju()&&Ks();oe.Power0;oe.Power1;oe.Power2;oe.Power3;oe.Power4;oe.Linear;oe.Quad;oe.Cubic;oe.Quart;oe.Quint;oe.Strong;oe.Elastic;oe.Back;oe.SteppedEase;oe.Bounce;oe.Sine;oe.Expo;oe.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Id,ar,Os,lh,Gr,Ld,ch,DS=function(){return typeof window<"u"},Yi={},Or=180/Math.PI,Ns=Math.PI/180,ys=Math.atan2,Ud=1e8,uh=/([A-Z])/g,IS=/(left|right|width|margin|padding|x)/i,LS=/[\s,\(]\S/,Mi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},bu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},US=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},OS=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},NS=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},FS=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Tp=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Ap=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},kS=function(t,e,n){return t.style[e]=n},BS=function(t,e,n){return t.style.setProperty(e,n)},zS=function(t,e,n){return t._gsap[e]=n},HS=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},GS=function(t,e,n,i,r){var a=t._gsap;a.scaleX=a.scaleY=n,a.renderTransform(r,a)},VS=function(t,e,n,i,r){var a=t._gsap;a[e]=n,a.renderTransform(r,a)},Re="transform",Ln=Re+"Origin",WS=function s(t,e){var n=this,i=this.target,r=i.style,a=i._gsap;if(t in Yi&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Mi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return n.tfm[o]=Ui(i,o)}):this.tfm[t]=a.x?a[t]:Ui(i,t),t===Ln&&(this.tfm.zOrigin=a.zOrigin);else return Mi.transform.split(",").forEach(function(o){return s.call(n,o,e)});if(this.props.indexOf(Re)>=0)return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ln,e,"")),t=Re}(r||e)&&this.props.push(t,e,r[t])},Cp=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},XS=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?n[t[r]]=t[r+2]:n.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(uh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)i[a]=this.tfm[a];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=ch(),(!r||!r.isStart)&&!n[Re]&&(Cp(n),i.zOrigin&&n[Ln]&&(n[Ln]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Rp=function(t,e){var n={target:t,props:[],revert:XS,save:WS};return t._gsap||On.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},Pp,Mu=function(t,e){var n=ar.createElementNS?ar.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ar.createElement(t);return n&&n.style?n:ar.createElement(t)},Yn=function s(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(uh,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&s(t,Js(e)||e,1)||""},Od="O,Moz,ms,Ms,Webkit".split(","),Js=function(t,e,n){var i=e||Gr,r=i.style,a=5;if(t in r&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(Od[a]+t in r););return a<0?null:(a===3?"ms":a>=0?Od[a]:"")+t},Eu=function(){DS()&&window.document&&(Id=window,ar=Id.document,Os=ar.documentElement,Gr=Mu("div")||{style:{}},Mu("div"),Re=Js(Re),Ln=Re+"Origin",Gr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Pp=!!Js("perspective"),ch=On.core.reverting,lh=1)},Nd=function(t){var e=t.ownerSVGElement,n=Mu("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Os.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Os.removeChild(n),r},Fd=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},Dp=function(t){var e,n;try{e=t.getBBox()}catch{e=Nd(t),n=1}return e&&(e.width||e.height)||n||(e=Nd(t)),e&&!e.width&&!e.x&&!e.y?{x:+Fd(t,["x","cx","x1"])||0,y:+Fd(t,["y","cy","y1"])||0,width:0,height:0}:e},Ip=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Dp(t))},xr=function(t,e){if(e){var n=t.style,i;e in Yi&&e!==Ln&&(e=Re),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(uh,"-$1").toLowerCase())):n.removeAttribute(e)}},or=function(t,e,n,i,r,a){var o=new In(t._pt,e,n,0,1,a?Ap:Tp);return t._pt=o,o.b=i,o.e=r,t._props.push(n),o},kd={deg:1,rad:1,turn:1},YS={grid:1,flex:1},yr=function s(t,e,n,i){var r=parseFloat(n)||0,a=(n+"").trim().substr((r+"").length)||"px",o=Gr.style,l=IS.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,_=i==="px",h=i==="%",g,m,p,d;if(i===a||!r||kd[i]||kd[a])return r;if(a!=="px"&&!_&&(r=s(t,e,n,"px")),d=t.getCTM&&Ip(t),(h||a==="%")&&(Yi[e]||~e.indexOf("adius")))return g=d?t.getBBox()[l?"width":"height"]:t[u],Oe(h?r/g*f:r/100*g);if(o[l?"width":"height"]=f+(_?a:i),m=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,d&&(m=(t.ownerSVGElement||{}).parentNode),(!m||m===ar||!m.appendChild)&&(m=ar.body),p=m._gsap,p&&h&&p.width&&l&&p.time===Wn.time&&!p.uncache)return Oe(r/p.width*f);if(h&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=f+i,g=t[u],x?t.style[e]=x:xr(t,e)}else(h||a==="%")&&!YS[Yn(m,"display")]&&(o.position=Yn(t,"position")),m===t&&(o.position="static"),m.appendChild(Gr),g=Gr[u],m.removeChild(Gr),o.position="absolute";return l&&h&&(p=Wr(m),p.time=Wn.time,p.width=m[u]),Oe(_?g*r/f:g&&r?f/g*r:0)},Ui=function(t,e,n,i){var r;return lh||Eu(),e in Mi&&e!=="transform"&&(e=Mi[e],~e.indexOf(",")&&(e=e.split(",")[0])),Yi[e]&&e!=="transform"?(r=Ga(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:vl(Yn(t,Ln))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=gl[e]&&gl[e](t,e,n)||Yn(t,e)||Kf(t,e)||(e==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?yr(t,e,r,n)+n:r},qS=function(t,e,n,i){if(!n||n==="none"){var r=Js(e,t,1),a=r&&Yn(t,r,1);a&&a!==n?(e=r,n=a):e==="borderColor"&&(n=Yn(t,"borderTopColor"))}var o=new In(this._pt,t.style,e,0,1,Mp),l=0,c=0,u,f,_,h,g,m,p,d,x,S,y,A;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Yn(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=t.style[e],t.style[e]=i,i=Yn(t,e)||i,m?t.style[e]=m:xr(t,e)),u=[n,i],_p(u),n=u[0],i=u[1],_=n.match(Cs)||[],A=i.match(Cs)||[],A.length){for(;f=Cs.exec(i);)p=f[0],x=i.substring(l,f.index),g?g=(g+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(g=1),p!==(m=_[c++]||"")&&(h=parseFloat(m)||0,y=m.substr((h+"").length),p.charAt(1)==="="&&(p=Us(h,p)+y),d=parseFloat(p),S=p.substr((d+"").length),l=Cs.lastIndex-S.length,S||(S=S||qn.units[e]||y,l===i.length&&(i+=S,o.e+=S)),y!==S&&(h=yr(t,e,m,S)||0),o._pt={_next:o._pt,p:x||c===1?x:",",s:h,c:d-h,m:g&&g<4||e==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=e==="display"&&i==="none"?Ap:Tp;return Yf.test(i)&&(o.e=0),this._pt=o,o},Bd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},$S=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=Bd[n]||n,e[1]=Bd[i]||i,e.join(" ")},ZS=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,r=e.u,a=n._gsap,o,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Yi[o]&&(l=1,o=o==="transformOrigin"?Ln:Re),xr(n,o);l&&(xr(n,Re),a&&(a.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ga(n,1),a.uncache=1,Cp(i)))}},gl={clearProps:function(t,e,n,i,r){if(r.data!=="isFromStart"){var a=t._pt=new In(t._pt,e,n,0,0,ZS);return a.u=i,a.pr=-10,a.tween=r,t._props.push(n),1}}},Ha=[1,0,0,1,0,0],Lp={},Up=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},zd=function(t){var e=Yn(t,Re);return Up(e)?Ha:e.substr(7).match(Xf).map(Oe)},hh=function(t,e){var n=t._gsap||Wr(t),i=t.style,r=zd(t),a,o,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ha:r):(r===Ha&&!t.offsetParent&&t!==Os&&!n.svg&&(l=i.display,i.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Os.appendChild(t)),r=zd(t),l?i.display=l:xr(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Os.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},wu=function(t,e,n,i,r,a){var o=t._gsap,l=r||hh(t,!0),c=o.xOrigin||0,u=o.yOrigin||0,f=o.xOffset||0,_=o.yOffset||0,h=l[0],g=l[1],m=l[2],p=l[3],d=l[4],x=l[5],S=e.split(" "),y=parseFloat(S[0])||0,A=parseFloat(S[1])||0,D,T,L,E;n?l!==Ha&&(T=h*p-g*m)&&(L=y*(p/T)+A*(-m/T)+(m*x-p*d)/T,E=y*(-g/T)+A*(h/T)-(h*x-g*d)/T,y=L,A=E):(D=Dp(t),y=D.x+(~S[0].indexOf("%")?y/100*D.width:y),A=D.y+(~(S[1]||S[0]).indexOf("%")?A/100*D.height:A)),i||i!==!1&&o.smooth?(d=y-c,x=A-u,o.xOffset=f+(d*h+x*m)-d,o.yOffset=_+(d*g+x*p)-x):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=A,o.smooth=!!i,o.origin=e,o.originIsAbsolute=!!n,t.style[Ln]="0px 0px",a&&(or(a,o,"xOrigin",c,y),or(a,o,"yOrigin",u,A),or(a,o,"xOffset",f,o.xOffset),or(a,o,"yOffset",_,o.yOffset)),t.setAttribute("data-svg-origin",y+" "+A)},Ga=function(t,e){var n=t._gsap||new vp(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,r=n.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Yn(t,Ln)||"0",u,f,_,h,g,m,p,d,x,S,y,A,D,T,L,E,w,N,R,O,b,k,Y,B,W,H,F,V,Z,_t,q,tt;return u=f=_=m=p=d=x=S=y=0,h=g=1,n.svg=!!(t.getCTM&&Ip(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[Re]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Re]!=="none"?l[Re]:"")),i.scale=i.rotate=i.translate="none"),T=hh(t,n.svg),n.svg&&(n.uncache?(W=t.getBBox(),c=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",B=""):B=!e&&t.getAttribute("data-svg-origin"),wu(t,B||c,!!B||n.originIsAbsolute,n.smooth!==!1,T)),A=n.xOrigin||0,D=n.yOrigin||0,T!==Ha&&(N=T[0],R=T[1],O=T[2],b=T[3],u=k=T[4],f=Y=T[5],T.length===6?(h=Math.sqrt(N*N+R*R),g=Math.sqrt(b*b+O*O),m=N||R?ys(R,N)*Or:0,x=O||b?ys(O,b)*Or+m:0,x&&(g*=Math.abs(Math.cos(x*Ns))),n.svg&&(u-=A-(A*N+D*O),f-=D-(A*R+D*b))):(tt=T[6],_t=T[7],F=T[8],V=T[9],Z=T[10],q=T[11],u=T[12],f=T[13],_=T[14],L=ys(tt,Z),p=L*Or,L&&(E=Math.cos(-L),w=Math.sin(-L),B=k*E+F*w,W=Y*E+V*w,H=tt*E+Z*w,F=k*-w+F*E,V=Y*-w+V*E,Z=tt*-w+Z*E,q=_t*-w+q*E,k=B,Y=W,tt=H),L=ys(-O,Z),d=L*Or,L&&(E=Math.cos(-L),w=Math.sin(-L),B=N*E-F*w,W=R*E-V*w,H=O*E-Z*w,q=b*w+q*E,N=B,R=W,O=H),L=ys(R,N),m=L*Or,L&&(E=Math.cos(L),w=Math.sin(L),B=N*E+R*w,W=k*E+Y*w,R=R*E-N*w,Y=Y*E-k*w,N=B,k=W),p&&Math.abs(p)+Math.abs(m)>359.9&&(p=m=0,d=180-d),h=Oe(Math.sqrt(N*N+R*R+O*O)),g=Oe(Math.sqrt(Y*Y+tt*tt)),L=ys(k,Y),x=Math.abs(L)>2e-4?L*Or:0,y=q?1/(q<0?-q:q):0),n.svg&&(B=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Up(Yn(t,Re)),B&&t.setAttribute("transform",B))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(h*=-1,x+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+a,n.y=f-((n.yPercent=f&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+a,n.z=_+a,n.scaleX=Oe(h),n.scaleY=Oe(g),n.rotation=Oe(m)+o,n.rotationX=Oe(p)+o,n.rotationY=Oe(d)+o,n.skewX=x+o,n.skewY=S+o,n.transformPerspective=y+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Ln]=vl(c)),n.xOffset=n.yOffset=0,n.force3D=qn.force3D,n.renderTransform=n.svg?KS:Pp?Op:jS,n.uncache=0,n},vl=function(t){return(t=t.split(" "))[0]+" "+t[1]},_c=function(t,e,n){var i=on(e);return Oe(parseFloat(e)+parseFloat(yr(t,"x",n+"px",i)))+i},jS=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Op(t,e)},Pr="0deg",ua="0px",Dr=") ",Op=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,_=n.skewX,h=n.skewY,g=n.scaleX,m=n.scaleY,p=n.transformPerspective,d=n.force3D,x=n.target,S=n.zOrigin,y="",A=d==="auto"&&t&&t!==1||d===!0;if(S&&(f!==Pr||u!==Pr)){var D=parseFloat(u)*Ns,T=Math.sin(D),L=Math.cos(D),E;D=parseFloat(f)*Ns,E=Math.cos(D),a=_c(x,a,T*E*-S),o=_c(x,o,-Math.sin(D)*-S),l=_c(x,l,L*E*-S+S)}p!==ua&&(y+="perspective("+p+Dr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(A||a!==ua||o!==ua||l!==ua)&&(y+=l!==ua||A?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Dr),c!==Pr&&(y+="rotate("+c+Dr),u!==Pr&&(y+="rotateY("+u+Dr),f!==Pr&&(y+="rotateX("+f+Dr),(_!==Pr||h!==Pr)&&(y+="skew("+_+", "+h+Dr),(g!==1||m!==1)&&(y+="scale("+g+", "+m+Dr),x.style[Re]=y||"translate(0, 0)"},KS=function(t,e){var n=e||this,i=n.xPercent,r=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,_=n.scaleY,h=n.target,g=n.xOrigin,m=n.yOrigin,p=n.xOffset,d=n.yOffset,x=n.forceCSS,S=parseFloat(a),y=parseFloat(o),A,D,T,L,E;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ns,c*=Ns,A=Math.cos(l)*f,D=Math.sin(l)*f,T=Math.sin(l-c)*-_,L=Math.cos(l-c)*_,c&&(u*=Ns,E=Math.tan(c-u),E=Math.sqrt(1+E*E),T*=E,L*=E,u&&(E=Math.tan(u),E=Math.sqrt(1+E*E),A*=E,D*=E)),A=Oe(A),D=Oe(D),T=Oe(T),L=Oe(L)):(A=f,L=_,D=T=0),(S&&!~(a+"").indexOf("px")||y&&!~(o+"").indexOf("px"))&&(S=yr(h,"x",a,"px"),y=yr(h,"y",o,"px")),(g||m||p||d)&&(S=Oe(S+g-(g*A+m*T)+p),y=Oe(y+m-(g*D+m*L)+d)),(i||r)&&(E=h.getBBox(),S=Oe(S+i/100*E.width),y=Oe(y+r/100*E.height)),E="matrix("+A+","+D+","+T+","+L+","+S+","+y+")",h.setAttribute("transform",E),x&&(h.style[Re]=E)},JS=function(t,e,n,i,r){var a=360,o=Je(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Or:1),c=l-i,u=i+c+"deg",f,_;return o&&(f=r.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),f==="cw"&&c<0?c=(c+a*Ud)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*Ud)%a-~~(c/a)*a)),t._pt=_=new In(t._pt,e,n,i,c,US),_.e=u,_.u="deg",t._props.push(n),_},Hd=function(t,e){for(var n in e)t[n]=e[n];return t},QS=function(t,e,n){var i=Hd({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,f,_,h,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Re]=e,o=Ga(n,1),xr(n,Re),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Re],a[Re]=e,o=Ga(n,1),a[Re]=c);for(l in Yi)c=i[l],u=o[l],c!==u&&r.indexOf(l)<0&&(h=on(c),g=on(u),f=h!==g?yr(n,l,c,g):parseFloat(c),_=parseFloat(u),t._pt=new In(t._pt,o,l,f,_-f,bu),t._pt.u=g||0,t._props.push(l));Hd(o,i)};Dn("padding,margin,Width,Radius",function(s,t){var e="Top",n="Right",i="Bottom",r="Left",a=(t<3?[e,n,i,r]:[e+r,e+n,i+n,i+r]).map(function(o){return t<2?s+o:"border"+o+s});gl[t>1?"border"+s:s]=function(o,l,c,u,f){var _,h;if(arguments.length<4)return _=a.map(function(g){return Ui(o,g,c)}),h=_.join(" "),h.split(_[0]).length===5?_[0]:h;_=(u+"").split(" "),h={},a.forEach(function(g,m){return h[g]=_[m]=_[m]||_[(m-1)/2|0]}),o.init(l,h,f)}});var Np={name:"css",register:Eu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,r){var a=this._props,o=t.style,l=n.vars.startAt,c,u,f,_,h,g,m,p,d,x,S,y,A,D,T,L,E;lh||Eu(),this.styles=this.styles||Rp(t),L=this.styles.props,this.tween=n;for(m in e)if(m!=="autoRound"&&(u=e[m],!(Gn[m]&&xp(m,e,n,i,t,r)))){if(h=typeof u,g=gl[m],h==="function"&&(u=u.call(n,i,t,r),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Fa(u)),g)g(this,t,m,u,n)&&(T=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(m)+"").trim(),u+="",fr.lastIndex=0,fr.test(c)||(p=on(c),d=on(u),d?p!==d&&(c=yr(t,m,c,d)+d):p&&(u+=p)),this.add(o,"setProperty",c,u,i,r,0,0,m),a.push(m),L.push(m,0,o[m]);else if(h!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,t,r):l[m],Je(c)&&~c.indexOf("random(")&&(c=Fa(c)),on(c+"")||c==="auto"||(c+=qn.units[m]||on(Ui(t,m))||""),(c+"").charAt(1)==="="&&(c=Ui(t,m))):c=Ui(t,m),_=parseFloat(c),x=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),f=parseFloat(u),m in Mi&&(m==="autoAlpha"&&(_===1&&Ui(t,"visibility")==="hidden"&&f&&(_=0),L.push("visibility",0,o.visibility),or(this,o,"visibility",_?"inherit":"hidden",f?"inherit":"hidden",!f)),m!=="scale"&&m!=="transform"&&(m=Mi[m],~m.indexOf(",")&&(m=m.split(",")[0]))),S=m in Yi,S){if(this.styles.save(m),E=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=Yn(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=u,u=Yn(t,"perspective"),w?t.style.perspective=w:xr(t,"perspective")}f=parseFloat(u)}if(y||(A=t._gsap,A.renderTransform&&!e.parseTransform||Ga(t,e.parseTransform),D=e.smoothOrigin!==!1&&A.smooth,y=this._pt=new In(this._pt,o,Re,0,1,A.renderTransform,A,0,-1),y.dep=1),m==="scale")this._pt=new In(this._pt,A,"scaleY",A.scaleY,(x?Us(A.scaleY,x+f):f)-A.scaleY||0,bu),this._pt.u=0,a.push("scaleY",m),m+="X";else if(m==="transformOrigin"){L.push(Ln,0,o[Ln]),u=$S(u),A.svg?wu(t,u,0,D,0,this):(d=parseFloat(u.split(" ")[2])||0,d!==A.zOrigin&&or(this,A,"zOrigin",A.zOrigin,d),or(this,o,m,vl(c),vl(u)));continue}else if(m==="svgOrigin"){wu(t,u,1,D,0,this);continue}else if(m in Lp){JS(this,A,m,_,x?Us(_,x+u):u);continue}else if(m==="smoothOrigin"){or(this,A,"smooth",A.smooth,u);continue}else if(m==="force3D"){A[m]=u;continue}else if(m==="transform"){QS(this,u,t);continue}}else m in o||(m=Js(m)||m);if(S||(f||f===0)&&(_||_===0)&&!LS.test(u)&&m in o)p=(c+"").substr((_+"").length),f||(f=0),d=on(u)||(m in qn.units?qn.units[m]:p),p!==d&&(_=yr(t,m,c,d)),this._pt=new In(this._pt,S?A:o,m,_,(x?Us(_,x+f):f)-_,!S&&(d==="px"||m==="zIndex")&&e.autoRound!==!1?FS:bu),this._pt.u=d||0,S&&E!==u?(this._pt.b=c,this._pt.e=E,this._pt.r=NS):p!==d&&d!=="%"&&(this._pt.b=c,this._pt.r=OS);else if(m in o)qS.call(this,t,m,c,x?x+u:u);else if(m in t)this.add(t,m,c||t[m],x?x+u:u,i,r);else if(m!=="parseTransform"){Ju(m,u);continue}S||(m in o?L.push(m,0,o[m]):typeof t[m]=="function"?L.push(m,2,t[m]()):L.push(m,1,c||t[m])),a.push(m)}}T&&Ep(this)},render:function(t,e){if(e.tween._time||!ch())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Ui,aliases:Mi,getSetter:function(t,e,n){var i=Mi[e];return i&&i.indexOf(",")<0&&(e=i),e in Yi&&e!==Ln&&(t._gsap.x||Ui(t,"x"))?n&&Ld===n?e==="scale"?HS:zS:(Ld=n||{})&&(e==="scale"?GS:VS):t.style&&!Zu(t.style[e])?kS:~e.indexOf("-")?BS:ah(t,e)},core:{_removeProperty:xr,_getMatrix:hh}};On.utils.checkPrefix=Js;On.core.getStyleSaver=Rp;(function(s,t,e,n){var i=Dn(s+","+t+","+e,function(r){Yi[r]=1});Dn(t,function(r){qn.units[r]="deg",Lp[r]=1}),Mi[i[13]]=s+","+t,Dn(n,function(r){var a=r.split(":");Mi[a[1]]=i[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Dn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){qn.units[s]="px"});On.registerPlugin(Np);var tr=On.registerPlugin(Np)||On;tr.core.Tween;function tb(s,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function eb(s,t,e){return t&&tb(s.prototype,t),s}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var tn,Jo,Cn,lr,cr,Fs,Fp,Nr,ks,kp,Bi,fi,Bp,zp=function(){return tn||typeof window<"u"&&(tn=window.gsap)&&tn.registerPlugin&&tn},Hp=1,Ps=[],ie=[],wi=[],Ea=Date.now,Tu=function(t,e){return e},nb=function(){var t=ks.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ie),i.push.apply(i,wi),ie=n,wi=i,Tu=function(a,o){return e[a](o)}},pr=function(t,e){return~wi.indexOf(t)&&wi[wi.indexOf(t)+1][e]},wa=function(t){return!!~kp.indexOf(t)},fn=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:i!==!1,capture:!!r})},dn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},To="scrollLeft",Ao="scrollTop",Au=function(){return Bi&&Bi.isPressed||ie.cache++},xl=function(t,e){var n=function i(r){if(r||r===0){Hp&&Cn.history.scrollRestoration!=="manual"&&(Cn.history.scrollRestoration="manual");var a=Bi&&Bi.isPressed;r=i.v=Math.round(r)||(Bi&&Bi.iOS?1:0),t(r),i.cacheID=ie.cache,a&&Tu("ss",r)}else(e||ie.cache!==i.cacheID||Tu("ref"))&&(i.cacheID=ie.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},yn={s:To,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:xl(function(s){return arguments.length?Cn.scrollTo(s,Ye.sc()):Cn.pageXOffset||lr[To]||cr[To]||Fs[To]||0})},Ye={s:Ao,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:yn,sc:xl(function(s){return arguments.length?Cn.scrollTo(yn.sc(),s):Cn.pageYOffset||lr[Ao]||cr[Ao]||Fs[Ao]||0})},wn=function(t,e){return(e&&e._ctx&&e._ctx.selector||tn.utils.toArray)(t)[0]||(typeof t=="string"&&tn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},ib=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Sr=function(t,e){var n=e.s,i=e.sc;wa(t)&&(t=lr.scrollingElement||cr);var r=ie.indexOf(t),a=i===Ye.sc?1:2;!~r&&(r=ie.push(t)-1),ie[r+a]||fn(t,"scroll",Au);var o=ie[r+a],l=o||(ie[r+a]=xl(pr(t,n),!0)||(wa(t)?i:xl(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,o||(l.smooth=tn.getProperty(t,"scrollBehavior")==="smooth"),l},Cu=function(t,e,n){var i=t,r=t,a=Ea(),o=a,l=e||50,c=Math.max(500,l*3),u=function(g,m){var p=Ea();m||p-a>l?(r=i,i=g,o=a,a=p):n?i+=g:i=r+(g-r)/(p-o)*(a-o)},f=function(){r=i=n?0:i,o=a=0},_=function(g){var m=o,p=r,d=Ea();return(g||g===0)&&g!==i&&u(g),a===o||d-o>c?0:(i+(n?p:-p))/((n?d:a)-m)*1e3};return{update:u,reset:f,getVelocity:_}},ha=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Gd=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Gp=function(){ks=tn.core.globals().ScrollTrigger,ks&&ks.core&&nb()},Vp=function(t){return tn=t||zp(),!Jo&&tn&&typeof document<"u"&&document.body&&(Cn=window,lr=document,cr=lr.documentElement,Fs=lr.body,kp=[Cn,lr,cr,Fs],tn.utils.clamp,Bp=tn.core.context||function(){},Nr="onpointerenter"in Fs?"pointer":"mouse",Fp=Fe.isTouch=Cn.matchMedia&&Cn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Cn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,fi=Fe.eventTypes=("ontouchstart"in cr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in cr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Hp=0},500),Jo=1),ks||Gp(),Jo};yn.op=Ye;ie.cache=0;var Fe=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(n){Jo||Vp(tn)||console.warn("Please gsap.registerPlugin(Observer)"),ks||Gp();var i=n.tolerance,r=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,_=n.onStopDelay,h=n.ignore,g=n.wheelSpeed,m=n.event,p=n.onDragStart,d=n.onDragEnd,x=n.onDrag,S=n.onPress,y=n.onRelease,A=n.onRight,D=n.onLeft,T=n.onUp,L=n.onDown,E=n.onChangeX,w=n.onChangeY,N=n.onChange,R=n.onToggleX,O=n.onToggleY,b=n.onHover,k=n.onHoverEnd,Y=n.onMove,B=n.ignoreCheck,W=n.isNormalizer,H=n.onGestureStart,F=n.onGestureEnd,V=n.onWheel,Z=n.onEnable,_t=n.onDisable,q=n.onClick,tt=n.scrollSpeed,mt=n.capture,ut=n.allowClicks,dt=n.lockAxis,St=n.onLockAxis;this.target=o=wn(o)||cr,this.vars=n,h&&(h=tn.utils.toArray(h)),i=i||1e-9,r=r||0,g=g||1,tt=tt||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Cn.getComputedStyle(Fs).lineHeight)||22);var Et,Ut,zt,bt,v,at,J,C=this,U=0,X=0,nt=n.passive||!u&&n.passive!==!1,P=Sr(o,yn),M=Sr(o,Ye),z=P(),Q=M(),$=~a.indexOf("touch")&&!~a.indexOf("pointer")&&fi[0]==="pointerdown",et=wa(o),ht=o.ownerDocument||lr,ct=[0,0,0],gt=[0,0,0],Xt=0,ft=function(){return Xt=Ea()},vt=function(Ot,Kt){return(C.event=Ot)&&h&&ib(Ot.target,h)||Kt&&$&&Ot.pointerType!=="touch"||B&&B(Ot,Kt)},Ct=function(){C._vx.reset(),C._vy.reset(),Ut.pause(),f&&f(C)},Nt=function(){var Ot=C.deltaX=Gd(ct),Kt=C.deltaY=Gd(gt),wt=Math.abs(Ot)>=i,$t=Math.abs(Kt)>=i;N&&(wt||$t)&&N(C,Ot,Kt,ct,gt),wt&&(A&&C.deltaX>0&&A(C),D&&C.deltaX<0&&D(C),E&&E(C),R&&C.deltaX<0!=U<0&&R(C),U=C.deltaX,ct[0]=ct[1]=ct[2]=0),$t&&(L&&C.deltaY>0&&L(C),T&&C.deltaY<0&&T(C),w&&w(C),O&&C.deltaY<0!=X<0&&O(C),X=C.deltaY,gt[0]=gt[1]=gt[2]=0),(bt||zt)&&(Y&&Y(C),zt&&(p&&zt===1&&p(C),x&&x(C),zt=0),bt=!1),at&&!(at=!1)&&St&&St(C),v&&(V(C),v=!1),Et=0},Rt=function(Ot,Kt,wt){ct[wt]+=Ot,gt[wt]+=Kt,C._vx.update(Ot),C._vy.update(Kt),c?Et||(Et=requestAnimationFrame(Nt)):Nt()},Gt=function(Ot,Kt){dt&&!J&&(C.axis=J=Math.abs(Ot)>Math.abs(Kt)?"x":"y",at=!0),J!=="y"&&(ct[2]+=Ot,C._vx.update(Ot,!0)),J!=="x"&&(gt[2]+=Kt,C._vy.update(Kt,!0)),c?Et||(Et=requestAnimationFrame(Nt)):Nt()},Ht=function(Ot){if(!vt(Ot,1)){Ot=ha(Ot,u);var Kt=Ot.clientX,wt=Ot.clientY,$t=Kt-C.x,Ft=wt-C.y,qt=C.isDragging;C.x=Kt,C.y=wt,(qt||($t||Ft)&&(Math.abs(C.startX-Kt)>=r||Math.abs(C.startY-wt)>=r))&&(zt||(zt=qt?2:1),qt||(C.isDragging=!0),Gt($t,Ft))}},se=C.onPress=function(Pt){vt(Pt,1)||Pt&&Pt.button||(C.axis=J=null,Ut.pause(),C.isPressed=!0,Pt=ha(Pt),U=X=0,C.startX=C.x=Pt.clientX,C.startY=C.y=Pt.clientY,C._vx.reset(),C._vy.reset(),fn(W?o:ht,fi[1],Ht,nt,!0),C.deltaX=C.deltaY=0,S&&S(C))},G=C.onRelease=function(Pt){if(!vt(Pt,1)){dn(W?o:ht,fi[1],Ht,!0);var Ot=!isNaN(C.y-C.startY),Kt=C.isDragging,wt=Kt&&(Math.abs(C.x-C.startX)>3||Math.abs(C.y-C.startY)>3),$t=ha(Pt);!wt&&Ot&&(C._vx.reset(),C._vy.reset(),u&&ut&&tn.delayedCall(.08,function(){if(Ea()-Xt>300&&!Pt.defaultPrevented){if(Pt.target.click)Pt.target.click();else if(ht.createEvent){var Ft=ht.createEvent("MouseEvents");Ft.initMouseEvent("click",!0,!0,Cn,1,$t.screenX,$t.screenY,$t.clientX,$t.clientY,!1,!1,!1,!1,0,null),Pt.target.dispatchEvent(Ft)}}})),C.isDragging=C.isGesturing=C.isPressed=!1,f&&Kt&&!W&&Ut.restart(!0),zt&&Nt(),d&&Kt&&d(C),y&&y(C,wt)}},yt=function(Ot){return Ot.touches&&Ot.touches.length>1&&(C.isGesturing=!0)&&H(Ot,C.isDragging)},ot=function(){return(C.isGesturing=!1)||F(C)},lt=function(Ot){if(!vt(Ot)){var Kt=P(),wt=M();Rt((Kt-z)*tt,(wt-Q)*tt,1),z=Kt,Q=wt,f&&Ut.restart(!0)}},xt=function(Ot){if(!vt(Ot)){Ot=ha(Ot,u),V&&(v=!0);var Kt=(Ot.deltaMode===1?l:Ot.deltaMode===2?Cn.innerHeight:1)*g;Rt(Ot.deltaX*Kt,Ot.deltaY*Kt,0),f&&!W&&Ut.restart(!0)}},Mt=function(Ot){if(!vt(Ot)){var Kt=Ot.clientX,wt=Ot.clientY,$t=Kt-C.x,Ft=wt-C.y;C.x=Kt,C.y=wt,bt=!0,f&&Ut.restart(!0),($t||Ft)&&Gt($t,Ft)}},Yt=function(Ot){C.event=Ot,b(C)},le=function(Ot){C.event=Ot,k(C)},Pe=function(Ot){return vt(Ot)||ha(Ot,u)&&q(C)};Ut=C._dc=tn.delayedCall(_||.25,Ct).pause(),C.deltaX=C.deltaY=0,C._vx=Cu(0,50,!0),C._vy=Cu(0,50,!0),C.scrollX=P,C.scrollY=M,C.isDragging=C.isGesturing=C.isPressed=!1,Bp(this),C.enable=function(Pt){return C.isEnabled||(fn(et?ht:o,"scroll",Au),a.indexOf("scroll")>=0&&fn(et?ht:o,"scroll",lt,nt,mt),a.indexOf("wheel")>=0&&fn(o,"wheel",xt,nt,mt),(a.indexOf("touch")>=0&&Fp||a.indexOf("pointer")>=0)&&(fn(o,fi[0],se,nt,mt),fn(ht,fi[2],G),fn(ht,fi[3],G),ut&&fn(o,"click",ft,!0,!0),q&&fn(o,"click",Pe),H&&fn(ht,"gesturestart",yt),F&&fn(ht,"gestureend",ot),b&&fn(o,Nr+"enter",Yt),k&&fn(o,Nr+"leave",le),Y&&fn(o,Nr+"move",Mt)),C.isEnabled=!0,C.isDragging=C.isGesturing=C.isPressed=bt=zt=!1,C._vx.reset(),C._vy.reset(),z=P(),Q=M(),Pt&&Pt.type&&se(Pt),Z&&Z(C)),C},C.disable=function(){C.isEnabled&&(Ps.filter(function(Pt){return Pt!==C&&wa(Pt.target)}).length||dn(et?ht:o,"scroll",Au),C.isPressed&&(C._vx.reset(),C._vy.reset(),dn(W?o:ht,fi[1],Ht,!0)),dn(et?ht:o,"scroll",lt,mt),dn(o,"wheel",xt,mt),dn(o,fi[0],se,mt),dn(ht,fi[2],G),dn(ht,fi[3],G),dn(o,"click",ft,!0),dn(o,"click",Pe),dn(ht,"gesturestart",yt),dn(ht,"gestureend",ot),dn(o,Nr+"enter",Yt),dn(o,Nr+"leave",le),dn(o,Nr+"move",Mt),C.isEnabled=C.isPressed=C.isDragging=!1,_t&&_t(C))},C.kill=C.revert=function(){C.disable();var Pt=Ps.indexOf(C);Pt>=0&&Ps.splice(Pt,1),Bi===C&&(Bi=0)},Ps.push(C),W&&wa(o)&&(Bi=C),C.enable(m)},eb(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Fe.version="3.15.1";Fe.create=function(s){return new Fe(s)};Fe.register=Vp;Fe.getAll=function(){return Ps.slice()};Fe.getById=function(s){return Ps.filter(function(t){return t.vars.id===s})[0]};zp()&&tn.registerPlugin(Fe);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Lt,ws,ne,me,Vn,pe,dh,yl,Va,Ta,_a,Co,sn,Cl,Ru,_n,Vd,Wd,Ts,Wp,gc,Xp,mn,Pu,Yp,qp,Qi,Du,fh,Bs,ph,mr,Iu,vc,Ro=1,an=Date.now,xc=an(),li=0,ga=0,Xd=function(t,e,n){var i=Hn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Yd=function(t,e){return e&&(!Hn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},rb=function s(){return ga&&requestAnimationFrame(s)},qd=function(){return Cl=1},$d=function(){return Cl=0},xi=function(t){return t},va=function(t){return Math.round(t*1e5)/1e5||0},$p=function(){return typeof window<"u"},Zp=function(){return Lt||$p()&&(Lt=window.gsap)&&Lt.registerPlugin&&Lt},es=function(t){return!!~dh.indexOf(t)},jp=function(t){return(t==="Height"?ph:ne["inner"+t])||Vn["client"+t]||pe["client"+t]},Kp=function(t){return pr(t,"getBoundingClientRect")||(es(t)?function(){return il.width=ne.innerWidth,il.height=ph,il}:function(){return Ni(t)})},sb=function(t,e,n){var i=n.d,r=n.d2,a=n.a;return(a=pr(t,"getBoundingClientRect"))?function(){return a()[i]}:function(){return(e?jp(r):t["client"+r])||0}},ab=function(t,e){return!e||~wi.indexOf(t)?Kp(t):function(){return il}},Ei=function(t,e){var n=e.s,i=e.d2,r=e.d,a=e.a;return Math.max(0,(n="scroll"+i)&&(a=pr(t,n))?a()-Kp(t)()[r]:es(t)?(Vn[n]||pe[n])-jp(i):t[n]-t["offset"+i])},Po=function(t,e){for(var n=0;n<Ts.length;n+=3)(!e||~e.indexOf(Ts[n+1]))&&t(Ts[n],Ts[n+1],Ts[n+2])},Hn=function(t){return typeof t=="string"},ln=function(t){return typeof t=="function"},xa=function(t){return typeof t=="number"},Fr=function(t){return typeof t=="object"},da=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Ss=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},bs=Math.abs,Jp="left",Qp="top",mh="right",_h="bottom",$r="width",Zr="height",Aa="Right",Ca="Left",Ra="Top",Pa="Bottom",ze="padding",ni="margin",Qs="Width",gh="Height",Xe="px",ii=function(t){return ne.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},ob=function(t){var e=ii(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Zd=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ni=function(t,e){var n=e&&ii(t)[Ru]!=="matrix(1, 0, 0, 1, 0, 0)"&&Lt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Sl=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},tm=function(t){var e=[],n=t.labels,i=t.duration(),r;for(r in n)e.push(n[r]/i);return e},lb=function(t){return function(e){return Lt.utils.snap(tm(t),e)}},vh=function(t){var e=Lt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,r){return i-r});return n?function(i,r,a){a===void 0&&(a=.001);var o;if(!r)return e(i);if(r>0){for(i-=a,o=0;o<n.length;o++)if(n[o]>=i)return n[o];return n[o-1]}else for(o=n.length,i+=a;o--;)if(n[o]<=i)return n[o];return n[0]}:function(i,r,a){a===void 0&&(a=.001);var o=e(i);return!r||Math.abs(o-i)<a||o-i<0==r<0?o:e(r<0?i-t:i+t)}},cb=function(t){return function(e,n){return vh(tm(t))(e,n.direction)}},Do=function(t,e,n,i){return n.split(",").forEach(function(r){return t(e,r,i)})},Ke=function(t,e,n,i,r){return t.addEventListener(e,n,{passive:!i,capture:!!r})},je=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Io=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},jd={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Lo={toggleActions:"play",anticipatePin:0},bl={top:0,left:0,center:.5,bottom:1,right:1},Qo=function(t,e){if(Hn(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in bl?bl[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},Uo=function(t,e,n,i,r,a,o,l){var c=r.startColor,u=r.endColor,f=r.fontSize,_=r.indent,h=r.fontWeight,g=me.createElement("div"),m=es(n)||pr(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,d=m?pe:n.tagName==="IFRAME"?n.contentDocument.body:n,x=t.indexOf("start")!==-1,S=x?c:u,y="border-color:"+S+";font-size:"+f+";color:"+S+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&m?"fixed;":"absolute;"),(p||l||!m)&&(y+=(i===Ye?mh:_h)+":"+(a+parseFloat(_))+"px;"),o&&(y+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),g._isStart=x,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=y,g.innerText=e||e===0?t+"-"+e:t,d.children[0]?d.insertBefore(g,d.children[0]):d.appendChild(g),g._offset=g["offset"+i.op.d2],tl(g,0,i,x),g},tl=function(t,e,n,i){var r={display:"block"},a=n[i?"os2":"p2"],o=n[i?"p2":"os2"];t._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+a+Qs]=1,r["border"+o+Qs]=0,r[n.p]=e+"px",Lt.set(t,r)},ee=[],Lu={},Wa,Kd=function(){return an()-li>34&&(Wa||(Wa=requestAnimationFrame(Gi)))},Ms=function(){(!mn||!mn.isPressed||mn.startX>pe.clientWidth)&&(ie.cache++,mn?Wa||(Wa=requestAnimationFrame(Gi)):Gi(),li||is("scrollStart"),li=an())},yc=function(){qp=ne.innerWidth,Yp=ne.innerHeight},ya=function(t){ie.cache++,(t===!0||!sn&&!Xp&&!me.fullscreenElement&&!me.webkitFullscreenElement&&(!Pu||qp!==ne.innerWidth||Math.abs(ne.innerHeight-Yp)>ne.innerHeight*.25))&&yl.restart(!0)},ns={},ub=[],em=function s(){return je(te,"scrollEnd",s)||Vr(!0)},is=function(t){return ns[t]&&ns[t].map(function(e){return e()})||ub},zn=[],nm=function(t){for(var e=0;e<zn.length;e+=5)(!t||zn[e+4]&&zn[e+4].query===t)&&(zn[e].style.cssText=zn[e+1],zn[e].getBBox&&zn[e].setAttribute("transform",zn[e+2]||""),zn[e+3].uncache=1)},im=function(){ie.cache++,ie.forEach(function(t){return ln(t)&&(t.rec=t())})},xh=function(t,e){var n;for(_n=0;_n<ee.length;_n++)n=ee[_n],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));mr=!0,e&&nm(e),e||is("revert")},rm=function(t,e){ie.cache++,(e||!gn)&&ie.forEach(function(n){return ln(n)&&n.cacheID++&&(n.rec=0)}),Hn(t)&&(fh=t,ne.history.scrollRestoration!==t&&(ne.history.scrollRestoration=t))},gn,jr=0,Jd,hb=function(){if(Jd!==jr){var t=Jd=jr;requestAnimationFrame(function(){return t===jr&&Vr(!0)})}},sm=function(){pe.appendChild(Bs),ph=!mn&&Bs.offsetHeight||ne.innerHeight,pe.removeChild(Bs)},Qd=function(t){return Va(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Vr=function(t,e){if(Vn=me.documentElement,pe=me.body,dh=[ne,me,Vn,pe],li&&!t&&!mr){Ke(te,"scrollEnd",em);return}sm(),gn=te.isRefreshing=!0,mr||im();var n=is("refreshInit");Wp&&te.sort(),e||xh(),ie.forEach(function(i){ln(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ee.slice(0).forEach(function(i){return i.refresh()}),mr=!1,ee.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",a=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-a),i.refresh()}}),Iu=1,Qd(!0),ee.forEach(function(i){var r=Ei(i.scroller,i._dir),a=i.vars.end==="max"||i._endClamp&&i.end>r,o=i._startClamp&&i.start>=r;(a||o)&&i.setPositions(o?r-1:i.start,a?Math.max(o?r:i.start+1,r):i.end,!0)}),Qd(!1),Iu=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ie.forEach(function(i){ln(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),rm(fh,1),yl.pause(),jr++,gn=2,Gi(2),ee.forEach(function(i){return ln(i.vars.onRefresh)&&i.vars.onRefresh(i)}),gn=te.isRefreshing=!1,is("refresh")},Uu=0,el=1,Da,Gi=function(t){if(t===2||!gn&&!mr){te.isUpdating=!0,Da&&Da.update(0);var e=ee.length,n=an(),i=n-xc>=50,r=e&&ee[0].scroll();if(el=Uu>r?-1:1,gn||(Uu=r),i&&(li&&!Cl&&n-li>200&&(li=0,is("scrollEnd")),_a=xc,xc=n),el<0){for(_n=e;_n-- >0;)ee[_n]&&ee[_n].update(0,i);el=1}else for(_n=0;_n<e;_n++)ee[_n]&&ee[_n].update(0,i);te.isUpdating=!1}Wa=0},Ou=[Jp,Qp,_h,mh,ni+Pa,ni+Aa,ni+Ra,ni+Ca,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],nl=Ou.concat([$r,Zr,"boxSizing","max"+Qs,"max"+gh,"position",ni,ze,ze+Ra,ze+Aa,ze+Pa,ze+Ca]),db=function(t,e,n){zs(n);var i=t._gsap;if(i.spacerIsNative)zs(i.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},Sc=function(t,e,n,i){if(!t._gsap.swappedIn){for(var r=Ou.length,a=e.style,o=t.style,l;r--;)l=Ou[r],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[_h]=o[mh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[$r]=Sl(t,yn)+Xe,a[Zr]=Sl(t,Ye)+Xe,a[ze]=o[ni]=o[Qp]=o[Jp]="0",zs(i),o[$r]=o["max"+Qs]=n[$r],o[Zr]=o["max"+gh]=n[Zr],o[ze]=n[ze],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},fb=/([A-Z])/g,zs=function(t){if(t){var e=t.t.style,n=t.length,i=0,r,a;for((t.t._gsap||Lt.core.getCache(t.t)).uncache=1;i<n;i+=2)a=t[i+1],r=t[i],a?e[r]=a:e[r]&&e.removeProperty(r.replace(fb,"-$1").toLowerCase())}},Oo=function(t){for(var e=nl.length,n=t.style,i=[],r=0;r<e;r++)i.push(nl[r],n[nl[r]]);return i.t=t,i},pb=function(t,e,n){for(var i=[],r=t.length,a=n?8:0,o;a<r;a+=2)o=t[a],i.push(o,o in e?e[o]:t[a+1]);return i.t=t.t,i},il={left:0,top:0},tf=function(t,e,n,i,r,a,o,l,c,u,f,_,h,g){ln(t)&&(t=t(l)),Hn(t)&&t.substr(0,3)==="max"&&(t=_+(t.charAt(4)==="="?Qo("0"+t.substr(3),n):0));var m=h?h.time():0,p,d,x;if(h&&h.seek(0),isNaN(t)||(t=+t),xa(t))h&&(t=Lt.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,_,t)),o&&tl(o,n,i,!0);else{ln(e)&&(e=e(l));var S=(t||"0").split(" "),y,A,D,T;x=wn(e,l)||pe,y=Ni(x)||{},(!y||!y.left&&!y.top)&&ii(x).display==="none"&&(T=x.style.display,x.style.display="block",y=Ni(x),T?x.style.display=T:x.style.removeProperty("display")),A=Qo(S[0],y[i.d]),D=Qo(S[1]||"0",n),t=y[i.p]-c[i.p]-u+A+r-D,o&&tl(o,D,i,n-D<20||o._isStart&&D>20),n-=n-D}if(g&&(l[g]=t||-.001,t<0&&(t=0)),a){var L=t+n,E=a._isStart;p="scroll"+i.d2,tl(a,L,i,E&&L>20||!E&&(f?Math.max(pe[p],Vn[p]):a.parentNode[p])<=L+1),f&&(c=Ni(o),f&&(a.style[i.op.p]=c[i.op.p]-i.op.m-a._offset+Xe))}return h&&x&&(p=Ni(x),h.seek(_),d=Ni(x),h._caScrollDist=p[i.p]-d[i.p],t=t/h._caScrollDist*_),h&&h.seek(m),h?t:Math.round(t)},mb=/(webkit|moz|length|cssText|inset)/i,ef=function(t,e,n,i){if(t.parentNode!==e){var r=t.style,a,o;if(e===pe){t._stOrig=r.cssText,o=ii(t);for(a in o)!+a&&!mb.test(a)&&o[a]&&typeof r[a]=="string"&&a!=="0"&&(r[a]=o[a]);r.top=n,r.left=i}else r.cssText=t._stOrig;Lt.core.getCache(t).uncache=1,e.appendChild(t)}},am=function(t,e,n){var i=e,r=i;return function(a){var o=Math.round(t());return o!==i&&o!==r&&Math.abs(o-i)>3&&Math.abs(o-r)>3&&(a=o,n&&n()),r=i,i=Math.round(a),i}},No=function(t,e,n){var i={};i[e.p]="+="+n,Lt.set(t,i)},nf=function(t,e){var n=Sr(t,e),i="_scroll"+e.p2,r=function a(o,l,c,u,f){var _=a.tween,h=l.onComplete,g={};c=c||n();var m=am(n,c,function(){_.kill(),a.tween=0});return f=u&&f||0,u=u||o-c,_&&_.kill(),l[i]=o,l.inherit=!1,l.modifiers=g,g[i]=function(){return m(c+u*_.ratio+f*_.ratio*_.ratio)},l.onUpdate=function(){ie.cache++,a.tween&&Gi()},l.onComplete=function(){a.tween=0,h&&h.call(_)},_=a.tween=Lt.to(t,l),_};return t[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Ke(t,"wheel",n.wheelHandler),te.isTouch&&Ke(t,"touchmove",n.wheelHandler),r},te=(function(){function s(e,n){ws||s.register(Lt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Du(this),this.init(e,n)}var t=s.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ga){this.update=this.refresh=this.kill=xi;return}n=Zd(Hn(n)||xa(n)||n.nodeType?{trigger:n}:n,Lo);var r=n,a=r.onUpdate,o=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,f=r.scrub,_=r.trigger,h=r.pin,g=r.pinSpacing,m=r.invalidateOnRefresh,p=r.anticipatePin,d=r.onScrubComplete,x=r.onSnapComplete,S=r.once,y=r.snap,A=r.pinReparent,D=r.pinSpacer,T=r.containerAnimation,L=r.fastScrollEnd,E=r.preventOverlaps,w=n.horizontal||n.containerAnimation&&n.horizontal!==!1?yn:Ye,N=!f&&f!==0,R=wn(n.scroller||ne),O=Lt.core.getCache(R),b=es(R),k=("pinType"in n?n.pinType:pr(R,"pinType")||b&&"fixed")==="fixed",Y=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],B=N&&n.toggleActions.split(" "),W="markers"in n?n.markers:Lo.markers,H=b?0:parseFloat(ii(R)["border"+w.p2+Qs])||0,F=this,V=n.onRefreshInit&&function(){return n.onRefreshInit(F)},Z=sb(R,b,w),_t=ab(R,b),q=0,tt=0,mt=0,ut=Sr(R,w),dt,St,Et,Ut,zt,bt,v,at,J,C,U,X,nt,P,M,z,Q,$,et,ht,ct,gt,Xt,ft,vt,Ct,Nt,Rt,Gt,Ht,se,G,yt,ot,lt,xt,Mt,Yt,le;if(F._startClamp=F._endClamp=!1,F._dir=w,p*=45,F.scroller=R,F.scroll=T?T.time.bind(T):ut,Ut=ut(),mr&&ut.rec==null&&(ut.rec=Ut),F.vars=n,i=i||n.animation,"refreshPriority"in n&&(Wp=1,n.refreshPriority===-9999&&(Da=F)),O.tweenScroll=O.tweenScroll||{top:nf(R,Ye),left:nf(R,yn)},F.tweenTo=dt=O.tweenScroll[w.p],F.scrubDuration=function(wt){yt=xa(wt)&&wt,yt?G?G.duration(wt):G=Lt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:yt,paused:!0,onComplete:function(){return d&&d(F)}}):(G&&G.progress(1).kill(),G=0)},i&&(i.vars.lazy=!1,i._initted&&!F.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),F.animation=i.pause(),i.scrollTrigger=F,F.scrubDuration(f),Ht=0,l||(l=i.vars.id)),y&&((!Fr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in pe.style&&Lt.set(b?[pe,Vn]:R,{scrollBehavior:"auto"}),ie.forEach(function(wt){return ln(wt)&&wt.target===(b?me.scrollingElement||Vn:R)&&(wt.smooth=!1)}),Et=ln(y.snapTo)?y.snapTo:y.snapTo==="labels"?lb(i):y.snapTo==="labelsDirectional"?cb(i):y.directional!==!1?function(wt,$t){return vh(y.snapTo)(wt,an()-tt<500?0:$t.direction)}:Lt.utils.snap(y.snapTo),ot=y.duration||{min:.1,max:2},ot=Fr(ot)?Ta(ot.min,ot.max):Ta(ot,ot),lt=Lt.delayedCall(y.delay||yt/2||.1,function(){var wt=ut(),$t=an()-tt<500,Ft=dt.tween;if(($t||Math.abs(F.getVelocity())<10)&&!Ft&&!Cl&&q!==wt){var qt=(wt-bt)/P,Ue=i&&!N?i.totalProgress():qt,re=$t?0:(Ue-se)/(an()-_a)*1e3||0,be=Lt.utils.clamp(-qt,1-qt,bs(re/2)*re/.185),Ge=qt+(y.inertia===!1?0:be),ve,xe,he=y,Nn=he.onStart,Me=he.onInterrupt,un=he.onComplete;if(ve=Et(Ge,F),xa(ve)||(ve=Ge),xe=Math.max(0,Math.round(bt+ve*P)),wt<=v&&wt>=bt&&xe!==wt){if(Ft&&!Ft._initted&&Ft.data<=bs(xe-wt))return;y.inertia===!1&&(be=ve-qt),dt(xe,{duration:ot(bs(Math.max(bs(Ge-Ue),bs(ve-Ue))*.185/re/.05||0)),ease:y.ease||"power3",data:bs(xe-wt),onInterrupt:function(){return lt.restart(!0)&&Me&&Ss(F,Me)},onComplete:function(){F.update(),q=ut(),i&&!N&&(G?G.resetTo("totalProgress",ve,i._tTime/i._tDur):i.progress(ve)),Ht=se=i&&!N?i.totalProgress():F.progress,x&&x(F),un&&Ss(F,un)}},wt,be*P,xe-wt-be*P),Nn&&Ss(F,Nn,dt.tween)}}else F.isActive&&q!==wt&&lt.restart(!0)}).pause()),l&&(Lu[l]=F),_=F.trigger=wn(_||h!==!0&&h),le=_&&_._gsap&&_._gsap.stRevert,le&&(le=le(F)),h=h===!0?_:wn(h),Hn(o)&&(o={targets:_,className:o}),h&&(g===!1||g===ni||(g=!g&&h.parentNode&&h.parentNode.style&&ii(h.parentNode).display==="flex"?!1:ze),F.pin=h,St=Lt.core.getCache(h),St.spacer?M=St.pinState:(D&&(D=wn(D),D&&!D.nodeType&&(D=D.current||D.nativeElement),St.spacerIsNative=!!D,D&&(St.spacerState=Oo(D))),St.spacer=$=D||me.createElement("div"),$.classList.add("pin-spacer"),l&&$.classList.add("pin-spacer-"+l),St.pinState=M=Oo(h)),n.force3D!==!1&&Lt.set(h,{force3D:!0}),F.spacer=$=St.spacer,Gt=ii(h),ft=Gt[g+w.os2],ht=Lt.getProperty(h),ct=Lt.quickSetter(h,w.a,Xe),Sc(h,$,Gt),Q=Oo(h)),W){X=Fr(W)?Zd(W,jd):jd,C=Uo("scroller-start",l,R,w,X,0),U=Uo("scroller-end",l,R,w,X,0,C),et=C["offset"+w.op.d2];var Pe=wn(pr(R,"content")||R);at=this.markerStart=Uo("start",l,Pe,w,X,et,0,T),J=this.markerEnd=Uo("end",l,Pe,w,X,et,0,T),T&&(Yt=Lt.quickSetter([at,J],w.a,Xe)),!k&&!(wi.length&&pr(R,"fixedMarkers")===!0)&&(ob(b?pe:R),Lt.set([C,U],{force3D:!0}),Ct=Lt.quickSetter(C,w.a,Xe),Rt=Lt.quickSetter(U,w.a,Xe))}if(T){var Pt=T.vars.onUpdate,Ot=T.vars.onUpdateParams;T.eventCallback("onUpdate",function(){F.update(0,0,1),Pt&&Pt.apply(T,Ot||[])})}if(F.previous=function(){return ee[ee.indexOf(F)-1]},F.next=function(){return ee[ee.indexOf(F)+1]},F.revert=function(wt,$t){if(!$t)return F.kill(!0);var Ft=wt!==!1||!F.enabled,qt=sn;Ft!==F.isReverted&&(Ft&&(xt=Math.max(ut(),F.scroll.rec||0),mt=F.progress,Mt=i&&i.progress()),at&&[at,J,C,U].forEach(function(Ue){return Ue.style.display=Ft?"none":"block"}),Ft&&(sn=F,F.update(Ft)),h&&(!A||!F.isActive)&&(Ft?db(h,$,M):Sc(h,$,ii(h),vt)),Ft||F.update(Ft),sn=qt,F.isReverted=Ft)},F.refresh=function(wt,$t,Ft,qt){if(!((sn||!F.enabled)&&!$t)){if(h&&wt&&li){Ke(s,"scrollEnd",em);return}!gn&&V&&V(F),sn=F,dt.tween&&!Ft&&(dt.tween.kill(),dt.tween=0),G&&G.pause(),m&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(jt){return jt.vars.immediateRender&&jt.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),F.isReverted||F.revert(!0,!0),F._subPinOffset=!1;var Ue=Z(),re=_t(),be=T?T.duration():Ei(R,w),Ge=P<=.01||!P,ve=0,xe=qt||0,he=Fr(Ft)?Ft.end:n.end,Nn=n.endTrigger||_,Me=Fr(Ft)?Ft.start:n.start||(n.start===0||!_?0:h?"0 0":"0 100%"),un=F.pinnedContainer=n.pinnedContainer&&wn(n.pinnedContainer,F),jn=_&&Math.max(0,ee.indexOf(F))||0,Ve=jn,We,I,K,st,rt,j,pt,Tt,It,Dt,Bt,Wt,kt;for(W&&Fr(Ft)&&(Wt=Lt.getProperty(C,w.p),kt=Lt.getProperty(U,w.p));Ve-- >0;)j=ee[Ve],j.end||j.refresh(0,1)||(sn=F),pt=j.pin,pt&&(pt===_||pt===h||pt===un)&&!j.isReverted&&(Dt||(Dt=[]),Dt.unshift(j),j.revert(!0,!0)),j!==ee[Ve]&&(jn--,Ve--);for(ln(Me)&&(Me=Me(F)),Me=Xd(Me,"start",F),bt=tf(Me,_,Ue,w,ut(),at,C,F,re,H,k,be,T,F._startClamp&&"_startClamp")||(h?-.001:0),ln(he)&&(he=he(F)),Hn(he)&&!he.indexOf("+=")&&(~he.indexOf(" ")?he=(Hn(Me)?Me.split(" ")[0]:"")+he:(ve=Qo(he.substr(2),Ue),he=Hn(Me)?Me:(T?Lt.utils.mapRange(0,T.duration(),T.scrollTrigger.start,T.scrollTrigger.end,bt):bt)+ve,Nn=_)),he=Xd(he,"end",F),v=Math.max(bt,tf(he||(Nn?"100% 0":be),Nn,Ue,w,ut()+ve,J,U,F,re,H,k,be,T,F._endClamp&&"_endClamp"))||-.001,ve=0,Ve=jn;Ve--;)j=ee[Ve]||{},pt=j.pin,pt&&j.start-j._pinPush<=bt&&!T&&j.end>0&&(We=j.end-(F._startClamp?Math.max(0,j.start):j.start),(pt===_&&j.start-j._pinPush<bt||pt===un)&&isNaN(Me)&&(ve+=We*(1-j.progress)),pt===h&&(xe+=We));if(bt+=ve,v+=ve,F._startClamp&&(F._startClamp+=ve),F._endClamp&&!gn&&(F._endClamp=v||-.001,v=Math.min(v,Ei(R,w))),P=v-bt||(bt-=.01)&&.001,Ge&&(mt=Lt.utils.clamp(0,1,Lt.utils.normalize(bt,v,xt))),F._pinPush=xe,at&&ve&&(We={},We[w.a]="+="+ve,un&&(We[w.p]="-="+ut()),Lt.set([at,J],We)),h&&!(Iu&&F.end>=Ei(R,w)))We=ii(h),st=w===Ye,K=ut(),gt=parseFloat(ht(w.a))+xe,!be&&v>1&&(Bt=(b?me.scrollingElement||Vn:R).style,Bt={style:Bt,value:Bt["overflow"+w.a.toUpperCase()]},b&&ii(pe)["overflow"+w.a.toUpperCase()]!=="scroll"&&(Bt.style["overflow"+w.a.toUpperCase()]="scroll")),Sc(h,$,We),Q=Oo(h),I=Ni(h,!0),Tt=k&&Sr(R,st?yn:Ye)(),g?(vt=[g+w.os2,P+xe+Xe],vt.t=$,Ve=g===ze?Sl(h,w)+P+xe:0,Ve&&(vt.push(w.d,Ve+Xe),$.style.flexBasis!=="auto"&&($.style.flexBasis=Ve+Xe)),zs(vt),un&&ee.forEach(function(jt){jt.pin===un&&jt.vars.pinSpacing!==!1&&(jt._subPinOffset=!0)}),k&&ut(xt)):(Ve=Sl(h,w),Ve&&$.style.flexBasis!=="auto"&&($.style.flexBasis=Ve+Xe)),k&&(rt={top:I.top+(st?K-bt:Tt)+Xe,left:I.left+(st?Tt:K-bt)+Xe,boxSizing:"border-box",position:"fixed"},rt[$r]=rt["max"+Qs]=Math.ceil(I.width)+Xe,rt[Zr]=rt["max"+gh]=Math.ceil(I.height)+Xe,rt[ni]=rt[ni+Ra]=rt[ni+Aa]=rt[ni+Pa]=rt[ni+Ca]="0",rt[ze]=We[ze],rt[ze+Ra]=We[ze+Ra],rt[ze+Aa]=We[ze+Aa],rt[ze+Pa]=We[ze+Pa],rt[ze+Ca]=We[ze+Ca],z=pb(M,rt,A),gn&&ut(0)),i?(It=i._initted,gc(1),i.render(i.duration(),!0,!0),Xt=ht(w.a)-gt+P+xe,Nt=Math.abs(P-Xt)>1,k&&Nt&&z.splice(z.length-2,2),i.render(0,!0,!0),It||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),gc(0)):Xt=P,Bt&&(Bt.value?Bt.style["overflow"+w.a.toUpperCase()]=Bt.value:Bt.style.removeProperty("overflow-"+w.a));else if(_&&ut()&&!T)for(I=_.parentNode;I&&I!==pe;)I._pinOffset&&(bt-=I._pinOffset,v-=I._pinOffset),I=I.parentNode;Dt&&Dt.forEach(function(jt){return jt.revert(!1,!0)}),F.start=bt,F.end=v,Ut=zt=gn?xt:ut(),!T&&!gn&&!mr&&(Ut<xt&&ut(xt),F.scroll.rec=0),F.revert(!1,!0),tt=an(),lt&&(q=-1,lt.restart(!0)),sn=0,i&&N&&(i._initted||Mt)&&i.progress()!==Mt&&i.progress(Mt||0,!0).render(i.time(),!0,!0),(Ge||mt!==F.progress||T||m||i&&!i._initted)&&(i&&!N&&(i._initted||mt||i.vars.immediateRender!==!1)&&i.totalProgress(T&&bt<-.001&&!mt?Lt.utils.normalize(bt,v,0):mt,!0),F.progress=Ge||(Ut-bt)/P===mt?0:mt),h&&g&&($._pinOffset=Math.round(F.progress*Xt)),G&&G.invalidate(),isNaN(Wt)||(Wt-=Lt.getProperty(C,w.p),kt-=Lt.getProperty(U,w.p),No(C,w,Wt),No(at,w,Wt-(qt||0)),No(U,w,kt),No(J,w,kt-(qt||0))),Ge&&!gn&&F.update(),u&&!gn&&!nt&&(nt=!0,u(F),nt=!1)}},F.getVelocity=function(){return(ut()-zt)/(an()-_a)*1e3||0},F.endAnimation=function(){da(F.callbackAnimation),i&&(G?G.progress(1):i.paused()?N||da(i,F.direction<0,1):da(i,i.reversed()))},F.labelToScroll=function(wt){return i&&i.labels&&(bt||F.refresh()||bt)+i.labels[wt]/i.duration()*P||0},F.getTrailing=function(wt){var $t=ee.indexOf(F),Ft=F.direction>0?ee.slice(0,$t).reverse():ee.slice($t+1);return(Hn(wt)?Ft.filter(function(qt){return qt.vars.preventOverlaps===wt}):Ft).filter(function(qt){return F.direction>0?qt.end<=bt:qt.start>=v})},F.update=function(wt,$t,Ft){if(!(T&&!Ft&&!wt)){var qt=gn===!0?xt:F.scroll(),Ue=wt?0:(qt-bt)/P,re=Ue<0?0:Ue>1?1:Ue||0,be=F.progress,Ge,ve,xe,he,Nn,Me,un,jn;if($t&&(zt=Ut,Ut=T?ut():qt,y&&(se=Ht,Ht=i&&!N?i.totalProgress():re)),p&&h&&!sn&&!Ro&&li&&(!re&&bt<qt+(qt-zt)/(an()-_a)*p?re=1e-4:re===1&&v>qt+(qt-zt)/(an()-_a)*p&&(re=.9999)),re!==be&&F.enabled){if(Ge=F.isActive=!!re&&re<1,ve=!!be&&be<1,Me=Ge!==ve,Nn=Me||!!re!=!!be,F.direction=re>be?1:-1,F.progress=re,Nn&&!sn&&(xe=re&&!be?0:re===1?1:be===1?2:3,N&&(he=!Me&&B[xe+1]!=="none"&&B[xe+1]||B[xe],jn=i&&(he==="complete"||he==="reset"||he in i))),E&&(Me||jn)&&(jn||f||!i)&&(ln(E)?E(F):F.getTrailing(E).forEach(function(K){return K.endAnimation()})),N||(G&&!sn&&!Ro?(G._dp._time-G._start!==G._time&&G.render(G._dp._time-G._start),G.resetTo?G.resetTo("totalProgress",re,i._tTime/i._tDur):(G.vars.totalProgress=re,G.invalidate().restart())):i&&i.totalProgress(re,!!(sn&&(tt||wt)))),h){if(wt&&g&&($.style[g+w.os2]=ft),!k)ct(va(gt+Xt*re));else if(Nn){if(un=!wt&&re>be&&v+1>qt&&qt+1>=Ei(R,w),A)if(!wt&&(Ge||un)){var Ve=Ni(h,!0),We=qt-bt;ef(h,pe,Ve.top+(w===Ye?We:0)+Xe,Ve.left+(w===Ye?0:We)+Xe)}else ef(h,$);zs(Ge||un?z:Q),Nt&&re<1&&Ge||ct(gt+(re===1&&!un?Xt:0))}}y&&!dt.tween&&!sn&&!Ro&&lt.restart(!0),o&&(Me||S&&re&&(re<1||!vc))&&Va(o.targets).forEach(function(K){return K.classList[Ge||S?"add":"remove"](o.className)}),a&&!N&&!wt&&a(F),Nn&&!sn?(N&&(jn&&(he==="complete"?i.pause().totalProgress(1):he==="reset"?i.restart(!0).pause():he==="restart"?i.restart(!0):i[he]()),a&&a(F)),(Me||!vc)&&(c&&Me&&Ss(F,c),Y[xe]&&Ss(F,Y[xe]),S&&(re===1?F.kill(!1,1):Y[xe]=0),Me||(xe=re===1?1:3,Y[xe]&&Ss(F,Y[xe]))),L&&!Ge&&Math.abs(F.getVelocity())>(xa(L)?L:2500)&&(da(F.callbackAnimation),G?G.progress(1):da(i,he==="reverse"?1:!re,1))):N&&a&&!sn&&a(F)}if(Rt){var I=T?qt/T.duration()*(T._caScrollDist||0):qt;Ct(I+(C._isFlipped?1:0)),Rt(I)}Yt&&Yt(-qt/T.duration()*(T._caScrollDist||0))}},F.enable=function(wt,$t){F.enabled||(F.enabled=!0,Ke(R,"resize",ya),b||Ke(R,"scroll",Ms),V&&Ke(s,"refreshInit",V),wt!==!1&&(F.progress=mt=0,Ut=zt=q=ut()),$t!==!1&&F.refresh())},F.getTween=function(wt){return wt&&dt?dt.tween:G},F.setPositions=function(wt,$t,Ft,qt){if(T){var Ue=T.scrollTrigger,re=T.duration(),be=Ue.end-Ue.start;wt=Ue.start+be*wt/re,$t=Ue.start+be*$t/re}F.refresh(!1,!1,{start:Yd(wt,Ft&&!!F._startClamp),end:Yd($t,Ft&&!!F._endClamp)},qt),F.update()},F.adjustPinSpacing=function(wt){if(vt&&wt){var $t=vt.indexOf(w.d)+1;vt[$t]=parseFloat(vt[$t])+wt+Xe,vt[1]=parseFloat(vt[1])+wt+Xe,zs(vt)}},F.disable=function(wt,$t){if(wt!==!1&&F.revert(!0,!0),F.enabled&&(F.enabled=F.isActive=!1,$t||G&&G.pause(),xt=0,St&&(St.uncache=1),V&&je(s,"refreshInit",V),lt&&(lt.pause(),dt.tween&&dt.tween.kill()&&(dt.tween=0)),!b)){for(var Ft=ee.length;Ft--;)if(ee[Ft].scroller===R&&ee[Ft]!==F)return;je(R,"resize",ya),b||je(R,"scroll",Ms)}},F.kill=function(wt,$t){F.disable(wt,$t),G&&!$t&&G.kill(),l&&delete Lu[l];var Ft=ee.indexOf(F);Ft>=0&&ee.splice(Ft,1),Ft===_n&&el>0&&_n--,Ft=0,ee.forEach(function(qt){return qt.scroller===F.scroller&&(Ft=1)}),Ft||gn||mr||(F.scroll.rec=0),i&&(i.scrollTrigger=null,wt&&i.revert({kill:!1}),$t||i.kill()),at&&[at,J,C,U].forEach(function(qt){return qt.parentNode&&qt.parentNode.removeChild(qt)}),Da===F&&(Da=0),h&&(St&&(St.uncache=1),Ft=0,ee.forEach(function(qt){return qt.pin===h&&Ft++}),Ft||(St.spacer=0)),n.onKill&&n.onKill(F)},ee.push(F),F.enable(!1,!1),le&&le(F),i&&i.add&&!P){var Kt=F.update;F.update=function(){F.update=Kt,ie.cache++,bt||v||F.refresh()},Lt.delayedCall(.01,F.update),P=.01,bt=v=0}else F.refresh();h&&hb()},s.register=function(n){return ws||(Lt=n||Zp(),$p()&&window.document&&s.enable(),ws=ga),ws},s.defaults=function(n){if(n)for(var i in n)Lo[i]=n[i];return Lo},s.disable=function(n,i){ga=0,ee.forEach(function(a){return a[i?"kill":"disable"](n)}),je(ne,"wheel",Ms),je(me,"scroll",Ms),clearInterval(Co),je(me,"touchcancel",xi),je(pe,"touchstart",xi),Do(je,me,"pointerdown,touchstart,mousedown",qd),Do(je,me,"pointerup,touchend,mouseup",$d),yl.kill(),Po(je);for(var r=0;r<ie.length;r+=3)Io(je,ie[r],ie[r+1]),Io(je,ie[r],ie[r+2])},s.enable=function(){if(ne=window,me=document,Vn=me.documentElement,pe=me.body,Lt){if(Va=Lt.utils.toArray,Ta=Lt.utils.clamp,Du=Lt.core.context||xi,gc=Lt.core.suppressOverwrites||xi,fh=ne.history.scrollRestoration||"auto",Uu=ne.pageYOffset||0,Lt.core.globals("ScrollTrigger",s),pe){ga=1,Bs=document.createElement("div"),Bs.style.height="100vh",Bs.style.position="absolute",sm(),rb(),Fe.register(Lt),s.isTouch=Fe.isTouch,Qi=Fe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Pu=Fe.isTouch===1,Ke(ne,"wheel",Ms),dh=[ne,me,Vn,pe],Lt.matchMedia?(s.matchMedia=function(u){var f=Lt.matchMedia(),_;for(_ in u)f.add(_,u[_]);return f},Lt.addEventListener("matchMediaInit",function(){im(),xh()}),Lt.addEventListener("matchMediaRevert",function(){return nm()}),Lt.addEventListener("matchMedia",function(){Vr(0,1),is("matchMedia")}),Lt.matchMedia().add("(orientation: portrait)",function(){return yc(),yc})):console.warn("Requires GSAP 3.11.0 or later"),yc(),Ke(me,"scroll",Ms);var n=pe.hasAttribute("style"),i=pe.style,r=i.borderTopStyle,a=Lt.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",o=Ni(pe),Ye.m=Math.round(o.top+Ye.sc())||0,yn.m=Math.round(o.left+yn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(pe.setAttribute("style",""),pe.removeAttribute("style")),Co=setInterval(Kd,250),Lt.delayedCall(.5,function(){return Ro=0}),Ke(me,"touchcancel",xi),Ke(pe,"touchstart",xi),Do(Ke,me,"pointerdown,touchstart,mousedown",qd),Do(Ke,me,"pointerup,touchend,mouseup",$d),Ru=Lt.utils.checkPrefix("transform"),nl.push(Ru),ws=an(),yl=Lt.delayedCall(.2,Vr).pause(),Ts=[me,"visibilitychange",function(){var u=ne.innerWidth,f=ne.innerHeight;me.hidden?(Vd=u,Wd=f):(Vd!==u||Wd!==f)&&ya()},me,"DOMContentLoaded",Vr,ne,"load",Vr,ne,"resize",ya],Po(Ke),ee.forEach(function(u){return u.enable(0,1)}),l=0;l<ie.length;l+=3)Io(je,ie[l],ie[l+1]),Io(je,ie[l],ie[l+2])}else if(me){var c=function u(){s.enable(),me.removeEventListener("DOMContentLoaded",u)};me.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(vc=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Co)||(Co=i)&&setInterval(Kd,i),"ignoreMobileResize"in n&&(Pu=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Po(je)||Po(Ke,n.autoRefreshEvents||"none"),Xp=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=wn(n),a=ie.indexOf(r),o=es(r);~a&&ie.splice(a,o?6:2),i&&(o?wi.unshift(ne,i,pe,i,Vn,i):wi.unshift(r,i))},s.clearMatchMedia=function(n){ee.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var a=(Hn(n)?wn(n):n).getBoundingClientRect(),o=a[r?$r:Zr]*i||0;return r?a.right-o>0&&a.left+o<ne.innerWidth:a.bottom-o>0&&a.top+o<ne.innerHeight},s.positionInViewport=function(n,i,r){Hn(n)&&(n=wn(n));var a=n.getBoundingClientRect(),o=a[r?$r:Zr],l=i==null?o/2:i in bl?bl[i]*o:~i.indexOf("%")?parseFloat(i)*o/100:parseFloat(i)||0;return r?(a.left+l)/ne.innerWidth:(a.top+l)/ne.innerHeight},s.killAll=function(n){if(ee.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=ns.killAll||[];ns={},i.forEach(function(r){return r()})}},s})();te.version="3.15.1";te.saveStyles=function(s){return s?Va(s).forEach(function(t){if(t&&t.style){var e=zn.indexOf(t);e>=0&&zn.splice(e,5),zn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Lt.core.getCache(t),Du())}}):zn};te.revert=function(s,t){return xh(!s,t)};te.create=function(s,t){return new te(s,t)};te.refresh=function(s){return s?ya(!0):(ws||te.register())&&Vr(!0)};te.update=function(s){return++ie.cache&&Gi(s===!0?2:0)};te.clearScrollMemory=rm;te.maxScroll=function(s,t){return Ei(s,t?yn:Ye)};te.getScrollFunc=function(s,t){return Sr(wn(s),t?yn:Ye)};te.getById=function(s){return Lu[s]};te.getAll=function(){return ee.filter(function(s){return s.vars.id!=="ScrollSmoother"})};te.isScrolling=function(){return!!li};te.snapDirectional=vh;te.addEventListener=function(s,t){var e=ns[s]||(ns[s]=[]);~e.indexOf(t)||e.push(t)};te.removeEventListener=function(s,t){var e=ns[s],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};te.batch=function(s,t){var e=[],n={},i=t.interval||.016,r=t.batchMax||1e9,a=function(c,u){var f=[],_=[],h=Lt.delayedCall(i,function(){u(f,_),f=[],_=[]}).pause();return function(g){f.length||h.restart(!0),f.push(g.trigger),_.push(g),r<=f.length&&h.progress(1)}},o;for(o in t)n[o]=o.substr(0,2)==="on"&&ln(t[o])&&o!=="onRefreshInit"?a(o,t[o]):t[o];return ln(r)&&(r=r(),Ke(te,"refresh",function(){return r=t.batchMax()})),Va(s).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,e.push(te.create(c))}),e};var rf=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},bc=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Fe.isTouch?" pinch-zoom":""):"none",t===Vn&&s(pe,e)},Fo={auto:1,scroll:1},_b=function(t){var e=t.event,n=t.target,i=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,a=r._gsap||Lt.core.getCache(r),o=an(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;r&&r!==pe&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(Fo[(l=ii(r)).overflowY]||Fo[l.overflowX]));)r=r.parentNode;a._isScroll=r&&r!==n&&!es(r)&&(Fo[(l=ii(r)).overflowY]||Fo[l.overflowX]),a._isScrollT=o}(a._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},om=function(t,e,n,i){return Fe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&_b,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Ke(me,Fe.eventTypes[0],af,!1,!0)},onDisable:function(){return je(me,Fe.eventTypes[0],af,!0)}})},gb=/(input|label|select|textarea)/i,sf,af=function(t){var e=gb.test(t.target.tagName);(e||sf)&&(t._gsapAllow=!0,sf=e)},vb=function(t){Fr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,r=e.allowNestedScroll,a=e.onRelease,o,l,c=wn(t.target)||Vn,u=Lt.core.globals().ScrollSmoother,f=u&&u.get(),_=Qi&&(t.content&&wn(t.content)||f&&t.content!==!1&&!f.smooth()&&f.content()),h=Sr(c,Ye),g=Sr(c,yn),m=1,p=(Fe.isTouch&&ne.visualViewport?ne.visualViewport.scale*ne.visualViewport.width:ne.outerWidth)/ne.innerWidth,d=0,x=ln(i)?function(){return i(o)}:function(){return i||2.8},S,y,A=om(c,t.type,!0,r),D=function(){return y=!1},T=xi,L=xi,E=function(){l=Ei(c,Ye),L=Ta(Qi?1:0,l),n&&(T=Ta(0,Ei(c,yn))),S=jr},w=function(){_._gsap.y=va(parseFloat(_._gsap.y)+h.offset)+"px",_.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(_._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(y){requestAnimationFrame(D);var W=va(o.deltaY/2),H=L(h.v-W);if(_&&H!==h.v+h.offset){h.offset=H-h.v;var F=va((parseFloat(_&&_._gsap.y)||0)-h.offset);_.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+F+", 0, 1)",_._gsap.y=F+"px",h.cacheID=ie.cache,Gi()}return!0}h.offset&&w(),y=!0},R,O,b,k,Y=function(){E(),R.isActive()&&R.vars.scrollY>l&&(h()>l?R.progress(1)&&h(l):R.resetTo("scrollY",l))};return _&&Lt.set(_,{y:"+=0"}),t.ignoreCheck=function(B){return Qi&&B.type==="touchmove"&&N()||m>1.05&&B.type!=="touchstart"||o.isGesturing||B.touches&&B.touches.length>1},t.onPress=function(){y=!1;var B=m;m=va((ne.visualViewport&&ne.visualViewport.scale||1)/p),R.pause(),B!==m&&bc(c,m>1.01?!0:n?!1:"x"),O=g(),b=h(),E(),S=jr},t.onRelease=t.onGestureStart=function(B,W){if(h.offset&&w(),!W)k.restart(!0);else{ie.cache++;var H=x(),F,V;n&&(F=g(),V=F+H*.05*-B.velocityX/.227,H*=rf(g,F,V,Ei(c,yn)),R.vars.scrollX=T(V)),F=h(),V=F+H*.05*-B.velocityY/.227,H*=rf(h,F,V,Ei(c,Ye)),R.vars.scrollY=L(V),R.invalidate().duration(H).play(.01),(Qi&&R.vars.scrollY>=l||F>=l-1)&&Lt.to({},{onUpdate:Y,duration:H})}a&&a(B)},t.onWheel=function(){R._ts&&R.pause(),an()-d>1e3&&(S=0,d=an())},t.onChange=function(B,W,H,F,V){if(jr!==S&&E(),W&&n&&g(T(F[2]===W?O+(B.startX-B.x):g()+W-F[1])),H){h.offset&&w();var Z=V[2]===H,_t=Z?b+B.startY-B.y:h()+H-V[1],q=L(_t);Z&&_t!==q&&(b+=q-_t),h(q)}(H||W)&&Gi()},t.onEnable=function(){bc(c,n?!1:"x"),te.addEventListener("refresh",Y),Ke(ne,"resize",Y),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=g.smooth=!1),A.enable()},t.onDisable=function(){bc(c,!0),je(ne,"resize",Y),te.removeEventListener("refresh",Y),A.kill()},t.lockAxis=t.lockAxis!==!1,o=new Fe(t),o.iOS=Qi,Qi&&!h()&&h(1),Qi&&Lt.ticker.add(xi),k=o._dc,R=Lt.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:am(h,h(),function(){return R.pause()})},onUpdate:Gi,onComplete:k.vars.onComplete}),o};te.sort=function(s){if(ln(s))return ee.sort(s);var t=ne.pageYOffset||0;return te.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ne.innerHeight}),ee.sort(s||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};te.observe=function(s){return new Fe(s)};te.normalizeScroll=function(s){if(typeof s>"u")return mn;if(s===!0&&mn)return mn.enable();if(s===!1){mn&&mn.kill(),mn=s;return}var t=s instanceof Fe?s:vb(s);return mn&&mn.target===t.target&&mn.kill(),es(t.target)&&(mn=t),t};te.core={_getVelocityProp:Cu,_inputObserver:om,_scrollers:ie,_proxies:wi,bridge:{ss:function(){li||is("scrollStart"),li=an()},ref:function(){return sn}}};Zp()&&Lt.registerPlugin(te);tr.registerPlugin(te);const Nu=[{id:"scene-reveal",num:"01",label:"Macro Reveal"},{id:"scene-explosion",num:"02",label:"HyperMotion Explosion"},{id:"scene-orbit",num:"03",label:"Dynamic Orbit"},{id:"scene-impact",num:"04",label:"Energy Impact"},{id:"scene-hero-final",num:"05",label:"Final Hero"}];class xb{constructor({sceneManager:t,onSceneChange:e,onReelStateChange:n}){this.sceneManager=t,this.onSceneChange=e||(()=>{}),this.onReelStateChange=n||(()=>{}),this.activeSceneIndex=0,this.scrollTriggers=[],this.reelTimeline=null,this.introTimeline=null}_isCompactViewport(){return window.matchMedia("(max-width: 960px)").matches}init(){this.destroy(),this.playOpeningHero(),this._setupScrollChoreography()}playOpeningHero(){const t=this.sceneManager.rigState;this.introTimeline&&this.introTimeline.kill();const e=this._isCompactViewport(),n=e?0:.94,i=e?.52:.02;tr.set(t,{camX:0,camY:0,camZ:6.2,camFov:44,orbitRadius:0,orbitYaw:0,orbitPitch:0,prodX:n,prodY:i-.15,prodZ:-1.8,prodRotX:.14,prodRotY:-.32,prodRotZ:-.05,prodScale:.68,darknessReveal:.06,studioExposure:1.08,beamProgress:0,beamIntensity:0,lightSweepPos:-.5,lightSweepIntensity:0,rimIntensity:.85,floorOpacity:0,explodeAmount:0,strataBurst:0,shockProgress:0,shockIntensity:0,shockDistort:0,impactWave:0,burstAmount:0,radialShock:0,streakIntensity:0,shakeAmp:0});const r=tr.timeline({defaults:{ease:"power3.out"}});r.to(t,{beamProgress:1,beamIntensity:1.15,duration:.45,ease:"power4.out"}).to(t,{darknessReveal:1,prodZ:.25,prodY:i,prodRotX:.03,prodRotY:-.06,prodRotZ:0,prodScale:e?.74:.98,camZ:4.45,camFov:39,duration:1.05,ease:"expo.out"},"-=0.18").to(t,{beamIntensity:0,duration:.45},"<+0.15").to(t,{lightSweepPos:1.45,lightSweepIntensity:1.25,duration:.85,ease:"power2.inOut"},"<+0.15").to(t,{lightSweepIntensity:0,prodZ:0,prodScale:e?.72:.96,duration:.5}),this.introTimeline=r}_setupScrollChoreography(){const t=this.sceneManager.rigState,e=this._isCompactViewport(),n=(o,l,c)=>{const u=document.querySelector(o);if(!u)return;const f=tr.timeline({scrollTrigger:{trigger:u,start:"top 72%",end:"bottom 28%",scrub:.9,onEnter:()=>this._setScene(l),onEnterBack:()=>this._setScene(l)}});c(f,u),f.scrollTrigger&&this.scrollTriggers.push(f.scrollTrigger)},i=document.querySelector("#hero");if(i){const o=te.create({trigger:i,start:"top 60%",end:"bottom 40%",onEnterBack:()=>{this._setScene(0),tr.to(t,{camX:0,camY:0,camZ:4.45,camFov:39,orbitRadius:0,prodX:e?0:.94,prodY:e?.52:.02,prodZ:0,prodRotX:.03,prodRotY:-.06,prodRotZ:0,prodScale:e?.72:.96,darknessReveal:1,explodeAmount:0,strataBurst:0,floorOpacity:0,shockIntensity:0,shockDistort:0,burstAmount:0,radialShock:0,streakIntensity:0,duration:.7,ease:"power3.out"})}});this.scrollTriggers.push(o)}n("#scene-reveal",0,o=>{const l=e?0:.24;o.to(t,{darknessReveal:.05,ambientOpacity:.12,floorOpacity:0,explodeAmount:0,strataBurst:0,orbitRadius:0,camZ:6.4,camFov:45,prodX:l,prodY:0,prodZ:-2.1,prodRotX:.18,prodRotY:-.36,prodScale:.72,beamProgress:0,beamIntensity:0,lightSweepPos:-.65,lightSweepIntensity:0,duration:.18}).to(t,{beamProgress:1,beamIntensity:1.35,duration:.22,ease:"power4.out"}).to(t,{darknessReveal:1,beamIntensity:0,camZ:3.45,camFov:33,prodZ:.42,prodRotX:.02,prodRotY:.08,prodScale:e?1.02:1.14,lightSweepPos:1.45,lightSweepIntensity:1.45,rimIntensity:1.1,duration:.42,ease:"expo.out"}).to(t,{shakeAmp:.11,prodZ:.28,duration:.08}).to(t,{shakeAmp:0,lightSweepIntensity:0,duration:.14})}),n("#scene-explosion",1,o=>{o.to(t,{orbitRadius:0,darknessReveal:1,floorOpacity:0,camZ:4.2,camFov:41,prodX:0,prodY:0,prodZ:.75,prodScale:e?1.04:1.18,prodRotY:-.22,prodRotX:-.1,explodeAmount:1,strataBurst:1,burstAmount:1,streakIntensity:.85,rimIntensity:1.2,duration:.35,ease:"power4.out"}).to(t,{prodRotY:.18,prodRotX:.08,prodZ:.95,camZ:3.85,explodeAmount:1.15,strataBurst:1.1,duration:.35,ease:"none"}).to(t,{explodeAmount:0,strataBurst:0,burstAmount:0,streakIntensity:0,prodZ:0,prodRotX:0,prodRotY:0,prodScale:e?.92:1,camZ:4.4,duration:.3,ease:"expo.inOut"})}),n("#scene-orbit",2,o=>{o.to(t,{explodeAmount:0,strataBurst:0,burstAmount:0,streakIntensity:0,prodX:0,prodY:.08,prodZ:0,prodRotX:.04,prodRotY:-.15,prodScale:e?.9:1,floorOpacity:.95,orbitRadius:e?4.6:4.2,orbitYaw:-.58,orbitPitch:.14,camFov:38,rimAngle:-1.4,rimIntensity:1.25,duration:.25}).to(t,{orbitYaw:0,orbitPitch:.28,orbitRadius:e?3.85:3.45,camFov:34,prodRotY:.08,prodY:.16,rimAngle:.8,duration:.35,ease:"power2.inOut"}).to(t,{orbitYaw:.58,orbitPitch:.1,orbitRadius:e?4.4:4.1,camFov:40,prodRotY:.22,prodRotX:-.05,prodY:.04,rimAngle:2.9,duration:.4,ease:"power2.out"})}),n("#scene-impact",3,o=>{o.to(t,{orbitRadius:0,floorOpacity:0,camX:0,camY:0,camZ:4.5,camFov:44,prodX:0,prodY:0,prodZ:-3.1,prodScale:.65,prodRotY:-.25,shockProgress:0,shockIntensity:0,shockDistort:0,impactWave:0,radialShock:0,streakIntensity:0,duration:.2}).to(t,{prodZ:.55,prodScale:e?1.04:1.18,prodRotY:.04,camZ:3.7,camFov:36,shockProgress:.38,shockIntensity:1.55,shockDistort:1,impactWave:.55,radialShock:.7,streakIntensity:.95,shakeAmp:.22,duration:.28,ease:"expo.in"}).to(t,{shockProgress:1,shockIntensity:0,shockDistort:0,impactWave:1.15,radialShock:1,streakIntensity:0,shakeAmp:.04,prodZ:.08,prodScale:e?.92:1.02,camZ:4.35,camFov:40,duration:.38,ease:"power3.out"}).to(t,{shakeAmp:0,radialShock:0,impactWave:0,duration:.14})});const r=document.querySelector("#benefits"),a=document.querySelector("#purchase");if(r&&a){const o=te.create({trigger:r,endTrigger:a,start:"top 65%",end:"bottom bottom",onEnter:()=>this._enterFinalHero(!1),onEnterBack:()=>this._enterFinalHero(!1)});this.scrollTriggers.push(o);const l=te.create({trigger:a,start:"top 72%",end:"bottom bottom",onEnter:()=>this._enterFinalHero(!0),onLeaveBack:()=>this._enterFinalHero(!1)});this.scrollTriggers.push(l)}}_enterFinalHero(t){this._setScene(4);const e=this.sceneManager.rigState,n=this._isCompactViewport();tr.to(e,{orbitRadius:0,orbitYaw:0,orbitPitch:0,floorOpacity:t?.45:0,explodeAmount:0,strataBurst:0,burstAmount:0,radialShock:0,streakIntensity:0,shockIntensity:0,shockDistort:0,impactWave:0,shakeAmp:0,darknessReveal:1,studioExposure:1.08,rimIntensity:.72,rimAngle:.65,camX:0,camY:0,camZ:t?4.25:4.65,camFov:39,prodX:t?n?0:-.72:n?0:.88,prodY:t?n?.18:.02:n?.16:0,prodZ:t?.15:-.15,prodRotX:.02,prodRotY:t?.08:-.09,prodRotZ:0,prodScale:t?n?.92:1.04:n?.74:.86,duration:.9,ease:"power3.out"})}_setScene(t){this.activeSceneIndex!==t&&(this.activeSceneIndex=t,this.onSceneChange(t,Nu[t]))}jumpToScene(t){const e=Nu[t];if(!e)return;const n=t===4?"#purchase":`#${e.id}`,i=document.querySelector(n);i&&i.scrollIntoView({behavior:"smooth",block:"center"})}playCommercialReel(){if(this.reelTimeline){this.reelTimeline.kill(),this.reelTimeline=null,this.onReelStateChange(!1);return}const t=this.sceneManager.rigState,e=this._isCompactViewport();this.onReelStateChange(!0);const n=tr.timeline({onComplete:()=>{this.reelTimeline=null,this.onReelStateChange(!1)}});n.call(()=>this._setScene(0)).set(t,{orbitRadius:0,floorOpacity:0,explodeAmount:0,strataBurst:0,shockIntensity:0,shockDistort:0,darknessReveal:.03,ambientOpacity:.08,camX:0,camY:0,camZ:6.5,camFov:45,prodX:0,prodY:0,prodZ:-2.2,prodRotX:.18,prodRotY:-.35,prodScale:.7,beamProgress:0,beamIntensity:0,lightSweepPos:-.6,lightSweepIntensity:0}).to(t,{beamProgress:1,beamIntensity:1.35,duration:.65,ease:"power4.out"}).to(t,{darknessReveal:1,ambientOpacity:.45,beamIntensity:0,camZ:3.45,camFov:33,prodZ:.4,prodRotX:.02,prodRotY:.06,prodScale:e?1:1.14,lightSweepPos:1.45,lightSweepIntensity:1.5,duration:1.35,ease:"expo.out"}).to(t,{shakeAmp:.12,prodZ:.25,duration:.12}).to(t,{shakeAmp:0,lightSweepIntensity:0,duration:.35}).call(()=>this._setScene(1)).to(t,{prodZ:.85,prodScale:e?1.04:1.18,prodRotY:-.2,prodRotX:-.1,explodeAmount:1.1,strataBurst:1.05,burstAmount:1,streakIntensity:.9,camZ:4.1,duration:.9,ease:"power4.out"}).to(t,{prodRotY:.2,prodRotX:.08,explodeAmount:1.2,duration:1.1,ease:"none"}).to(t,{explodeAmount:0,strataBurst:0,burstAmount:0,streakIntensity:0,prodZ:0,prodRotX:0,prodRotY:0,prodScale:e?.92:1,duration:.85,ease:"expo.inOut"}).call(()=>this._setScene(2)).to(t,{floorOpacity:.95,orbitRadius:e?4.5:4,orbitYaw:-.6,orbitPitch:.14,camFov:38,rimAngle:-1.4,rimIntensity:1.25,duration:.7,ease:"power2.out"}).to(t,{orbitYaw:.6,orbitPitch:.24,orbitRadius:e?3.9:3.5,camFov:34,rimAngle:2.8,prodRotY:.18,duration:2.1,ease:"power1.inOut"}).call(()=>this._setScene(3)).to(t,{orbitRadius:0,floorOpacity:0,camZ:4.5,camFov:44,prodZ:-3,prodScale:.65,prodRotY:-.22,duration:.45,ease:"power2.in"}).to(t,{prodZ:.55,prodScale:e?1.05:1.18,prodRotY:.04,camZ:3.7,camFov:36,shockProgress:.4,shockIntensity:1.55,shockDistort:1,impactWave:.6,radialShock:.75,streakIntensity:.95,shakeAmp:.22,duration:.5,ease:"expo.in"}).to(t,{shockProgress:1,shockIntensity:0,shockDistort:0,impactWave:1.15,radialShock:1,streakIntensity:0,shakeAmp:0,duration:.95,ease:"power3.out"}).call(()=>this._setScene(4)).to(t,{radialShock:0,impactWave:0,floorOpacity:.45,camX:0,camY:0,camZ:4.35,camFov:39,prodX:e?0:.78,prodY:e?.14:.02,prodZ:.05,prodRotX:.02,prodRotY:-.06,prodScale:e?.9:1,rimIntensity:.75,duration:1.1,ease:"power3.out"}),this.reelTimeline=n}destroy(){this.introTimeline&&this.introTimeline.kill(),this.reelTimeline&&this.reelTimeline.kill();for(const t of this.scrollTriggers)t.kill();this.scrollTriggers=[]}}function ko(s){const t=(s||"").trim();return t?/^https?:\/\//i.test(t)?t:/^[\w.-]+\.[a-z]{2,}/i.test(t)?`https://${t}`:"":""}function yb(s,t,e){const n=(s||"").replace(/[^\d]/g,"");if(!n)return"";const i=(t||"Halo, saya tertarik dengan {productName}.").replace(/\{productName\}/gi,e.productName||"").replace(/\{brandName\}/gi,e.brandName||"");return`https://wa.me/${n}?text=${encodeURIComponent(i)}`}function lm(s){var o,l;const t=[],e=yb(s.whatsappNumber,s.whatsappMessage,s);e&&t.push({id:"whatsapp",label:"Order via WhatsApp",shortLabel:"WhatsApp",url:e,isPrimary:!0});const n=ko(s.shopeeUrl);n&&t.push({id:"shopee",label:"Buy on Shopee",shortLabel:"Shopee",url:n,isPrimary:t.length===0});const i=ko(s.tokopediaUrl);i&&t.push({id:"tokopedia",label:"Buy on Tokopedia",shortLabel:"Tokopedia",url:i,isPrimary:t.length===0});const r=ko(s.tiktokShopUrl);r&&t.push({id:"tiktok",label:"Buy on TikTok Shop",shortLabel:"TikTok Shop",url:r,isPrimary:t.length===0});const a=ko(s.otherPurchaseUrl);return a&&t.push({id:"other",label:((o=s.otherPurchaseLabel)==null?void 0:o.trim())||"Official Store",shortLabel:((l=s.otherPurchaseLabel)==null?void 0:l.trim())||"Store",url:a,isPrimary:t.length===0}),t}function er(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Mc(s,{compact:t=!1}={}){const e=lm(s);if(e.length===0)return`
      <div class="purchase-empty-note">
        <button type="button" class="btn btn-primary js-open-studio" data-studio-tab="pricing">
          Configure Purchase Links in Studio
        </button>
        <span class="empty-hint">Empty WhatsApp &amp; marketplace links are hidden automatically.</span>
      </div>
    `;const n=t?e.slice(0,2):e;return`
    <div class="purchase-btn-group ${t?"is-compact":""}">
      ${n.map(i=>`
          <a
            href="${er(i.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn ${i.isPrimary?"btn-primary":"btn-secondary"} purchase-link channel-${i.id}"
            data-channel="${i.id}"
          >
            <span>${er(i.label)}</span>
            <span class="btn-arrow" aria-hidden="true">&#8599;</span>
          </a>
        `).join("")}
      ${t&&e.length>2?`<a href="#purchase" class="btn btn-secondary btn-sm">+${e.length-2} More</a>`:""}
    </div>
  `}function Sb(s,t){if(!s)return;const e=lm(t),n=`${t.currencySymbol||""} ${t.productPrice||""}`.trim();if(e.length===0){s.innerHTML=`
      <div class="sticky-bar-inner">
        <div class="sticky-meta">
          <span class="sticky-brand">${er(t.brandName)}</span>
          <strong class="sticky-price">${er(n)}</strong>
        </div>
        <button type="button" class="btn btn-primary btn-sm js-open-studio" data-studio-tab="pricing">
          Add Buy Links
        </button>
      </div>
    `;return}const i=e[0];s.innerHTML=`
    <div class="sticky-bar-inner">
      <div class="sticky-meta">
        <span class="sticky-brand">${er(t.productName)}</span>
        <strong class="sticky-price">${er(n)}</strong>
      </div>
      <div class="sticky-actions">
        <a
          href="${er(i.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-sm purchase-link channel-${i.id}"
          data-channel="${i.id}"
        >
          ${er(i.shortLabel)} &#8599;
        </a>
        ${e.length>1?`<a href="#purchase" class="btn btn-secondary btn-sm">All (${e.length})</a>`:""}
      </div>
    </div>
  `}function Te(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function bb(s){const t=Kr[s.themeId]||Kr.obsidian,e=document.documentElement;e.style.setProperty("--bg-primary",t.bgPrimary),e.style.setProperty("--bg-secondary",t.bgSecondary),e.style.setProperty("--bg-elevated",t.bgElevated),e.style.setProperty("--surface-glass",t.surfaceGlass),e.style.setProperty("--text-primary",t.textPrimary),e.style.setProperty("--text-muted",t.textMuted),e.style.setProperty("--border-subtle",t.borderSubtle),e.style.setProperty("--accent-primary",s.accentColor||"#00e5ff"),e.style.setProperty("--accent-secondary",s.secondaryAccentColor||"#8b5cf6")}function Fu(s,t){bb(s);const e=document.getElementById("nav-brand-label");e&&(e.textContent=s.brandName||"STUDIO");const n=document.getElementById("hero-copy-slot");n&&(n.innerHTML=`
      <div class="eyebrow-pill">
        <span class="pulse-dot"></span>
        <span>${Te(s.brandName)} &middot; ${Te(s.tagline)}</span>
      </div>
      <h1 class="hero-title">${Te(s.mainHeadline)}</h1>
      <p class="hero-product-name">${Te(s.productName)}</p>
      <p class="hero-desc">${Te(s.productDescription)}</p>
      <div class="hero-actions">
        ${Mc(s,{compact:!0})}
        <button type="button" class="btn btn-ghost js-play-reel">
          <span class="reel-icon">&#9654;</span> Play 5-Scene Commercial Reel
        </button>
      </div>
      <div class="hero-telemetry">
        <span>2.5D Single-Asset WebGL Engine</span>
        <span>${t?`${t.originalWidth}&times;${t.originalHeight}px Alpha Asset`:"Loading Asset..."}</span>
      </div>
    `);const i=document.getElementById("scene-explosion-note");i&&t&&(i.textContent=t.segmentationNote);const r=document.getElementById("benefits-grid");r&&(r.innerHTML=(s.benefits||[]).map((u,f)=>`
        <article class="glass-card benefit-card">
          <span class="card-index">0${f+1}</span>
          <h3>${Te(u.title)}</h3>
          <p>${Te(u.description)}</p>
        </article>
      `).join(""));const a=document.getElementById("specs-list");a&&(a.innerHTML=(s.specifications||[]).map(u=>`
        <div class="spec-row">
          <dt class="spec-label">${Te(u.label)}</dt>
          <dd class="spec-value">${Te(u.value)}</dd>
        </div>
      `).join(""));const o=document.getElementById("pricing-card-slot");if(o){const u=Te(s.currencySymbol||""),f=Te(s.productPrice||""),_=(s.originalPrice||"").trim(),h=(s.promotionText||"").trim();o.innerHTML=`
      <div class="pricing-card glass-card">
        ${h?`<div class="promo-badge">${Te(h)}</div>`:""}
        <div class="pricing-header">
          <span class="pricing-brand">${Te(s.brandName)}</span>
          <h3>${Te(s.productName)}</h3>
        </div>
        <div class="pricing-values">
          ${_?`<span class="price-original">${u} ${Te(_)}</span>`:""}
          <div class="price-current">${u} ${f}</div>
        </div>
        <p class="pricing-desc">${Te(s.productDescription)}</p>
        <div class="pricing-actions">
          ${Mc(s)}
        </div>
      </div>
    `}const l=document.getElementById("faq-list");l&&(l.innerHTML=(s.faqs||[]).map((u,f)=>`
        <details class="faq-item glass-card" ${f===0?"open":""}>
          <summary>${Te(u.question)}</summary>
          <p>${Te(u.answer)}</p>
        </details>
      `).join(""));const c=document.getElementById("final-purchase-slot");if(c){const u=Te(s.currencySymbol||"");c.innerHTML=`
      <span class="scene-kicker">SCENE 05 &middot; FINAL HERO LOCKUP</span>
      <h2 class="final-brand-title">${Te(s.brandName)}</h2>
      <p class="final-product-subtitle">${Te(s.productName)}</p>
      <div class="final-price-row">
        <span class="final-price">${u} ${Te(s.productPrice)}</span>
        ${s.originalPrice?`<span class="final-price-strike">${u} ${Te(s.originalPrice)}</span>`:""}
      </div>
      <div class="final-cta-wrap">
        ${Mc(s)}
      </div>
    `}Sb(document.getElementById("sticky-mobile-bar"),s)}var Bo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Mb(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}function zo(s){throw new Error('Could not dynamically require "'+s+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var Ec={exports:{}};/*!

JSZip v3.10.2 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/var of;function Eb(){return of||(of=1,(function(s,t){(function(e){s.exports=e()})(function(){return(function e(n,i,r){function a(c,u){if(!i[c]){if(!n[c]){var f=typeof zo=="function"&&zo;if(!u&&f)return f(c,!0);if(o)return o(c,!0);var _=new Error("Cannot find module '"+c+"'");throw _.code="MODULE_NOT_FOUND",_}var h=i[c]={exports:{}};n[c][0].call(h.exports,function(g){var m=n[c][1][g];return a(m||g)},h,h.exports,e,n,i,r)}return i[c].exports}for(var o=typeof zo=="function"&&zo,l=0;l<r.length;l++)a(r[l]);return a})({1:[function(e,n,i){var r=e("./utils"),a=e("./support"),o="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";i.encode=function(l){for(var c,u,f,_,h,g,m,p=[],d=0,x=l.length,S=x,y=r.getTypeOf(l)!=="string";d<l.length;)S=x-d,f=y?(c=l[d++],u=d<x?l[d++]:0,d<x?l[d++]:0):(c=l.charCodeAt(d++),u=d<x?l.charCodeAt(d++):0,d<x?l.charCodeAt(d++):0),_=c>>2,h=(3&c)<<4|u>>4,g=1<S?(15&u)<<2|f>>6:64,m=2<S?63&f:64,p.push(o.charAt(_)+o.charAt(h)+o.charAt(g)+o.charAt(m));return p.join("")},i.decode=function(l){var c,u,f,_,h,g,m=0,p=0,d="data:";if(l.substr(0,d.length)===d)throw new Error("Invalid base64 input, it looks like a data url.");var x,S=3*(l=l.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(l.charAt(l.length-1)===o.charAt(64)&&S--,l.charAt(l.length-2)===o.charAt(64)&&S--,S%1!=0)throw new Error("Invalid base64 input, bad content length.");for(x=a.uint8array?new Uint8Array(0|S):new Array(0|S);m<l.length;)c=o.indexOf(l.charAt(m++))<<2|(_=o.indexOf(l.charAt(m++)))>>4,u=(15&_)<<4|(h=o.indexOf(l.charAt(m++)))>>2,f=(3&h)<<6|(g=o.indexOf(l.charAt(m++))),x[p++]=c,h!==64&&(x[p++]=u),g!==64&&(x[p++]=f);return x}},{"./support":30,"./utils":32}],2:[function(e,n,i){var r=e("./external"),a=e("./stream/DataWorker"),o=e("./stream/Crc32Probe"),l=e("./stream/DataLengthProbe");function c(u,f,_,h,g){this.compressedSize=u,this.uncompressedSize=f,this.crc32=_,this.compression=h,this.compressedContent=g}c.prototype={getContentWorker:function(){var u=new a(r.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")),f=this;return u.on("end",function(){if(this.streamInfo.data_length!==f.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),u},getCompressedWorker:function(){return new a(r.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},c.createWorkerFrom=function(u,f,_){return u.pipe(new o).pipe(new l("uncompressedSize")).pipe(f.compressWorker(_)).pipe(new l("compressedSize")).withStreamInfo("compression",f)},n.exports=c},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(e,n,i){var r=e("./stream/GenericWorker");i.STORE={magic:"\0\0",compressWorker:function(){return new r("STORE compression")},uncompressWorker:function(){return new r("STORE decompression")}},i.DEFLATE=e("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(e,n,i){var r=e("./utils"),a=(function(){for(var o,l=[],c=0;c<256;c++){o=c;for(var u=0;u<8;u++)o=1&o?3988292384^o>>>1:o>>>1;l[c]=o}return l})();n.exports=function(o,l){return o!==void 0&&o.length?r.getTypeOf(o)!=="string"?(function(c,u,f,_){var h=a,g=_+f;c^=-1;for(var m=_;m<g;m++)c=c>>>8^h[255&(c^u[m])];return-1^c})(0|l,o,o.length,0):(function(c,u,f,_){var h=a,g=_+f;c^=-1;for(var m=_;m<g;m++)c=c>>>8^h[255&(c^u.charCodeAt(m))];return-1^c})(0|l,o,o.length,0):0}},{"./utils":32}],5:[function(e,n,i){i.base64=!1,i.binary=!1,i.dir=!1,i.createFolders=!0,i.date=null,i.compression=null,i.compressionOptions=null,i.comment=null,i.unixPermissions=null,i.dosPermissions=null},{}],6:[function(e,n,i){var r=null;r=typeof Promise<"u"?Promise:e("lie"),n.exports={Promise:r}},{lie:37}],7:[function(e,n,i){var r=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",a=e("pako"),o=e("./utils"),l=e("./stream/GenericWorker"),c=r?"uint8array":"array";function u(f,_){l.call(this,"FlateWorker/"+f),this._pako=null,this._pakoAction=f,this._pakoOptions=_,this.meta={}}i.magic="\b\0",o.inherits(u,l),u.prototype.processChunk=function(f){this.meta=f.meta,this._pako===null&&this._createPako(),this._pako.push(o.transformTo(c,f.data),!1)},u.prototype.flush=function(){l.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},u.prototype.cleanUp=function(){l.prototype.cleanUp.call(this),this._pako=null},u.prototype._createPako=function(){this._pako=new a[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var f=this;this._pako.onData=function(_){f.push({data:_,meta:f.meta})}},i.compressWorker=function(f){return new u("Deflate",f)},i.uncompressWorker=function(){return new u("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(e,n,i){function r(h,g){var m,p="";for(m=0;m<g;m++)p+=String.fromCharCode(255&h),h>>>=8;return p}function a(h,g,m,p,d,x){var S,y,A=h.file,D=h.compression,T=x!==c.utf8encode,L=o.transformTo("string",x(A.name)),E=o.transformTo("string",c.utf8encode(A.name)),w=A.comment,N=o.transformTo("string",x(w)),R=o.transformTo("string",c.utf8encode(w)),O=E.length!==A.name.length,b=R.length!==w.length,k="",Y="",B="",W=A.dir,H=A.date,F={crc32:0,compressedSize:0,uncompressedSize:0};g&&!m||(F.crc32=h.crc32,F.compressedSize=h.compressedSize,F.uncompressedSize=h.uncompressedSize);var V=0;g&&(V|=8),T||!O&&!b||(V|=2048);var Z=0,_t=0;W&&(Z|=16),d==="UNIX"?(_t=798,Z|=(function(tt,mt){var ut=tt;return tt||(ut=mt?16893:33204),(65535&ut)<<16})(A.unixPermissions,W)):(_t=20,Z|=(function(tt){return 63&(tt||0)})(A.dosPermissions)),S=H.getUTCHours(),S<<=6,S|=H.getUTCMinutes(),S<<=5,S|=H.getUTCSeconds()/2,y=H.getUTCFullYear()-1980,y<<=4,y|=H.getUTCMonth()+1,y<<=5,y|=H.getUTCDate(),O&&(Y=r(1,1)+r(u(L),4)+E,k+="up"+r(Y.length,2)+Y),b&&(B=r(1,1)+r(u(N),4)+R,k+="uc"+r(B.length,2)+B);var q="";return q+=`
\0`,q+=r(V,2),q+=D.magic,q+=r(S,2),q+=r(y,2),q+=r(F.crc32,4),q+=r(F.compressedSize,4),q+=r(F.uncompressedSize,4),q+=r(L.length,2),q+=r(k.length,2),{fileRecord:f.LOCAL_FILE_HEADER+q+L+k,dirRecord:f.CENTRAL_FILE_HEADER+r(_t,2)+q+r(N.length,2)+"\0\0\0\0"+r(Z,4)+r(p,4)+L+k+N}}var o=e("../utils"),l=e("../stream/GenericWorker"),c=e("../utf8"),u=e("../crc32"),f=e("../signature");function _(h,g,m,p){l.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=g,this.zipPlatform=m,this.encodeFileName=p,this.streamFiles=h,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}o.inherits(_,l),_.prototype.push=function(h){var g=h.meta.percent||0,m=this.entriesCount,p=this._sources.length;this.accumulate?this.contentBuffer.push(h):(this.bytesWritten+=h.data.length,l.prototype.push.call(this,{data:h.data,meta:{currentFile:this.currentFile,percent:m?(g+100*(m-p-1))/m:100}}))},_.prototype.openedSource=function(h){this.currentSourceOffset=this.bytesWritten,this.currentFile=h.file.name;var g=this.streamFiles&&!h.file.dir;if(g){var m=a(h,g,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:m.fileRecord,meta:{percent:0}})}else this.accumulate=!0},_.prototype.closedSource=function(h){this.accumulate=!1;var g=this.streamFiles&&!h.file.dir,m=a(h,g,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(m.dirRecord),g)this.push({data:(function(p){return f.DATA_DESCRIPTOR+r(p.crc32,4)+r(p.compressedSize,4)+r(p.uncompressedSize,4)})(h),meta:{percent:100}});else for(this.push({data:m.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},_.prototype.flush=function(){for(var h=this.bytesWritten,g=0;g<this.dirRecords.length;g++)this.push({data:this.dirRecords[g],meta:{percent:100}});var m=this.bytesWritten-h,p=(function(d,x,S,y,A){var D=o.transformTo("string",A(y));return f.CENTRAL_DIRECTORY_END+"\0\0\0\0"+r(d,2)+r(d,2)+r(x,4)+r(S,4)+r(D.length,2)+D})(this.dirRecords.length,m,h,this.zipComment,this.encodeFileName);this.push({data:p,meta:{percent:100}})},_.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},_.prototype.registerPrevious=function(h){this._sources.push(h);var g=this;return h.on("data",function(m){g.processChunk(m)}),h.on("end",function(){g.closedSource(g.previous.streamInfo),g._sources.length?g.prepareNextSource():g.end()}),h.on("error",function(m){g.error(m)}),this},_.prototype.resume=function(){return!!l.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},_.prototype.error=function(h){var g=this._sources;if(!l.prototype.error.call(this,h))return!1;for(var m=0;m<g.length;m++)try{g[m].error(h)}catch{}return!0},_.prototype.lock=function(){l.prototype.lock.call(this);for(var h=this._sources,g=0;g<h.length;g++)h[g].lock()},n.exports=_},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(e,n,i){var r=e("../compressions"),a=e("./ZipFileWorker");i.generateWorker=function(o,l,c){var u=new a(l.streamFiles,c,l.platform,l.encodeFileName),f=0;try{o.forEach(function(_,h){f++;var g=(function(x,S){var y=x||S,A=r[y];if(!A)throw new Error(y+" is not a valid compression method !");return A})(h.options.compression,l.compression),m=h.options.compressionOptions||l.compressionOptions||{},p=h.dir,d=h.date;h._compressWorker(g,m).withStreamInfo("file",{name:_,dir:p,date:d,comment:h.comment||"",unixPermissions:h.unixPermissions,dosPermissions:h.dosPermissions}).pipe(u)}),u.entriesCount=f}catch(_){u.error(_)}return u}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(e,n,i){function r(){if(!(this instanceof r))return new r;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var a=new r;for(var o in this)typeof this[o]!="function"&&(a[o]=this[o]);return a}}(r.prototype=e("./object")).loadAsync=e("./load"),r.support=e("./support"),r.defaults=e("./defaults"),r.version="3.10.2",r.loadAsync=function(a,o){return new r().loadAsync(a,o)},r.external=e("./external"),n.exports=r},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(e,n,i){var r=e("./utils"),a=e("./external"),o=e("./utf8"),l=e("./zipEntries"),c=e("./stream/Crc32Probe"),u=e("./nodejsUtils");function f(_){return new a.Promise(function(h,g){var m=_.decompressed.getContentWorker().pipe(new c);m.on("error",function(p){g(p)}).on("end",function(){m.streamInfo.crc32!==_.decompressed.crc32?g(new Error("Corrupted zip : CRC32 mismatch")):h()}).resume()})}n.exports=function(_,h){var g=this;return h=r.extend(h||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:o.utf8decode}),u.isNode&&u.isStream(_)?a.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):r.prepareContent("the loaded zip file",_,!0,h.optimizedBinaryString,h.base64).then(function(m){var p=new l(h);return p.load(m),p}).then(function(m){var p=[a.Promise.resolve(m)],d=m.files;if(h.checkCRC32)for(var x=0;x<d.length;x++)p.push(f(d[x]));return a.Promise.all(p)}).then(function(m){for(var p=m.shift(),d=p.files,x=0;x<d.length;x++){var S=d[x],y=S.fileNameStr,A=r.resolve(S.fileNameStr);g.file(A,S.decompressed,{binary:!0,optimizedBinaryString:!0,date:S.date,dir:S.dir,comment:S.fileCommentStr.length?S.fileCommentStr:null,unixPermissions:S.unixPermissions,dosPermissions:S.dosPermissions,createFolders:h.createFolders}),S.dir||(g.file(A).unsafeOriginalName=y)}return p.zipComment.length&&(g.comment=p.zipComment),g})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(e,n,i){var r=e("../utils"),a=e("../stream/GenericWorker");function o(l,c){a.call(this,"Nodejs stream input adapter for "+l),this._upstreamEnded=!1,this._bindStream(c)}r.inherits(o,a),o.prototype._bindStream=function(l){var c=this;(this._stream=l).pause(),l.on("data",function(u){c.push({data:u,meta:{percent:0}})}).on("error",function(u){c.isPaused?this.generatedError=u:c.error(u)}).on("end",function(){c.isPaused?c._upstreamEnded=!0:c.end()})},o.prototype.pause=function(){return!!a.prototype.pause.call(this)&&(this._stream.pause(),!0)},o.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},n.exports=o},{"../stream/GenericWorker":28,"../utils":32}],13:[function(e,n,i){var r=e("readable-stream").Readable;function a(o,l,c){r.call(this,l),this._helper=o;var u=this;o.on("data",function(f,_){u.push(f)||u._helper.pause(),c&&c(_)}).on("error",function(f){u.emit("error",f)}).on("end",function(){u.push(null)})}e("../utils").inherits(a,r),a.prototype._read=function(){this._helper.resume()},n.exports=a},{"../utils":32,"readable-stream":16}],14:[function(e,n,i){n.exports={isNode:typeof Buffer<"u",newBufferFrom:function(r,a){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(r,a);if(typeof r=="number")throw new Error('The "data" argument must not be a number');return new Buffer(r,a)},allocBuffer:function(r){if(Buffer.alloc)return Buffer.alloc(r);var a=new Buffer(r);return a.fill(0),a},isBuffer:function(r){return Buffer.isBuffer(r)},isStream:function(r){return r&&typeof r.on=="function"&&typeof r.pause=="function"&&typeof r.resume=="function"}}},{}],15:[function(e,n,i){function r(A,D,T){var L,E=o.getTypeOf(D),w=o.extend(T||{},u);w.date=w.date||new Date,w.compression!==null&&(w.compression=w.compression.toUpperCase()),typeof w.unixPermissions=="string"&&(w.unixPermissions=parseInt(w.unixPermissions,8)),w.unixPermissions&&16384&w.unixPermissions&&(w.dir=!0),w.dosPermissions&&16&w.dosPermissions&&(w.dir=!0),w.dir&&(A=d(A)),w.createFolders&&(L=p(A))&&x.call(this,L,!0);var N=E==="string"&&w.binary===!1&&w.base64===!1;T&&T.binary!==void 0||(w.binary=!N),(D instanceof f&&D.uncompressedSize===0||w.dir||!D||D.length===0)&&(w.base64=!1,w.binary=!0,D="",w.compression="STORE",E="string");var R=null;R=D instanceof f||D instanceof l?D:g.isNode&&g.isStream(D)?new m(A,D):o.prepareContent(A,D,w.binary,w.optimizedBinaryString,w.base64);var O=new _(A,R,w);this.files[A]=O}var a=e("./utf8"),o=e("./utils"),l=e("./stream/GenericWorker"),c=e("./stream/StreamHelper"),u=e("./defaults"),f=e("./compressedObject"),_=e("./zipObject"),h=e("./generate"),g=e("./nodejsUtils"),m=e("./nodejs/NodejsStreamInputAdapter"),p=function(A){A.slice(-1)==="/"&&(A=A.substring(0,A.length-1));var D=A.lastIndexOf("/");return 0<D?A.substring(0,D):""},d=function(A){return A.slice(-1)!=="/"&&(A+="/"),A},x=function(A,D){return D=D!==void 0?D:u.createFolders,A=d(A),this.files[A]||r.call(this,A,null,{dir:!0,createFolders:D}),this.files[A]};function S(A){return Object.prototype.toString.call(A)==="[object RegExp]"}var y={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(A){var D,T,L;for(D in this.files)L=this.files[D],(T=D.slice(this.root.length,D.length))&&D.slice(0,this.root.length)===this.root&&A(T,L)},filter:function(A){var D=[];return this.forEach(function(T,L){A(T,L)&&D.push(L)}),D},file:function(A,D,T){if(arguments.length!==1)return A=this.root+A,r.call(this,A,D,T),this;if(S(A)){var L=A;return this.filter(function(w,N){return!N.dir&&L.test(w)})}var E=this.files[this.root+A];return E&&!E.dir?E:null},folder:function(A){if(!A)return this;if(S(A))return this.filter(function(E,w){return w.dir&&A.test(E)});var D=this.root+A,T=x.call(this,D),L=this.clone();return L.root=T.name,L},remove:function(A){A=this.root+A;var D=this.files[A];if(D||(A.slice(-1)!=="/"&&(A+="/"),D=this.files[A]),D&&!D.dir)delete this.files[A];else for(var T=this.filter(function(E,w){return w.name.slice(0,A.length)===A}),L=0;L<T.length;L++)delete this.files[T[L].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(A){var D,T={};try{if((T=o.extend(A||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:a.utf8encode})).type=T.type.toLowerCase(),T.compression=T.compression.toUpperCase(),T.type==="binarystring"&&(T.type="string"),!T.type)throw new Error("No output type specified.");o.checkSupport(T.type),T.platform!=="darwin"&&T.platform!=="freebsd"&&T.platform!=="linux"&&T.platform!=="sunos"||(T.platform="UNIX"),T.platform==="win32"&&(T.platform="DOS");var L=T.comment||this.comment||"";D=h.generateWorker(this,T,L)}catch(E){(D=new l("error")).error(E)}return new c(D,T.type||"string",T.mimeType)},generateAsync:function(A,D){return this.generateInternalStream(A).accumulate(D)},generateNodeStream:function(A,D){return(A=A||{}).type||(A.type="nodebuffer"),this.generateInternalStream(A).toNodejsStream(D)}};n.exports=y},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(e,n,i){n.exports=e("stream")},{stream:void 0}],17:[function(e,n,i){var r=e("./DataReader");function a(o){r.call(this,o);for(var l=0;l<this.data.length;l++)o[l]=255&o[l]}e("../utils").inherits(a,r),a.prototype.byteAt=function(o){return this.data[this.zero+o]},a.prototype.lastIndexOfSignature=function(o){for(var l=o.charCodeAt(0),c=o.charCodeAt(1),u=o.charCodeAt(2),f=o.charCodeAt(3),_=this.length-4;0<=_;--_)if(this.data[_]===l&&this.data[_+1]===c&&this.data[_+2]===u&&this.data[_+3]===f)return _-this.zero;return-1},a.prototype.readAndCheckSignature=function(o){var l=o.charCodeAt(0),c=o.charCodeAt(1),u=o.charCodeAt(2),f=o.charCodeAt(3),_=this.readData(4);return l===_[0]&&c===_[1]&&u===_[2]&&f===_[3]},a.prototype.readData=function(o){if(this.checkOffset(o),o===0)return[];var l=this.data.slice(this.zero+this.index,this.zero+this.index+o);return this.index+=o,l},n.exports=a},{"../utils":32,"./DataReader":18}],18:[function(e,n,i){var r=e("../utils");function a(o){this.data=o,this.length=o.length,this.index=0,this.zero=0}a.prototype={checkOffset:function(o){this.checkIndex(this.index+o)},checkIndex:function(o){if(this.length<this.zero+o||o<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+o+"). Corrupted zip ?")},setIndex:function(o){this.checkIndex(o),this.index=o},skip:function(o){this.setIndex(this.index+o)},byteAt:function(){},readInt:function(o){var l,c=0;for(this.checkOffset(o),l=this.index+o-1;l>=this.index;l--)c=(c<<8)+this.byteAt(l);return this.index+=o,c},readString:function(o){return r.transformTo("string",this.readData(o))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var o=this.readInt(4);return new Date(Date.UTC(1980+(o>>25&127),(o>>21&15)-1,o>>16&31,o>>11&31,o>>5&63,(31&o)<<1))}},n.exports=a},{"../utils":32}],19:[function(e,n,i){var r=e("./Uint8ArrayReader");function a(o){r.call(this,o)}e("../utils").inherits(a,r),a.prototype.readData=function(o){this.checkOffset(o);var l=this.data.slice(this.zero+this.index,this.zero+this.index+o);return this.index+=o,l},n.exports=a},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(e,n,i){var r=e("./DataReader");function a(o){r.call(this,o)}e("../utils").inherits(a,r),a.prototype.byteAt=function(o){return this.data.charCodeAt(this.zero+o)},a.prototype.lastIndexOfSignature=function(o){return this.data.lastIndexOf(o)-this.zero},a.prototype.readAndCheckSignature=function(o){return o===this.readData(4)},a.prototype.readData=function(o){this.checkOffset(o);var l=this.data.slice(this.zero+this.index,this.zero+this.index+o);return this.index+=o,l},n.exports=a},{"../utils":32,"./DataReader":18}],21:[function(e,n,i){var r=e("./ArrayReader");function a(o){r.call(this,o)}e("../utils").inherits(a,r),a.prototype.readData=function(o){if(this.checkOffset(o),o===0)return new Uint8Array(0);var l=this.data.subarray(this.zero+this.index,this.zero+this.index+o);return this.index+=o,l},n.exports=a},{"../utils":32,"./ArrayReader":17}],22:[function(e,n,i){var r=e("../utils"),a=e("../support"),o=e("./ArrayReader"),l=e("./StringReader"),c=e("./NodeBufferReader"),u=e("./Uint8ArrayReader");n.exports=function(f){var _=r.getTypeOf(f);return r.checkSupport(_),_!=="string"||a.uint8array?_==="nodebuffer"?new c(f):a.uint8array?new u(r.transformTo("uint8array",f)):new o(r.transformTo("array",f)):new l(f)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(e,n,i){i.LOCAL_FILE_HEADER="PK",i.CENTRAL_FILE_HEADER="PK",i.CENTRAL_DIRECTORY_END="PK",i.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",i.ZIP64_CENTRAL_DIRECTORY_END="PK",i.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(e,n,i){var r=e("./GenericWorker"),a=e("../utils");function o(l){r.call(this,"ConvertWorker to "+l),this.destType=l}a.inherits(o,r),o.prototype.processChunk=function(l){this.push({data:a.transformTo(this.destType,l.data),meta:l.meta})},n.exports=o},{"../utils":32,"./GenericWorker":28}],25:[function(e,n,i){var r=e("./GenericWorker"),a=e("../crc32");function o(){r.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}e("../utils").inherits(o,r),o.prototype.processChunk=function(l){this.streamInfo.crc32=a(l.data,this.streamInfo.crc32||0),this.push(l)},n.exports=o},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(e,n,i){var r=e("../utils"),a=e("./GenericWorker");function o(l){a.call(this,"DataLengthProbe for "+l),this.propName=l,this.withStreamInfo(l,0)}r.inherits(o,a),o.prototype.processChunk=function(l){if(l){var c=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=c+l.data.length}a.prototype.processChunk.call(this,l)},n.exports=o},{"../utils":32,"./GenericWorker":28}],27:[function(e,n,i){var r=e("../utils"),a=e("./GenericWorker");function o(l){a.call(this,"DataWorker");var c=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,l.then(function(u){c.dataIsReady=!0,c.data=u,c.max=u&&u.length||0,c.type=r.getTypeOf(u),c.isPaused||c._tickAndRepeat()},function(u){c.error(u)})}r.inherits(o,a),o.prototype.cleanUp=function(){a.prototype.cleanUp.call(this),this.data=null},o.prototype.resume=function(){return!!a.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,r.delay(this._tickAndRepeat,[],this)),!0)},o.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(r.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},o.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var l=null,c=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":l=this.data.substring(this.index,c);break;case"uint8array":l=this.data.subarray(this.index,c);break;case"array":case"nodebuffer":l=this.data.slice(this.index,c)}return this.index=c,this.push({data:l,meta:{percent:this.max?this.index/this.max*100:0}})},n.exports=o},{"../utils":32,"./GenericWorker":28}],28:[function(e,n,i){function r(a){this.name=a||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}r.prototype={push:function(a){this.emit("data",a)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(a){this.emit("error",a)}return!0},error:function(a){return!this.isFinished&&(this.isPaused?this.generatedError=a:(this.isFinished=!0,this.emit("error",a),this.previous&&this.previous.error(a),this.cleanUp()),!0)},on:function(a,o){return this._listeners[a].push(o),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(a,o){if(this._listeners[a])for(var l=0;l<this._listeners[a].length;l++)this._listeners[a][l].call(this,o)},pipe:function(a){return a.registerPrevious(this)},registerPrevious:function(a){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=a.streamInfo,this.mergeStreamInfo(),this.previous=a;var o=this;return a.on("data",function(l){o.processChunk(l)}),a.on("end",function(){o.end()}),a.on("error",function(l){o.error(l)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var a=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),a=!0),this.previous&&this.previous.resume(),!a},flush:function(){},processChunk:function(a){this.push(a)},withStreamInfo:function(a,o){return this.extraStreamInfo[a]=o,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var a in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,a)&&(this.streamInfo[a]=this.extraStreamInfo[a])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var a="Worker "+this.name;return this.previous?this.previous+" -> "+a:a}},n.exports=r},{}],29:[function(e,n,i){var r=e("../utils"),a=e("./ConvertWorker"),o=e("./GenericWorker"),l=e("../base64"),c=e("../support"),u=e("../external"),f=null;if(c.nodestream)try{f=e("../nodejs/NodejsStreamOutputAdapter")}catch{}function _(g,m){return new u.Promise(function(p,d){var x=[],S=g._internalType,y=g._outputType,A=g._mimeType;g.on("data",function(D,T){x.push(D),m&&m(T)}).on("error",function(D){x=[],d(D)}).on("end",function(){try{var D=(function(T,L,E){switch(T){case"blob":return r.newBlob(r.transformTo("arraybuffer",L),E);case"base64":return l.encode(L);default:return r.transformTo(T,L)}})(y,(function(T,L){var E,w=0,N=null,R=0;for(E=0;E<L.length;E++)R+=L[E].length;switch(T){case"string":return L.join("");case"array":return Array.prototype.concat.apply([],L);case"uint8array":for(N=new Uint8Array(R),E=0;E<L.length;E++)N.set(L[E],w),w+=L[E].length;return N;case"nodebuffer":return Buffer.concat(L);default:throw new Error("concat : unsupported type '"+T+"'")}})(S,x),A);p(D)}catch(T){d(T)}x=[]}).resume()})}function h(g,m,p){var d=m;switch(m){case"blob":case"arraybuffer":d="uint8array";break;case"base64":d="string"}try{this._internalType=d,this._outputType=m,this._mimeType=p,r.checkSupport(d),this._worker=g.pipe(new a(d)),g.lock()}catch(x){this._worker=new o("error"),this._worker.error(x)}}h.prototype={accumulate:function(g){return _(this,g)},on:function(g,m){var p=this;return g==="data"?this._worker.on(g,function(d){m.call(p,d.data,d.meta)}):this._worker.on(g,function(){r.delay(m,arguments,p)}),this},resume:function(){return r.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(g){if(r.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new f(this,{objectMode:this._outputType!=="nodebuffer"},g)}},n.exports=h},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(e,n,i){if(i.base64=!0,i.array=!0,i.string=!0,i.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",i.nodebuffer=typeof Buffer<"u",i.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")i.blob=!1;else{var r=new ArrayBuffer(0);try{i.blob=new Blob([r],{type:"application/zip"}).size===0}catch{try{var a=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);a.append(r),i.blob=a.getBlob("application/zip").size===0}catch{i.blob=!1}}}try{i.nodestream=!!e("readable-stream").Readable}catch{i.nodestream=!1}},{"readable-stream":16}],31:[function(e,n,i){for(var r=e("./utils"),a=e("./support"),o=e("./nodejsUtils"),l=e("./stream/GenericWorker"),c=new Array(256),u=0;u<256;u++)c[u]=252<=u?6:248<=u?5:240<=u?4:224<=u?3:192<=u?2:1;c[254]=c[254]=1;function f(){l.call(this,"utf-8 decode"),this.leftOver=null}function _(){l.call(this,"utf-8 encode")}i.utf8encode=function(h){return a.nodebuffer?o.newBufferFrom(h,"utf-8"):(function(g){var m,p,d,x,S,y=g.length,A=0;for(x=0;x<y;x++)(64512&(p=g.charCodeAt(x)))==55296&&x+1<y&&(64512&(d=g.charCodeAt(x+1)))==56320&&(p=65536+(p-55296<<10)+(d-56320),x++),A+=p<128?1:p<2048?2:p<65536?3:4;for(m=a.uint8array?new Uint8Array(A):new Array(A),x=S=0;S<A;x++)(64512&(p=g.charCodeAt(x)))==55296&&x+1<y&&(64512&(d=g.charCodeAt(x+1)))==56320&&(p=65536+(p-55296<<10)+(d-56320),x++),p<128?m[S++]=p:(p<2048?m[S++]=192|p>>>6:(p<65536?m[S++]=224|p>>>12:(m[S++]=240|p>>>18,m[S++]=128|p>>>12&63),m[S++]=128|p>>>6&63),m[S++]=128|63&p);return m})(h)},i.utf8decode=function(h){return a.nodebuffer?r.transformTo("nodebuffer",h).toString("utf-8"):(function(g){var m,p,d,x,S=g.length,y=new Array(2*S);for(m=p=0;m<S;)if((d=g[m++])<128)y[p++]=d;else if(4<(x=c[d]))y[p++]=65533,m+=x-1;else{for(d&=x===2?31:x===3?15:7;1<x&&m<S;)d=d<<6|63&g[m++],x--;1<x?y[p++]=65533:d<65536?y[p++]=d:(d-=65536,y[p++]=55296|d>>10&1023,y[p++]=56320|1023&d)}return y.length!==p&&(y.subarray?y=y.subarray(0,p):y.length=p),r.applyFromCharCode(y)})(h=r.transformTo(a.uint8array?"uint8array":"array",h))},r.inherits(f,l),f.prototype.processChunk=function(h){var g=r.transformTo(a.uint8array?"uint8array":"array",h.data);if(this.leftOver&&this.leftOver.length){if(a.uint8array){var m=g;(g=new Uint8Array(m.length+this.leftOver.length)).set(this.leftOver,0),g.set(m,this.leftOver.length)}else g=this.leftOver.concat(g);this.leftOver=null}var p=(function(x,S){var y;for((S=S||x.length)>x.length&&(S=x.length),y=S-1;0<=y&&(192&x[y])==128;)y--;return y<0||y===0?S:y+c[x[y]]>S?y:S})(g),d=g;p!==g.length&&(a.uint8array?(d=g.subarray(0,p),this.leftOver=g.subarray(p,g.length)):(d=g.slice(0,p),this.leftOver=g.slice(p,g.length))),this.push({data:i.utf8decode(d),meta:h.meta})},f.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:i.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},i.Utf8DecodeWorker=f,r.inherits(_,l),_.prototype.processChunk=function(h){this.push({data:i.utf8encode(h.data),meta:h.meta})},i.Utf8EncodeWorker=_},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(e,n,i){var r=e("./support"),a=e("./base64"),o=e("./nodejsUtils"),l=e("./external");function c(m){return m}function u(m,p){for(var d=0;d<m.length;++d)p[d]=255&m.charCodeAt(d);return p}e("setimmediate"),i.newBlob=function(m,p){i.checkSupport("blob");try{return new Blob([m],{type:p})}catch{try{var d=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return d.append(m),d.getBlob(p)}catch{throw new Error("Bug : can't construct the Blob.")}}};var f={stringifyByChunk:function(m,p,d){var x=[],S=0,y=m.length;if(y<=d)return String.fromCharCode.apply(null,m);for(;S<y;)p==="array"||p==="nodebuffer"?x.push(String.fromCharCode.apply(null,m.slice(S,Math.min(S+d,y)))):x.push(String.fromCharCode.apply(null,m.subarray(S,Math.min(S+d,y)))),S+=d;return x.join("")},stringifyByChar:function(m){for(var p="",d=0;d<m.length;d++)p+=String.fromCharCode(m[d]);return p},applyCanBeUsed:{uint8array:(function(){try{return r.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return r.nodebuffer&&String.fromCharCode.apply(null,o.allocBuffer(1)).length===1}catch{return!1}})()}};function _(m){var p=65536,d=i.getTypeOf(m),x=!0;if(d==="uint8array"?x=f.applyCanBeUsed.uint8array:d==="nodebuffer"&&(x=f.applyCanBeUsed.nodebuffer),x)for(;1<p;)try{return f.stringifyByChunk(m,d,p)}catch{p=Math.floor(p/2)}return f.stringifyByChar(m)}function h(m,p){for(var d=0;d<m.length;d++)p[d]=m[d];return p}i.applyFromCharCode=_;var g={};g.string={string:c,array:function(m){return u(m,new Array(m.length))},arraybuffer:function(m){return g.string.uint8array(m).buffer},uint8array:function(m){return u(m,new Uint8Array(m.length))},nodebuffer:function(m){return u(m,o.allocBuffer(m.length))}},g.array={string:_,array:c,arraybuffer:function(m){return new Uint8Array(m).buffer},uint8array:function(m){return new Uint8Array(m)},nodebuffer:function(m){return o.newBufferFrom(m)}},g.arraybuffer={string:function(m){return _(new Uint8Array(m))},array:function(m){return h(new Uint8Array(m),new Array(m.byteLength))},arraybuffer:c,uint8array:function(m){return new Uint8Array(m)},nodebuffer:function(m){return o.newBufferFrom(new Uint8Array(m))}},g.uint8array={string:_,array:function(m){return h(m,new Array(m.length))},arraybuffer:function(m){return m.buffer},uint8array:c,nodebuffer:function(m){return o.newBufferFrom(m)}},g.nodebuffer={string:_,array:function(m){return h(m,new Array(m.length))},arraybuffer:function(m){return g.nodebuffer.uint8array(m).buffer},uint8array:function(m){return h(m,new Uint8Array(m.length))},nodebuffer:c},i.transformTo=function(m,p){if(p=p||"",!m)return p;i.checkSupport(m);var d=i.getTypeOf(p);return g[d][m](p)},i.resolve=function(m){for(var p=m.split("/"),d=[],x=0;x<p.length;x++){var S=p[x];S==="."||S===""&&x!==0&&x!==p.length-1||(S===".."?d.pop():d.push(S))}return d.join("/")},i.getTypeOf=function(m){if(typeof m=="string")return"string";var p=Object.prototype.toString.call(m);return p==="[object Array]"?"array":r.nodebuffer&&o.isBuffer(m)?"nodebuffer":r.uint8array&&p==="[object Uint8Array]"?"uint8array":r.arraybuffer&&p==="[object ArrayBuffer]"?"arraybuffer":void 0},i.checkSupport=function(m){if(!r[m.toLowerCase()])throw new Error(m+" is not supported by this platform")},i.MAX_VALUE_16BITS=65535,i.MAX_VALUE_32BITS=-1,i.pretty=function(m){var p,d,x="";for(d=0;d<(m||"").length;d++)x+="\\x"+((p=m.charCodeAt(d))<16?"0":"")+p.toString(16).toUpperCase();return x},i.delay=function(m,p,d){setImmediate(function(){m.apply(d||null,p||[])})},i.inherits=function(m,p){function d(){}d.prototype=p.prototype,m.prototype=new d},i.extend=function(){var m,p,d={};for(m=0;m<arguments.length;m++)for(p in arguments[m])Object.prototype.hasOwnProperty.call(arguments[m],p)&&d[p]===void 0&&(d[p]=arguments[m][p]);return d},i.prepareContent=function(m,p,d,x,S){return l.Promise.resolve(p).then(function(y){return r.blob&&(y instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(y))!==-1)?Blob.prototype.arrayBuffer!==void 0?y.arrayBuffer():typeof FileReader<"u"?new l.Promise(function(A,D){var T=new FileReader;T.onload=function(L){A(L.target.result)},T.onerror=function(L){D(L.target.error)},T.readAsArrayBuffer(y)}):l.Promise.reject(new Error(m+" is a Blob, but we have no way of reading it.")):y}).then(function(y){var A=i.getTypeOf(y);return A?(A==="arraybuffer"?y=i.transformTo("uint8array",y):A==="string"&&(S?y=a.decode(y):d&&x!==!0&&(y=(function(D){return u(D,r.uint8array?new Uint8Array(D.length):new Array(D.length))})(y))),y):l.Promise.reject(new Error("Can't read the data of '"+m+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(e,n,i){var r=e("./reader/readerFor"),a=e("./utils"),o=e("./signature"),l=e("./zipEntry"),c=e("./support");function u(f){this.files=[],this.loadOptions=f}u.prototype={checkSignature:function(f){if(!this.reader.readAndCheckSignature(f)){this.reader.index-=4;var _=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+a.pretty(_)+", expected "+a.pretty(f)+")")}},isSignature:function(f,_){var h=this.reader.index;this.reader.setIndex(f);var g=this.reader.readString(4)===_;return this.reader.setIndex(h),g},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var f=this.reader.readData(this.zipCommentLength),_=c.uint8array?"uint8array":"array",h=a.transformTo(_,f);this.zipComment=this.loadOptions.decodeFileName(h)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var f,_,h,g=this.zip64EndOfCentralSize-44;0<g;)f=this.reader.readInt(2),_=this.reader.readInt(4),h=this.reader.readData(_),this.zip64ExtensibleData[f]={id:f,length:_,value:h}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var f,_;for(f=0;f<this.files.length;f++)_=this.files[f],this.reader.setIndex(_.localHeaderOffset),this.checkSignature(o.LOCAL_FILE_HEADER),_.readLocalPart(this.reader),_.handleUTF8(),_.processAttributes()},readCentralDir:function(){var f;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(o.CENTRAL_FILE_HEADER);)(f=new l({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(f);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var f=this.reader.lastIndexOfSignature(o.CENTRAL_DIRECTORY_END);if(f<0)throw this.isSignature(0,o.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(f);var _=f;if(this.checkSignature(o.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===a.MAX_VALUE_16BITS||this.diskWithCentralDirStart===a.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===a.MAX_VALUE_16BITS||this.centralDirRecords===a.MAX_VALUE_16BITS||this.centralDirSize===a.MAX_VALUE_32BITS||this.centralDirOffset===a.MAX_VALUE_32BITS){if(this.zip64=!0,(f=this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(f),this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,o.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var h=this.centralDirOffset+this.centralDirSize;this.zip64&&(h+=20,h+=12+this.zip64EndOfCentralSize);var g=_-h;if(0<g)this.isSignature(_,o.CENTRAL_FILE_HEADER)||(this.reader.zero=g);else if(g<0)throw new Error("Corrupted zip: missing "+Math.abs(g)+" bytes.")},prepareReader:function(f){this.reader=r(f)},load:function(f){this.prepareReader(f),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},n.exports=u},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(e,n,i){var r=e("./reader/readerFor"),a=e("./utils"),o=e("./compressedObject"),l=e("./crc32"),c=e("./utf8"),u=e("./compressions"),f=e("./support");function _(h,g){this.options=h,this.loadOptions=g}_.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(h){var g,m;if(h.skip(22),this.fileNameLength=h.readInt(2),m=h.readInt(2),this.fileName=h.readData(this.fileNameLength),h.skip(m),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((g=(function(p){for(var d in u)if(Object.prototype.hasOwnProperty.call(u,d)&&u[d].magic===p)return u[d];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+a.pretty(this.compressionMethod)+" unknown (inner file : "+a.transformTo("string",this.fileName)+")");this.decompressed=new o(this.compressedSize,this.uncompressedSize,this.crc32,g,h.readData(this.compressedSize))},readCentralPart:function(h){this.versionMadeBy=h.readInt(2),h.skip(2),this.bitFlag=h.readInt(2),this.compressionMethod=h.readString(2),this.date=h.readDate(),this.crc32=h.readInt(4),this.compressedSize=h.readInt(4),this.uncompressedSize=h.readInt(4);var g=h.readInt(2);if(this.extraFieldsLength=h.readInt(2),this.fileCommentLength=h.readInt(2),this.diskNumberStart=h.readInt(2),this.internalFileAttributes=h.readInt(2),this.externalFileAttributes=h.readInt(4),this.localHeaderOffset=h.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");h.skip(g),this.readExtraFields(h),this.parseZIP64ExtraField(h),this.fileComment=h.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var h=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),h==0&&(this.dosPermissions=63&this.externalFileAttributes),h==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var h=r(this.extraFields[1].value);this.uncompressedSize===a.MAX_VALUE_32BITS&&(this.uncompressedSize=h.readInt(8)),this.compressedSize===a.MAX_VALUE_32BITS&&(this.compressedSize=h.readInt(8)),this.localHeaderOffset===a.MAX_VALUE_32BITS&&(this.localHeaderOffset=h.readInt(8)),this.diskNumberStart===a.MAX_VALUE_32BITS&&(this.diskNumberStart=h.readInt(4))}},readExtraFields:function(h){var g,m,p,d=h.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});h.index+4<d;)g=h.readInt(2),m=h.readInt(2),p=h.readData(m),this.extraFields[g]={id:g,length:m,value:p};h.setIndex(d)},handleUTF8:function(){var h=f.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=c.utf8decode(this.fileName),this.fileCommentStr=c.utf8decode(this.fileComment);else{var g=this.findExtraFieldUnicodePath();if(g!==null)this.fileNameStr=g;else{var m=a.transformTo(h,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(m)}var p=this.findExtraFieldUnicodeComment();if(p!==null)this.fileCommentStr=p;else{var d=a.transformTo(h,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(d)}}},findExtraFieldUnicodePath:function(){var h=this.extraFields[28789];if(h){var g=r(h.value);return g.readInt(1)!==1||l(this.fileName)!==g.readInt(4)?null:c.utf8decode(g.readData(h.length-5))}return null},findExtraFieldUnicodeComment:function(){var h=this.extraFields[25461];if(h){var g=r(h.value);return g.readInt(1)!==1||l(this.fileComment)!==g.readInt(4)?null:c.utf8decode(g.readData(h.length-5))}return null}},n.exports=_},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(e,n,i){function r(g,m,p){this.name=g,this.dir=p.dir,this.date=p.date,this.comment=p.comment,this.unixPermissions=p.unixPermissions,this.dosPermissions=p.dosPermissions,this._data=m,this._dataBinary=p.binary,this.options={compression:p.compression,compressionOptions:p.compressionOptions}}var a=e("./stream/StreamHelper"),o=e("./stream/DataWorker"),l=e("./utf8"),c=e("./compressedObject"),u=e("./stream/GenericWorker");r.prototype={internalStream:function(g){var m=null,p="string";try{if(!g)throw new Error("No output type specified.");var d=(p=g.toLowerCase())==="string"||p==="text";p!=="binarystring"&&p!=="text"||(p="string"),m=this._decompressWorker();var x=!this._dataBinary;x&&!d&&(m=m.pipe(new l.Utf8EncodeWorker)),!x&&d&&(m=m.pipe(new l.Utf8DecodeWorker))}catch(S){(m=new u("error")).error(S)}return new a(m,p,"")},async:function(g,m){return this.internalStream(g).accumulate(m)},nodeStream:function(g,m){return this.internalStream(g||"nodebuffer").toNodejsStream(m)},_compressWorker:function(g,m){if(this._data instanceof c&&this._data.compression.magic===g.magic)return this._data.getCompressedWorker();var p=this._decompressWorker();return this._dataBinary||(p=p.pipe(new l.Utf8EncodeWorker)),c.createWorkerFrom(p,g,m)},_decompressWorker:function(){return this._data instanceof c?this._data.getContentWorker():this._data instanceof u?this._data:new o(this._data)}};for(var f=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],_=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},h=0;h<f.length;h++)r.prototype[f[h]]=_;n.exports=r},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(e,n,i){(function(r){var a,o,l=r.MutationObserver||r.WebKitMutationObserver;if(l){var c=0,u=new l(g),f=r.document.createTextNode("");u.observe(f,{characterData:!0}),a=function(){f.data=c=++c%2}}else if(r.setImmediate||r.MessageChannel===void 0)a="document"in r&&"onreadystatechange"in r.document.createElement("script")?function(){var m=r.document.createElement("script");m.onreadystatechange=function(){g(),m.onreadystatechange=null,m.parentNode.removeChild(m),m=null},r.document.documentElement.appendChild(m)}:function(){setTimeout(g,0)};else{var _=new r.MessageChannel;_.port1.onmessage=g,a=function(){_.port2.postMessage(0)}}var h=[];function g(){var m,p;o=!0;for(var d=h.length;d;){for(p=h,h=[],m=-1;++m<d;)p[m]();d=h.length}o=!1}n.exports=function(m){h.push(m)!==1||o||a()}}).call(this,typeof Bo<"u"?Bo:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(e,n,i){var r=e("immediate");function a(){}var o={},l=["REJECTED"],c=["FULFILLED"],u=["PENDING"];function f(d){if(typeof d!="function")throw new TypeError("resolver must be a function");this.state=u,this.queue=[],this.outcome=void 0,d!==a&&m(this,d)}function _(d,x,S){this.promise=d,typeof x=="function"&&(this.onFulfilled=x,this.callFulfilled=this.otherCallFulfilled),typeof S=="function"&&(this.onRejected=S,this.callRejected=this.otherCallRejected)}function h(d,x,S){r(function(){var y;try{y=x(S)}catch(A){return o.reject(d,A)}y===d?o.reject(d,new TypeError("Cannot resolve promise with itself")):o.resolve(d,y)})}function g(d){var x=d&&d.then;if(d&&(typeof d=="object"||typeof d=="function")&&typeof x=="function")return function(){x.apply(d,arguments)}}function m(d,x){var S=!1;function y(T){S||(S=!0,o.reject(d,T))}function A(T){S||(S=!0,o.resolve(d,T))}var D=p(function(){x(A,y)});D.status==="error"&&y(D.value)}function p(d,x){var S={};try{S.value=d(x),S.status="success"}catch(y){S.status="error",S.value=y}return S}(n.exports=f).prototype.finally=function(d){if(typeof d!="function")return this;var x=this.constructor;return this.then(function(S){return x.resolve(d()).then(function(){return S})},function(S){return x.resolve(d()).then(function(){throw S})})},f.prototype.catch=function(d){return this.then(null,d)},f.prototype.then=function(d,x){if(typeof d!="function"&&this.state===c||typeof x!="function"&&this.state===l)return this;var S=new this.constructor(a);return this.state!==u?h(S,this.state===c?d:x,this.outcome):this.queue.push(new _(S,d,x)),S},_.prototype.callFulfilled=function(d){o.resolve(this.promise,d)},_.prototype.otherCallFulfilled=function(d){h(this.promise,this.onFulfilled,d)},_.prototype.callRejected=function(d){o.reject(this.promise,d)},_.prototype.otherCallRejected=function(d){h(this.promise,this.onRejected,d)},o.resolve=function(d,x){var S=p(g,x);if(S.status==="error")return o.reject(d,S.value);var y=S.value;if(y)m(d,y);else{d.state=c,d.outcome=x;for(var A=-1,D=d.queue.length;++A<D;)d.queue[A].callFulfilled(x)}return d},o.reject=function(d,x){d.state=l,d.outcome=x;for(var S=-1,y=d.queue.length;++S<y;)d.queue[S].callRejected(x);return d},f.resolve=function(d){return d instanceof this?d:o.resolve(new this(a),d)},f.reject=function(d){var x=new this(a);return o.reject(x,d)},f.all=function(d){var x=this;if(Object.prototype.toString.call(d)!=="[object Array]")return this.reject(new TypeError("must be an array"));var S=d.length,y=!1;if(!S)return this.resolve([]);for(var A=new Array(S),D=0,T=-1,L=new this(a);++T<S;)E(d[T],T);return L;function E(w,N){x.resolve(w).then(function(R){A[N]=R,++D!==S||y||(y=!0,o.resolve(L,A))},function(R){y||(y=!0,o.reject(L,R))})}},f.race=function(d){var x=this;if(Object.prototype.toString.call(d)!=="[object Array]")return this.reject(new TypeError("must be an array"));var S=d.length,y=!1;if(!S)return this.resolve([]);for(var A=-1,D=new this(a);++A<S;)T=d[A],x.resolve(T).then(function(L){y||(y=!0,o.resolve(D,L))},function(L){y||(y=!0,o.reject(D,L))});var T;return D}},{immediate:36}],38:[function(e,n,i){var r={};(0,e("./lib/utils/common").assign)(r,e("./lib/deflate"),e("./lib/inflate"),e("./lib/zlib/constants")),n.exports=r},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(e,n,i){var r=e("./zlib/deflate"),a=e("./utils/common"),o=e("./utils/strings"),l=e("./zlib/messages"),c=e("./zlib/zstream"),u=Object.prototype.toString,f=0,_=-1,h=0,g=8;function m(d){if(!(this instanceof m))return new m(d);this.options=a.assign({level:_,method:g,chunkSize:16384,windowBits:15,memLevel:8,strategy:h,to:""},d||{});var x=this.options;x.raw&&0<x.windowBits?x.windowBits=-x.windowBits:x.gzip&&0<x.windowBits&&x.windowBits<16&&(x.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new c,this.strm.avail_out=0;var S=r.deflateInit2(this.strm,x.level,x.method,x.windowBits,x.memLevel,x.strategy);if(S!==f)throw new Error(l[S]);if(x.header&&r.deflateSetHeader(this.strm,x.header),x.dictionary){var y;if(y=typeof x.dictionary=="string"?o.string2buf(x.dictionary):u.call(x.dictionary)==="[object ArrayBuffer]"?new Uint8Array(x.dictionary):x.dictionary,(S=r.deflateSetDictionary(this.strm,y))!==f)throw new Error(l[S]);this._dict_set=!0}}function p(d,x){var S=new m(x);if(S.push(d,!0),S.err)throw S.msg||l[S.err];return S.result}m.prototype.push=function(d,x){var S,y,A=this.strm,D=this.options.chunkSize;if(this.ended)return!1;y=x===~~x?x:x===!0?4:0,typeof d=="string"?A.input=o.string2buf(d):u.call(d)==="[object ArrayBuffer]"?A.input=new Uint8Array(d):A.input=d,A.next_in=0,A.avail_in=A.input.length;do{if(A.avail_out===0&&(A.output=new a.Buf8(D),A.next_out=0,A.avail_out=D),(S=r.deflate(A,y))!==1&&S!==f)return this.onEnd(S),!(this.ended=!0);A.avail_out!==0&&(A.avail_in!==0||y!==4&&y!==2)||(this.options.to==="string"?this.onData(o.buf2binstring(a.shrinkBuf(A.output,A.next_out))):this.onData(a.shrinkBuf(A.output,A.next_out)))}while((0<A.avail_in||A.avail_out===0)&&S!==1);return y===4?(S=r.deflateEnd(this.strm),this.onEnd(S),this.ended=!0,S===f):y!==2||(this.onEnd(f),!(A.avail_out=0))},m.prototype.onData=function(d){this.chunks.push(d)},m.prototype.onEnd=function(d){d===f&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=d,this.msg=this.strm.msg},i.Deflate=m,i.deflate=p,i.deflateRaw=function(d,x){return(x=x||{}).raw=!0,p(d,x)},i.gzip=function(d,x){return(x=x||{}).gzip=!0,p(d,x)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(e,n,i){var r=e("./zlib/inflate"),a=e("./utils/common"),o=e("./utils/strings"),l=e("./zlib/constants"),c=e("./zlib/messages"),u=e("./zlib/zstream"),f=e("./zlib/gzheader"),_=Object.prototype.toString;function h(m){if(!(this instanceof h))return new h(m);this.options=a.assign({chunkSize:16384,windowBits:0,to:""},m||{});var p=this.options;p.raw&&0<=p.windowBits&&p.windowBits<16&&(p.windowBits=-p.windowBits,p.windowBits===0&&(p.windowBits=-15)),!(0<=p.windowBits&&p.windowBits<16)||m&&m.windowBits||(p.windowBits+=32),15<p.windowBits&&p.windowBits<48&&(15&p.windowBits)==0&&(p.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new u,this.strm.avail_out=0;var d=r.inflateInit2(this.strm,p.windowBits);if(d!==l.Z_OK)throw new Error(c[d]);this.header=new f,r.inflateGetHeader(this.strm,this.header)}function g(m,p){var d=new h(p);if(d.push(m,!0),d.err)throw d.msg||c[d.err];return d.result}h.prototype.push=function(m,p){var d,x,S,y,A,D,T=this.strm,L=this.options.chunkSize,E=this.options.dictionary,w=!1;if(this.ended)return!1;x=p===~~p?p:p===!0?l.Z_FINISH:l.Z_NO_FLUSH,typeof m=="string"?T.input=o.binstring2buf(m):_.call(m)==="[object ArrayBuffer]"?T.input=new Uint8Array(m):T.input=m,T.next_in=0,T.avail_in=T.input.length;do{if(T.avail_out===0&&(T.output=new a.Buf8(L),T.next_out=0,T.avail_out=L),(d=r.inflate(T,l.Z_NO_FLUSH))===l.Z_NEED_DICT&&E&&(D=typeof E=="string"?o.string2buf(E):_.call(E)==="[object ArrayBuffer]"?new Uint8Array(E):E,d=r.inflateSetDictionary(this.strm,D)),d===l.Z_BUF_ERROR&&w===!0&&(d=l.Z_OK,w=!1),d!==l.Z_STREAM_END&&d!==l.Z_OK)return this.onEnd(d),!(this.ended=!0);T.next_out&&(T.avail_out!==0&&d!==l.Z_STREAM_END&&(T.avail_in!==0||x!==l.Z_FINISH&&x!==l.Z_SYNC_FLUSH)||(this.options.to==="string"?(S=o.utf8border(T.output,T.next_out),y=T.next_out-S,A=o.buf2string(T.output,S),T.next_out=y,T.avail_out=L-y,y&&a.arraySet(T.output,T.output,S,y,0),this.onData(A)):this.onData(a.shrinkBuf(T.output,T.next_out)))),T.avail_in===0&&T.avail_out===0&&(w=!0)}while((0<T.avail_in||T.avail_out===0)&&d!==l.Z_STREAM_END);return d===l.Z_STREAM_END&&(x=l.Z_FINISH),x===l.Z_FINISH?(d=r.inflateEnd(this.strm),this.onEnd(d),this.ended=!0,d===l.Z_OK):x!==l.Z_SYNC_FLUSH||(this.onEnd(l.Z_OK),!(T.avail_out=0))},h.prototype.onData=function(m){this.chunks.push(m)},h.prototype.onEnd=function(m){m===l.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=a.flattenChunks(this.chunks)),this.chunks=[],this.err=m,this.msg=this.strm.msg},i.Inflate=h,i.inflate=g,i.inflateRaw=function(m,p){return(p=p||{}).raw=!0,g(m,p)},i.ungzip=g},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(e,n,i){var r=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";i.assign=function(l){for(var c=Array.prototype.slice.call(arguments,1);c.length;){var u=c.shift();if(u){if(typeof u!="object")throw new TypeError(u+"must be non-object");for(var f in u)u.hasOwnProperty(f)&&(l[f]=u[f])}}return l},i.shrinkBuf=function(l,c){return l.length===c?l:l.subarray?l.subarray(0,c):(l.length=c,l)};var a={arraySet:function(l,c,u,f,_){if(c.subarray&&l.subarray)l.set(c.subarray(u,u+f),_);else for(var h=0;h<f;h++)l[_+h]=c[u+h]},flattenChunks:function(l){var c,u,f,_,h,g;for(c=f=0,u=l.length;c<u;c++)f+=l[c].length;for(g=new Uint8Array(f),c=_=0,u=l.length;c<u;c++)h=l[c],g.set(h,_),_+=h.length;return g}},o={arraySet:function(l,c,u,f,_){for(var h=0;h<f;h++)l[_+h]=c[u+h]},flattenChunks:function(l){return[].concat.apply([],l)}};i.setTyped=function(l){l?(i.Buf8=Uint8Array,i.Buf16=Uint16Array,i.Buf32=Int32Array,i.assign(i,a)):(i.Buf8=Array,i.Buf16=Array,i.Buf32=Array,i.assign(i,o))},i.setTyped(r)},{}],42:[function(e,n,i){var r=e("./common"),a=!0,o=!0;try{String.fromCharCode.apply(null,[0])}catch{a=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{o=!1}for(var l=new r.Buf8(256),c=0;c<256;c++)l[c]=252<=c?6:248<=c?5:240<=c?4:224<=c?3:192<=c?2:1;function u(f,_){if(_<65537&&(f.subarray&&o||!f.subarray&&a))return String.fromCharCode.apply(null,r.shrinkBuf(f,_));for(var h="",g=0;g<_;g++)h+=String.fromCharCode(f[g]);return h}l[254]=l[254]=1,i.string2buf=function(f){var _,h,g,m,p,d=f.length,x=0;for(m=0;m<d;m++)(64512&(h=f.charCodeAt(m)))==55296&&m+1<d&&(64512&(g=f.charCodeAt(m+1)))==56320&&(h=65536+(h-55296<<10)+(g-56320),m++),x+=h<128?1:h<2048?2:h<65536?3:4;for(_=new r.Buf8(x),m=p=0;p<x;m++)(64512&(h=f.charCodeAt(m)))==55296&&m+1<d&&(64512&(g=f.charCodeAt(m+1)))==56320&&(h=65536+(h-55296<<10)+(g-56320),m++),h<128?_[p++]=h:(h<2048?_[p++]=192|h>>>6:(h<65536?_[p++]=224|h>>>12:(_[p++]=240|h>>>18,_[p++]=128|h>>>12&63),_[p++]=128|h>>>6&63),_[p++]=128|63&h);return _},i.buf2binstring=function(f){return u(f,f.length)},i.binstring2buf=function(f){for(var _=new r.Buf8(f.length),h=0,g=_.length;h<g;h++)_[h]=f.charCodeAt(h);return _},i.buf2string=function(f,_){var h,g,m,p,d=_||f.length,x=new Array(2*d);for(h=g=0;h<d;)if((m=f[h++])<128)x[g++]=m;else if(4<(p=l[m]))x[g++]=65533,h+=p-1;else{for(m&=p===2?31:p===3?15:7;1<p&&h<d;)m=m<<6|63&f[h++],p--;1<p?x[g++]=65533:m<65536?x[g++]=m:(m-=65536,x[g++]=55296|m>>10&1023,x[g++]=56320|1023&m)}return u(x,g)},i.utf8border=function(f,_){var h;for((_=_||f.length)>f.length&&(_=f.length),h=_-1;0<=h&&(192&f[h])==128;)h--;return h<0||h===0?_:h+l[f[h]]>_?h:_}},{"./common":41}],43:[function(e,n,i){n.exports=function(r,a,o,l){for(var c=65535&r|0,u=r>>>16&65535|0,f=0;o!==0;){for(o-=f=2e3<o?2e3:o;u=u+(c=c+a[l++]|0)|0,--f;);c%=65521,u%=65521}return c|u<<16|0}},{}],44:[function(e,n,i){n.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(e,n,i){var r=(function(){for(var a,o=[],l=0;l<256;l++){a=l;for(var c=0;c<8;c++)a=1&a?3988292384^a>>>1:a>>>1;o[l]=a}return o})();n.exports=function(a,o,l,c){var u=r,f=c+l;a^=-1;for(var _=c;_<f;_++)a=a>>>8^u[255&(a^o[_])];return-1^a}},{}],46:[function(e,n,i){var r,a=e("../utils/common"),o=e("./trees"),l=e("./adler32"),c=e("./crc32"),u=e("./messages"),f=0,_=4,h=0,g=-2,m=-1,p=4,d=2,x=8,S=9,y=286,A=30,D=19,T=2*y+1,L=15,E=3,w=258,N=w+E+1,R=42,O=113,b=1,k=2,Y=3,B=4;function W(v,at){return v.msg=u[at],at}function H(v){return(v<<1)-(4<v?9:0)}function F(v){for(var at=v.length;0<=--at;)v[at]=0}function V(v){var at=v.state,J=at.pending;J>v.avail_out&&(J=v.avail_out),J!==0&&(a.arraySet(v.output,at.pending_buf,at.pending_out,J,v.next_out),v.next_out+=J,at.pending_out+=J,v.total_out+=J,v.avail_out-=J,at.pending-=J,at.pending===0&&(at.pending_out=0))}function Z(v,at){o._tr_flush_block(v,0<=v.block_start?v.block_start:-1,v.strstart-v.block_start,at),v.block_start=v.strstart,V(v.strm)}function _t(v,at){v.pending_buf[v.pending++]=at}function q(v,at){v.pending_buf[v.pending++]=at>>>8&255,v.pending_buf[v.pending++]=255&at}function tt(v,at){var J,C,U=v.max_chain_length,X=v.strstart,nt=v.prev_length,P=v.nice_match,M=v.strstart>v.w_size-N?v.strstart-(v.w_size-N):0,z=v.window,Q=v.w_mask,$=v.prev,et=v.strstart+w,ht=z[X+nt-1],ct=z[X+nt];v.prev_length>=v.good_match&&(U>>=2),P>v.lookahead&&(P=v.lookahead);do if(z[(J=at)+nt]===ct&&z[J+nt-1]===ht&&z[J]===z[X]&&z[++J]===z[X+1]){X+=2,J++;do;while(z[++X]===z[++J]&&z[++X]===z[++J]&&z[++X]===z[++J]&&z[++X]===z[++J]&&z[++X]===z[++J]&&z[++X]===z[++J]&&z[++X]===z[++J]&&z[++X]===z[++J]&&X<et);if(C=w-(et-X),X=et-w,nt<C){if(v.match_start=at,P<=(nt=C))break;ht=z[X+nt-1],ct=z[X+nt]}}while((at=$[at&Q])>M&&--U!=0);return nt<=v.lookahead?nt:v.lookahead}function mt(v){var at,J,C,U,X,nt,P,M,z,Q,$=v.w_size;do{if(U=v.window_size-v.lookahead-v.strstart,v.strstart>=$+($-N)){for(a.arraySet(v.window,v.window,$,$,0),v.match_start-=$,v.strstart-=$,v.block_start-=$,at=J=v.hash_size;C=v.head[--at],v.head[at]=$<=C?C-$:0,--J;);for(at=J=$;C=v.prev[--at],v.prev[at]=$<=C?C-$:0,--J;);U+=$}if(v.strm.avail_in===0)break;if(nt=v.strm,P=v.window,M=v.strstart+v.lookahead,z=U,Q=void 0,Q=nt.avail_in,z<Q&&(Q=z),J=Q===0?0:(nt.avail_in-=Q,a.arraySet(P,nt.input,nt.next_in,Q,M),nt.state.wrap===1?nt.adler=l(nt.adler,P,Q,M):nt.state.wrap===2&&(nt.adler=c(nt.adler,P,Q,M)),nt.next_in+=Q,nt.total_in+=Q,Q),v.lookahead+=J,v.lookahead+v.insert>=E)for(X=v.strstart-v.insert,v.ins_h=v.window[X],v.ins_h=(v.ins_h<<v.hash_shift^v.window[X+1])&v.hash_mask;v.insert&&(v.ins_h=(v.ins_h<<v.hash_shift^v.window[X+E-1])&v.hash_mask,v.prev[X&v.w_mask]=v.head[v.ins_h],v.head[v.ins_h]=X,X++,v.insert--,!(v.lookahead+v.insert<E)););}while(v.lookahead<N&&v.strm.avail_in!==0)}function ut(v,at){for(var J,C;;){if(v.lookahead<N){if(mt(v),v.lookahead<N&&at===f)return b;if(v.lookahead===0)break}if(J=0,v.lookahead>=E&&(v.ins_h=(v.ins_h<<v.hash_shift^v.window[v.strstart+E-1])&v.hash_mask,J=v.prev[v.strstart&v.w_mask]=v.head[v.ins_h],v.head[v.ins_h]=v.strstart),J!==0&&v.strstart-J<=v.w_size-N&&(v.match_length=tt(v,J)),v.match_length>=E)if(C=o._tr_tally(v,v.strstart-v.match_start,v.match_length-E),v.lookahead-=v.match_length,v.match_length<=v.max_lazy_match&&v.lookahead>=E){for(v.match_length--;v.strstart++,v.ins_h=(v.ins_h<<v.hash_shift^v.window[v.strstart+E-1])&v.hash_mask,J=v.prev[v.strstart&v.w_mask]=v.head[v.ins_h],v.head[v.ins_h]=v.strstart,--v.match_length!=0;);v.strstart++}else v.strstart+=v.match_length,v.match_length=0,v.ins_h=v.window[v.strstart],v.ins_h=(v.ins_h<<v.hash_shift^v.window[v.strstart+1])&v.hash_mask;else C=o._tr_tally(v,0,v.window[v.strstart]),v.lookahead--,v.strstart++;if(C&&(Z(v,!1),v.strm.avail_out===0))return b}return v.insert=v.strstart<E-1?v.strstart:E-1,at===_?(Z(v,!0),v.strm.avail_out===0?Y:B):v.last_lit&&(Z(v,!1),v.strm.avail_out===0)?b:k}function dt(v,at){for(var J,C,U;;){if(v.lookahead<N){if(mt(v),v.lookahead<N&&at===f)return b;if(v.lookahead===0)break}if(J=0,v.lookahead>=E&&(v.ins_h=(v.ins_h<<v.hash_shift^v.window[v.strstart+E-1])&v.hash_mask,J=v.prev[v.strstart&v.w_mask]=v.head[v.ins_h],v.head[v.ins_h]=v.strstart),v.prev_length=v.match_length,v.prev_match=v.match_start,v.match_length=E-1,J!==0&&v.prev_length<v.max_lazy_match&&v.strstart-J<=v.w_size-N&&(v.match_length=tt(v,J),v.match_length<=5&&(v.strategy===1||v.match_length===E&&4096<v.strstart-v.match_start)&&(v.match_length=E-1)),v.prev_length>=E&&v.match_length<=v.prev_length){for(U=v.strstart+v.lookahead-E,C=o._tr_tally(v,v.strstart-1-v.prev_match,v.prev_length-E),v.lookahead-=v.prev_length-1,v.prev_length-=2;++v.strstart<=U&&(v.ins_h=(v.ins_h<<v.hash_shift^v.window[v.strstart+E-1])&v.hash_mask,J=v.prev[v.strstart&v.w_mask]=v.head[v.ins_h],v.head[v.ins_h]=v.strstart),--v.prev_length!=0;);if(v.match_available=0,v.match_length=E-1,v.strstart++,C&&(Z(v,!1),v.strm.avail_out===0))return b}else if(v.match_available){if((C=o._tr_tally(v,0,v.window[v.strstart-1]))&&Z(v,!1),v.strstart++,v.lookahead--,v.strm.avail_out===0)return b}else v.match_available=1,v.strstart++,v.lookahead--}return v.match_available&&(C=o._tr_tally(v,0,v.window[v.strstart-1]),v.match_available=0),v.insert=v.strstart<E-1?v.strstart:E-1,at===_?(Z(v,!0),v.strm.avail_out===0?Y:B):v.last_lit&&(Z(v,!1),v.strm.avail_out===0)?b:k}function St(v,at,J,C,U){this.good_length=v,this.max_lazy=at,this.nice_length=J,this.max_chain=C,this.func=U}function Et(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=x,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new a.Buf16(2*T),this.dyn_dtree=new a.Buf16(2*(2*A+1)),this.bl_tree=new a.Buf16(2*(2*D+1)),F(this.dyn_ltree),F(this.dyn_dtree),F(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new a.Buf16(L+1),this.heap=new a.Buf16(2*y+1),F(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new a.Buf16(2*y+1),F(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function Ut(v){var at;return v&&v.state?(v.total_in=v.total_out=0,v.data_type=d,(at=v.state).pending=0,at.pending_out=0,at.wrap<0&&(at.wrap=-at.wrap),at.status=at.wrap?R:O,v.adler=at.wrap===2?0:1,at.last_flush=f,o._tr_init(at),h):W(v,g)}function zt(v){var at=Ut(v);return at===h&&(function(J){J.window_size=2*J.w_size,F(J.head),J.max_lazy_match=r[J.level].max_lazy,J.good_match=r[J.level].good_length,J.nice_match=r[J.level].nice_length,J.max_chain_length=r[J.level].max_chain,J.strstart=0,J.block_start=0,J.lookahead=0,J.insert=0,J.match_length=J.prev_length=E-1,J.match_available=0,J.ins_h=0})(v.state),at}function bt(v,at,J,C,U,X){if(!v)return g;var nt=1;if(at===m&&(at=6),C<0?(nt=0,C=-C):15<C&&(nt=2,C-=16),U<1||S<U||J!==x||C<8||15<C||at<0||9<at||X<0||p<X)return W(v,g);C===8&&(C=9);var P=new Et;return(v.state=P).strm=v,P.wrap=nt,P.gzhead=null,P.w_bits=C,P.w_size=1<<P.w_bits,P.w_mask=P.w_size-1,P.hash_bits=U+7,P.hash_size=1<<P.hash_bits,P.hash_mask=P.hash_size-1,P.hash_shift=~~((P.hash_bits+E-1)/E),P.window=new a.Buf8(2*P.w_size),P.head=new a.Buf16(P.hash_size),P.prev=new a.Buf16(P.w_size),P.lit_bufsize=1<<U+6,P.pending_buf_size=4*P.lit_bufsize,P.pending_buf=new a.Buf8(P.pending_buf_size),P.d_buf=1*P.lit_bufsize,P.l_buf=3*P.lit_bufsize,P.level=at,P.strategy=X,P.method=J,zt(v)}r=[new St(0,0,0,0,function(v,at){var J=65535;for(J>v.pending_buf_size-5&&(J=v.pending_buf_size-5);;){if(v.lookahead<=1){if(mt(v),v.lookahead===0&&at===f)return b;if(v.lookahead===0)break}v.strstart+=v.lookahead,v.lookahead=0;var C=v.block_start+J;if((v.strstart===0||v.strstart>=C)&&(v.lookahead=v.strstart-C,v.strstart=C,Z(v,!1),v.strm.avail_out===0)||v.strstart-v.block_start>=v.w_size-N&&(Z(v,!1),v.strm.avail_out===0))return b}return v.insert=0,at===_?(Z(v,!0),v.strm.avail_out===0?Y:B):(v.strstart>v.block_start&&(Z(v,!1),v.strm.avail_out),b)}),new St(4,4,8,4,ut),new St(4,5,16,8,ut),new St(4,6,32,32,ut),new St(4,4,16,16,dt),new St(8,16,32,32,dt),new St(8,16,128,128,dt),new St(8,32,128,256,dt),new St(32,128,258,1024,dt),new St(32,258,258,4096,dt)],i.deflateInit=function(v,at){return bt(v,at,x,15,8,0)},i.deflateInit2=bt,i.deflateReset=zt,i.deflateResetKeep=Ut,i.deflateSetHeader=function(v,at){return v&&v.state?v.state.wrap!==2?g:(v.state.gzhead=at,h):g},i.deflate=function(v,at){var J,C,U,X;if(!v||!v.state||5<at||at<0)return v?W(v,g):g;if(C=v.state,!v.output||!v.input&&v.avail_in!==0||C.status===666&&at!==_)return W(v,v.avail_out===0?-5:g);if(C.strm=v,J=C.last_flush,C.last_flush=at,C.status===R)if(C.wrap===2)v.adler=0,_t(C,31),_t(C,139),_t(C,8),C.gzhead?(_t(C,(C.gzhead.text?1:0)+(C.gzhead.hcrc?2:0)+(C.gzhead.extra?4:0)+(C.gzhead.name?8:0)+(C.gzhead.comment?16:0)),_t(C,255&C.gzhead.time),_t(C,C.gzhead.time>>8&255),_t(C,C.gzhead.time>>16&255),_t(C,C.gzhead.time>>24&255),_t(C,C.level===9?2:2<=C.strategy||C.level<2?4:0),_t(C,255&C.gzhead.os),C.gzhead.extra&&C.gzhead.extra.length&&(_t(C,255&C.gzhead.extra.length),_t(C,C.gzhead.extra.length>>8&255)),C.gzhead.hcrc&&(v.adler=c(v.adler,C.pending_buf,C.pending,0)),C.gzindex=0,C.status=69):(_t(C,0),_t(C,0),_t(C,0),_t(C,0),_t(C,0),_t(C,C.level===9?2:2<=C.strategy||C.level<2?4:0),_t(C,3),C.status=O);else{var nt=x+(C.w_bits-8<<4)<<8;nt|=(2<=C.strategy||C.level<2?0:C.level<6?1:C.level===6?2:3)<<6,C.strstart!==0&&(nt|=32),nt+=31-nt%31,C.status=O,q(C,nt),C.strstart!==0&&(q(C,v.adler>>>16),q(C,65535&v.adler)),v.adler=1}if(C.status===69)if(C.gzhead.extra){for(U=C.pending;C.gzindex<(65535&C.gzhead.extra.length)&&(C.pending!==C.pending_buf_size||(C.gzhead.hcrc&&C.pending>U&&(v.adler=c(v.adler,C.pending_buf,C.pending-U,U)),V(v),U=C.pending,C.pending!==C.pending_buf_size));)_t(C,255&C.gzhead.extra[C.gzindex]),C.gzindex++;C.gzhead.hcrc&&C.pending>U&&(v.adler=c(v.adler,C.pending_buf,C.pending-U,U)),C.gzindex===C.gzhead.extra.length&&(C.gzindex=0,C.status=73)}else C.status=73;if(C.status===73)if(C.gzhead.name){U=C.pending;do{if(C.pending===C.pending_buf_size&&(C.gzhead.hcrc&&C.pending>U&&(v.adler=c(v.adler,C.pending_buf,C.pending-U,U)),V(v),U=C.pending,C.pending===C.pending_buf_size)){X=1;break}X=C.gzindex<C.gzhead.name.length?255&C.gzhead.name.charCodeAt(C.gzindex++):0,_t(C,X)}while(X!==0);C.gzhead.hcrc&&C.pending>U&&(v.adler=c(v.adler,C.pending_buf,C.pending-U,U)),X===0&&(C.gzindex=0,C.status=91)}else C.status=91;if(C.status===91)if(C.gzhead.comment){U=C.pending;do{if(C.pending===C.pending_buf_size&&(C.gzhead.hcrc&&C.pending>U&&(v.adler=c(v.adler,C.pending_buf,C.pending-U,U)),V(v),U=C.pending,C.pending===C.pending_buf_size)){X=1;break}X=C.gzindex<C.gzhead.comment.length?255&C.gzhead.comment.charCodeAt(C.gzindex++):0,_t(C,X)}while(X!==0);C.gzhead.hcrc&&C.pending>U&&(v.adler=c(v.adler,C.pending_buf,C.pending-U,U)),X===0&&(C.status=103)}else C.status=103;if(C.status===103&&(C.gzhead.hcrc?(C.pending+2>C.pending_buf_size&&V(v),C.pending+2<=C.pending_buf_size&&(_t(C,255&v.adler),_t(C,v.adler>>8&255),v.adler=0,C.status=O)):C.status=O),C.pending!==0){if(V(v),v.avail_out===0)return C.last_flush=-1,h}else if(v.avail_in===0&&H(at)<=H(J)&&at!==_)return W(v,-5);if(C.status===666&&v.avail_in!==0)return W(v,-5);if(v.avail_in!==0||C.lookahead!==0||at!==f&&C.status!==666){var P=C.strategy===2?(function(M,z){for(var Q;;){if(M.lookahead===0&&(mt(M),M.lookahead===0)){if(z===f)return b;break}if(M.match_length=0,Q=o._tr_tally(M,0,M.window[M.strstart]),M.lookahead--,M.strstart++,Q&&(Z(M,!1),M.strm.avail_out===0))return b}return M.insert=0,z===_?(Z(M,!0),M.strm.avail_out===0?Y:B):M.last_lit&&(Z(M,!1),M.strm.avail_out===0)?b:k})(C,at):C.strategy===3?(function(M,z){for(var Q,$,et,ht,ct=M.window;;){if(M.lookahead<=w){if(mt(M),M.lookahead<=w&&z===f)return b;if(M.lookahead===0)break}if(M.match_length=0,M.lookahead>=E&&0<M.strstart&&($=ct[et=M.strstart-1])===ct[++et]&&$===ct[++et]&&$===ct[++et]){ht=M.strstart+w;do;while($===ct[++et]&&$===ct[++et]&&$===ct[++et]&&$===ct[++et]&&$===ct[++et]&&$===ct[++et]&&$===ct[++et]&&$===ct[++et]&&et<ht);M.match_length=w-(ht-et),M.match_length>M.lookahead&&(M.match_length=M.lookahead)}if(M.match_length>=E?(Q=o._tr_tally(M,1,M.match_length-E),M.lookahead-=M.match_length,M.strstart+=M.match_length,M.match_length=0):(Q=o._tr_tally(M,0,M.window[M.strstart]),M.lookahead--,M.strstart++),Q&&(Z(M,!1),M.strm.avail_out===0))return b}return M.insert=0,z===_?(Z(M,!0),M.strm.avail_out===0?Y:B):M.last_lit&&(Z(M,!1),M.strm.avail_out===0)?b:k})(C,at):r[C.level].func(C,at);if(P!==Y&&P!==B||(C.status=666),P===b||P===Y)return v.avail_out===0&&(C.last_flush=-1),h;if(P===k&&(at===1?o._tr_align(C):at!==5&&(o._tr_stored_block(C,0,0,!1),at===3&&(F(C.head),C.lookahead===0&&(C.strstart=0,C.block_start=0,C.insert=0))),V(v),v.avail_out===0))return C.last_flush=-1,h}return at!==_?h:C.wrap<=0?1:(C.wrap===2?(_t(C,255&v.adler),_t(C,v.adler>>8&255),_t(C,v.adler>>16&255),_t(C,v.adler>>24&255),_t(C,255&v.total_in),_t(C,v.total_in>>8&255),_t(C,v.total_in>>16&255),_t(C,v.total_in>>24&255)):(q(C,v.adler>>>16),q(C,65535&v.adler)),V(v),0<C.wrap&&(C.wrap=-C.wrap),C.pending!==0?h:1)},i.deflateEnd=function(v){var at;return v&&v.state?(at=v.state.status)!==R&&at!==69&&at!==73&&at!==91&&at!==103&&at!==O&&at!==666?W(v,g):(v.state=null,at===O?W(v,-3):h):g},i.deflateSetDictionary=function(v,at){var J,C,U,X,nt,P,M,z,Q=at.length;if(!v||!v.state||(X=(J=v.state).wrap)===2||X===1&&J.status!==R||J.lookahead)return g;for(X===1&&(v.adler=l(v.adler,at,Q,0)),J.wrap=0,Q>=J.w_size&&(X===0&&(F(J.head),J.strstart=0,J.block_start=0,J.insert=0),z=new a.Buf8(J.w_size),a.arraySet(z,at,Q-J.w_size,J.w_size,0),at=z,Q=J.w_size),nt=v.avail_in,P=v.next_in,M=v.input,v.avail_in=Q,v.next_in=0,v.input=at,mt(J);J.lookahead>=E;){for(C=J.strstart,U=J.lookahead-(E-1);J.ins_h=(J.ins_h<<J.hash_shift^J.window[C+E-1])&J.hash_mask,J.prev[C&J.w_mask]=J.head[J.ins_h],J.head[J.ins_h]=C,C++,--U;);J.strstart=C,J.lookahead=E-1,mt(J)}return J.strstart+=J.lookahead,J.block_start=J.strstart,J.insert=J.lookahead,J.lookahead=0,J.match_length=J.prev_length=E-1,J.match_available=0,v.next_in=P,v.input=M,v.avail_in=nt,J.wrap=X,h},i.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(e,n,i){n.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(e,n,i){n.exports=function(r,a){var o,l,c,u,f,_,h,g,m,p,d,x,S,y,A,D,T,L,E,w,N,R,O,b,k;o=r.state,l=r.next_in,b=r.input,c=l+(r.avail_in-5),u=r.next_out,k=r.output,f=u-(a-r.avail_out),_=u+(r.avail_out-257),h=o.dmax,g=o.wsize,m=o.whave,p=o.wnext,d=o.window,x=o.hold,S=o.bits,y=o.lencode,A=o.distcode,D=(1<<o.lenbits)-1,T=(1<<o.distbits)-1;t:do{S<15&&(x+=b[l++]<<S,S+=8,x+=b[l++]<<S,S+=8),L=y[x&D];e:for(;;){if(x>>>=E=L>>>24,S-=E,(E=L>>>16&255)===0)k[u++]=65535&L;else{if(!(16&E)){if((64&E)==0){L=y[(65535&L)+(x&(1<<E)-1)];continue e}if(32&E){o.mode=12;break t}r.msg="invalid literal/length code",o.mode=30;break t}w=65535&L,(E&=15)&&(S<E&&(x+=b[l++]<<S,S+=8),w+=x&(1<<E)-1,x>>>=E,S-=E),S<15&&(x+=b[l++]<<S,S+=8,x+=b[l++]<<S,S+=8),L=A[x&T];n:for(;;){if(x>>>=E=L>>>24,S-=E,!(16&(E=L>>>16&255))){if((64&E)==0){L=A[(65535&L)+(x&(1<<E)-1)];continue n}r.msg="invalid distance code",o.mode=30;break t}if(N=65535&L,S<(E&=15)&&(x+=b[l++]<<S,(S+=8)<E&&(x+=b[l++]<<S,S+=8)),h<(N+=x&(1<<E)-1)){r.msg="invalid distance too far back",o.mode=30;break t}if(x>>>=E,S-=E,(E=u-f)<N){if(m<(E=N-E)&&o.sane){r.msg="invalid distance too far back",o.mode=30;break t}if(O=d,(R=0)===p){if(R+=g-E,E<w){for(w-=E;k[u++]=d[R++],--E;);R=u-N,O=k}}else if(p<E){if(R+=g+p-E,(E-=p)<w){for(w-=E;k[u++]=d[R++],--E;);if(R=0,p<w){for(w-=E=p;k[u++]=d[R++],--E;);R=u-N,O=k}}}else if(R+=p-E,E<w){for(w-=E;k[u++]=d[R++],--E;);R=u-N,O=k}for(;2<w;)k[u++]=O[R++],k[u++]=O[R++],k[u++]=O[R++],w-=3;w&&(k[u++]=O[R++],1<w&&(k[u++]=O[R++]))}else{for(R=u-N;k[u++]=k[R++],k[u++]=k[R++],k[u++]=k[R++],2<(w-=3););w&&(k[u++]=k[R++],1<w&&(k[u++]=k[R++]))}break}}break}}while(l<c&&u<_);l-=w=S>>3,x&=(1<<(S-=w<<3))-1,r.next_in=l,r.next_out=u,r.avail_in=l<c?c-l+5:5-(l-c),r.avail_out=u<_?_-u+257:257-(u-_),o.hold=x,o.bits=S}},{}],49:[function(e,n,i){var r=e("../utils/common"),a=e("./adler32"),o=e("./crc32"),l=e("./inffast"),c=e("./inftrees"),u=1,f=2,_=0,h=-2,g=1,m=852,p=592;function d(R){return(R>>>24&255)+(R>>>8&65280)+((65280&R)<<8)+((255&R)<<24)}function x(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new r.Buf16(320),this.work=new r.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function S(R){var O;return R&&R.state?(O=R.state,R.total_in=R.total_out=O.total=0,R.msg="",O.wrap&&(R.adler=1&O.wrap),O.mode=g,O.last=0,O.havedict=0,O.dmax=32768,O.head=null,O.hold=0,O.bits=0,O.lencode=O.lendyn=new r.Buf32(m),O.distcode=O.distdyn=new r.Buf32(p),O.sane=1,O.back=-1,_):h}function y(R){var O;return R&&R.state?((O=R.state).wsize=0,O.whave=0,O.wnext=0,S(R)):h}function A(R,O){var b,k;return R&&R.state?(k=R.state,O<0?(b=0,O=-O):(b=1+(O>>4),O<48&&(O&=15)),O&&(O<8||15<O)?h:(k.window!==null&&k.wbits!==O&&(k.window=null),k.wrap=b,k.wbits=O,y(R))):h}function D(R,O){var b,k;return R?(k=new x,(R.state=k).window=null,(b=A(R,O))!==_&&(R.state=null),b):h}var T,L,E=!0;function w(R){if(E){var O;for(T=new r.Buf32(512),L=new r.Buf32(32),O=0;O<144;)R.lens[O++]=8;for(;O<256;)R.lens[O++]=9;for(;O<280;)R.lens[O++]=7;for(;O<288;)R.lens[O++]=8;for(c(u,R.lens,0,288,T,0,R.work,{bits:9}),O=0;O<32;)R.lens[O++]=5;c(f,R.lens,0,32,L,0,R.work,{bits:5}),E=!1}R.lencode=T,R.lenbits=9,R.distcode=L,R.distbits=5}function N(R,O,b,k){var Y,B=R.state;return B.window===null&&(B.wsize=1<<B.wbits,B.wnext=0,B.whave=0,B.window=new r.Buf8(B.wsize)),k>=B.wsize?(r.arraySet(B.window,O,b-B.wsize,B.wsize,0),B.wnext=0,B.whave=B.wsize):(k<(Y=B.wsize-B.wnext)&&(Y=k),r.arraySet(B.window,O,b-k,Y,B.wnext),(k-=Y)?(r.arraySet(B.window,O,b-k,k,0),B.wnext=k,B.whave=B.wsize):(B.wnext+=Y,B.wnext===B.wsize&&(B.wnext=0),B.whave<B.wsize&&(B.whave+=Y))),0}i.inflateReset=y,i.inflateReset2=A,i.inflateResetKeep=S,i.inflateInit=function(R){return D(R,15)},i.inflateInit2=D,i.inflate=function(R,O){var b,k,Y,B,W,H,F,V,Z,_t,q,tt,mt,ut,dt,St,Et,Ut,zt,bt,v,at,J,C,U=0,X=new r.Buf8(4),nt=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!R||!R.state||!R.output||!R.input&&R.avail_in!==0)return h;(b=R.state).mode===12&&(b.mode=13),W=R.next_out,Y=R.output,F=R.avail_out,B=R.next_in,k=R.input,H=R.avail_in,V=b.hold,Z=b.bits,_t=H,q=F,at=_;t:for(;;)switch(b.mode){case g:if(b.wrap===0){b.mode=13;break}for(;Z<16;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(2&b.wrap&&V===35615){X[b.check=0]=255&V,X[1]=V>>>8&255,b.check=o(b.check,X,2,0),Z=V=0,b.mode=2;break}if(b.flags=0,b.head&&(b.head.done=!1),!(1&b.wrap)||(((255&V)<<8)+(V>>8))%31){R.msg="incorrect header check",b.mode=30;break}if((15&V)!=8){R.msg="unknown compression method",b.mode=30;break}if(Z-=4,v=8+(15&(V>>>=4)),b.wbits===0)b.wbits=v;else if(v>b.wbits){R.msg="invalid window size",b.mode=30;break}b.dmax=1<<v,R.adler=b.check=1,b.mode=512&V?10:12,Z=V=0;break;case 2:for(;Z<16;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(b.flags=V,(255&b.flags)!=8){R.msg="unknown compression method",b.mode=30;break}if(57344&b.flags){R.msg="unknown header flags set",b.mode=30;break}b.head&&(b.head.text=V>>8&1),512&b.flags&&(X[0]=255&V,X[1]=V>>>8&255,b.check=o(b.check,X,2,0)),Z=V=0,b.mode=3;case 3:for(;Z<32;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}b.head&&(b.head.time=V),512&b.flags&&(X[0]=255&V,X[1]=V>>>8&255,X[2]=V>>>16&255,X[3]=V>>>24&255,b.check=o(b.check,X,4,0)),Z=V=0,b.mode=4;case 4:for(;Z<16;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}b.head&&(b.head.xflags=255&V,b.head.os=V>>8),512&b.flags&&(X[0]=255&V,X[1]=V>>>8&255,b.check=o(b.check,X,2,0)),Z=V=0,b.mode=5;case 5:if(1024&b.flags){for(;Z<16;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}b.length=V,b.head&&(b.head.extra_len=V),512&b.flags&&(X[0]=255&V,X[1]=V>>>8&255,b.check=o(b.check,X,2,0)),Z=V=0}else b.head&&(b.head.extra=null);b.mode=6;case 6:if(1024&b.flags&&(H<(tt=b.length)&&(tt=H),tt&&(b.head&&(v=b.head.extra_len-b.length,b.head.extra||(b.head.extra=new Array(b.head.extra_len)),r.arraySet(b.head.extra,k,B,tt,v)),512&b.flags&&(b.check=o(b.check,k,tt,B)),H-=tt,B+=tt,b.length-=tt),b.length))break t;b.length=0,b.mode=7;case 7:if(2048&b.flags){if(H===0)break t;for(tt=0;v=k[B+tt++],b.head&&v&&b.length<65536&&(b.head.name+=String.fromCharCode(v)),v&&tt<H;);if(512&b.flags&&(b.check=o(b.check,k,tt,B)),H-=tt,B+=tt,v)break t}else b.head&&(b.head.name=null);b.length=0,b.mode=8;case 8:if(4096&b.flags){if(H===0)break t;for(tt=0;v=k[B+tt++],b.head&&v&&b.length<65536&&(b.head.comment+=String.fromCharCode(v)),v&&tt<H;);if(512&b.flags&&(b.check=o(b.check,k,tt,B)),H-=tt,B+=tt,v)break t}else b.head&&(b.head.comment=null);b.mode=9;case 9:if(512&b.flags){for(;Z<16;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(V!==(65535&b.check)){R.msg="header crc mismatch",b.mode=30;break}Z=V=0}b.head&&(b.head.hcrc=b.flags>>9&1,b.head.done=!0),R.adler=b.check=0,b.mode=12;break;case 10:for(;Z<32;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}R.adler=b.check=d(V),Z=V=0,b.mode=11;case 11:if(b.havedict===0)return R.next_out=W,R.avail_out=F,R.next_in=B,R.avail_in=H,b.hold=V,b.bits=Z,2;R.adler=b.check=1,b.mode=12;case 12:if(O===5||O===6)break t;case 13:if(b.last){V>>>=7&Z,Z-=7&Z,b.mode=27;break}for(;Z<3;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}switch(b.last=1&V,Z-=1,3&(V>>>=1)){case 0:b.mode=14;break;case 1:if(w(b),b.mode=20,O!==6)break;V>>>=2,Z-=2;break t;case 2:b.mode=17;break;case 3:R.msg="invalid block type",b.mode=30}V>>>=2,Z-=2;break;case 14:for(V>>>=7&Z,Z-=7&Z;Z<32;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if((65535&V)!=(V>>>16^65535)){R.msg="invalid stored block lengths",b.mode=30;break}if(b.length=65535&V,Z=V=0,b.mode=15,O===6)break t;case 15:b.mode=16;case 16:if(tt=b.length){if(H<tt&&(tt=H),F<tt&&(tt=F),tt===0)break t;r.arraySet(Y,k,B,tt,W),H-=tt,B+=tt,F-=tt,W+=tt,b.length-=tt;break}b.mode=12;break;case 17:for(;Z<14;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(b.nlen=257+(31&V),V>>>=5,Z-=5,b.ndist=1+(31&V),V>>>=5,Z-=5,b.ncode=4+(15&V),V>>>=4,Z-=4,286<b.nlen||30<b.ndist){R.msg="too many length or distance symbols",b.mode=30;break}b.have=0,b.mode=18;case 18:for(;b.have<b.ncode;){for(;Z<3;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}b.lens[nt[b.have++]]=7&V,V>>>=3,Z-=3}for(;b.have<19;)b.lens[nt[b.have++]]=0;if(b.lencode=b.lendyn,b.lenbits=7,J={bits:b.lenbits},at=c(0,b.lens,0,19,b.lencode,0,b.work,J),b.lenbits=J.bits,at){R.msg="invalid code lengths set",b.mode=30;break}b.have=0,b.mode=19;case 19:for(;b.have<b.nlen+b.ndist;){for(;St=(U=b.lencode[V&(1<<b.lenbits)-1])>>>16&255,Et=65535&U,!((dt=U>>>24)<=Z);){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(Et<16)V>>>=dt,Z-=dt,b.lens[b.have++]=Et;else{if(Et===16){for(C=dt+2;Z<C;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(V>>>=dt,Z-=dt,b.have===0){R.msg="invalid bit length repeat",b.mode=30;break}v=b.lens[b.have-1],tt=3+(3&V),V>>>=2,Z-=2}else if(Et===17){for(C=dt+3;Z<C;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}Z-=dt,v=0,tt=3+(7&(V>>>=dt)),V>>>=3,Z-=3}else{for(C=dt+7;Z<C;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}Z-=dt,v=0,tt=11+(127&(V>>>=dt)),V>>>=7,Z-=7}if(b.have+tt>b.nlen+b.ndist){R.msg="invalid bit length repeat",b.mode=30;break}for(;tt--;)b.lens[b.have++]=v}}if(b.mode===30)break;if(b.lens[256]===0){R.msg="invalid code -- missing end-of-block",b.mode=30;break}if(b.lenbits=9,J={bits:b.lenbits},at=c(u,b.lens,0,b.nlen,b.lencode,0,b.work,J),b.lenbits=J.bits,at){R.msg="invalid literal/lengths set",b.mode=30;break}if(b.distbits=6,b.distcode=b.distdyn,J={bits:b.distbits},at=c(f,b.lens,b.nlen,b.ndist,b.distcode,0,b.work,J),b.distbits=J.bits,at){R.msg="invalid distances set",b.mode=30;break}if(b.mode=20,O===6)break t;case 20:b.mode=21;case 21:if(6<=H&&258<=F){R.next_out=W,R.avail_out=F,R.next_in=B,R.avail_in=H,b.hold=V,b.bits=Z,l(R,q),W=R.next_out,Y=R.output,F=R.avail_out,B=R.next_in,k=R.input,H=R.avail_in,V=b.hold,Z=b.bits,b.mode===12&&(b.back=-1);break}for(b.back=0;St=(U=b.lencode[V&(1<<b.lenbits)-1])>>>16&255,Et=65535&U,!((dt=U>>>24)<=Z);){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(St&&(240&St)==0){for(Ut=dt,zt=St,bt=Et;St=(U=b.lencode[bt+((V&(1<<Ut+zt)-1)>>Ut)])>>>16&255,Et=65535&U,!(Ut+(dt=U>>>24)<=Z);){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}V>>>=Ut,Z-=Ut,b.back+=Ut}if(V>>>=dt,Z-=dt,b.back+=dt,b.length=Et,St===0){b.mode=26;break}if(32&St){b.back=-1,b.mode=12;break}if(64&St){R.msg="invalid literal/length code",b.mode=30;break}b.extra=15&St,b.mode=22;case 22:if(b.extra){for(C=b.extra;Z<C;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}b.length+=V&(1<<b.extra)-1,V>>>=b.extra,Z-=b.extra,b.back+=b.extra}b.was=b.length,b.mode=23;case 23:for(;St=(U=b.distcode[V&(1<<b.distbits)-1])>>>16&255,Et=65535&U,!((dt=U>>>24)<=Z);){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if((240&St)==0){for(Ut=dt,zt=St,bt=Et;St=(U=b.distcode[bt+((V&(1<<Ut+zt)-1)>>Ut)])>>>16&255,Et=65535&U,!(Ut+(dt=U>>>24)<=Z);){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}V>>>=Ut,Z-=Ut,b.back+=Ut}if(V>>>=dt,Z-=dt,b.back+=dt,64&St){R.msg="invalid distance code",b.mode=30;break}b.offset=Et,b.extra=15&St,b.mode=24;case 24:if(b.extra){for(C=b.extra;Z<C;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}b.offset+=V&(1<<b.extra)-1,V>>>=b.extra,Z-=b.extra,b.back+=b.extra}if(b.offset>b.dmax){R.msg="invalid distance too far back",b.mode=30;break}b.mode=25;case 25:if(F===0)break t;if(tt=q-F,b.offset>tt){if((tt=b.offset-tt)>b.whave&&b.sane){R.msg="invalid distance too far back",b.mode=30;break}mt=tt>b.wnext?(tt-=b.wnext,b.wsize-tt):b.wnext-tt,tt>b.length&&(tt=b.length),ut=b.window}else ut=Y,mt=W-b.offset,tt=b.length;for(F<tt&&(tt=F),F-=tt,b.length-=tt;Y[W++]=ut[mt++],--tt;);b.length===0&&(b.mode=21);break;case 26:if(F===0)break t;Y[W++]=b.length,F--,b.mode=21;break;case 27:if(b.wrap){for(;Z<32;){if(H===0)break t;H--,V|=k[B++]<<Z,Z+=8}if(q-=F,R.total_out+=q,b.total+=q,q&&(R.adler=b.check=b.flags?o(b.check,Y,q,W-q):a(b.check,Y,q,W-q)),q=F,(b.flags?V:d(V))!==b.check){R.msg="incorrect data check",b.mode=30;break}Z=V=0}b.mode=28;case 28:if(b.wrap&&b.flags){for(;Z<32;){if(H===0)break t;H--,V+=k[B++]<<Z,Z+=8}if(V!==(4294967295&b.total)){R.msg="incorrect length check",b.mode=30;break}Z=V=0}b.mode=29;case 29:at=1;break t;case 30:at=-3;break t;case 31:return-4;case 32:default:return h}return R.next_out=W,R.avail_out=F,R.next_in=B,R.avail_in=H,b.hold=V,b.bits=Z,(b.wsize||q!==R.avail_out&&b.mode<30&&(b.mode<27||O!==4))&&N(R,R.output,R.next_out,q-R.avail_out)?(b.mode=31,-4):(_t-=R.avail_in,q-=R.avail_out,R.total_in+=_t,R.total_out+=q,b.total+=q,b.wrap&&q&&(R.adler=b.check=b.flags?o(b.check,Y,q,R.next_out-q):a(b.check,Y,q,R.next_out-q)),R.data_type=b.bits+(b.last?64:0)+(b.mode===12?128:0)+(b.mode===20||b.mode===15?256:0),(_t==0&&q===0||O===4)&&at===_&&(at=-5),at)},i.inflateEnd=function(R){if(!R||!R.state)return h;var O=R.state;return O.window&&(O.window=null),R.state=null,_},i.inflateGetHeader=function(R,O){var b;return R&&R.state?(2&(b=R.state).wrap)==0?h:((b.head=O).done=!1,_):h},i.inflateSetDictionary=function(R,O){var b,k=O.length;return R&&R.state?(b=R.state).wrap!==0&&b.mode!==11?h:b.mode===11&&a(1,O,k,0)!==b.check?-3:N(R,O,k,k)?(b.mode=31,-4):(b.havedict=1,_):h},i.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(e,n,i){var r=e("../utils/common"),a=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],o=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],l=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],c=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];n.exports=function(u,f,_,h,g,m,p,d){var x,S,y,A,D,T,L,E,w,N=d.bits,R=0,O=0,b=0,k=0,Y=0,B=0,W=0,H=0,F=0,V=0,Z=null,_t=0,q=new r.Buf16(16),tt=new r.Buf16(16),mt=null,ut=0;for(R=0;R<=15;R++)q[R]=0;for(O=0;O<h;O++)q[f[_+O]]++;for(Y=N,k=15;1<=k&&q[k]===0;k--);if(k<Y&&(Y=k),k===0)return g[m++]=20971520,g[m++]=20971520,d.bits=1,0;for(b=1;b<k&&q[b]===0;b++);for(Y<b&&(Y=b),R=H=1;R<=15;R++)if(H<<=1,(H-=q[R])<0)return-1;if(0<H&&(u===0||k!==1))return-1;for(tt[1]=0,R=1;R<15;R++)tt[R+1]=tt[R]+q[R];for(O=0;O<h;O++)f[_+O]!==0&&(p[tt[f[_+O]]++]=O);if(T=u===0?(Z=mt=p,19):u===1?(Z=a,_t-=257,mt=o,ut-=257,256):(Z=l,mt=c,-1),R=b,D=m,W=O=V=0,y=-1,A=(F=1<<(B=Y))-1,u===1&&852<F||u===2&&592<F)return 1;for(;;){for(L=R-W,w=p[O]<T?(E=0,p[O]):p[O]>T?(E=mt[ut+p[O]],Z[_t+p[O]]):(E=96,0),x=1<<R-W,b=S=1<<B;g[D+(V>>W)+(S-=x)]=L<<24|E<<16|w|0,S!==0;);for(x=1<<R-1;V&x;)x>>=1;if(x!==0?(V&=x-1,V+=x):V=0,O++,--q[R]==0){if(R===k)break;R=f[_+p[O]]}if(Y<R&&(V&A)!==y){for(W===0&&(W=Y),D+=b,H=1<<(B=R-W);B+W<k&&!((H-=q[B+W])<=0);)B++,H<<=1;if(F+=1<<B,u===1&&852<F||u===2&&592<F)return 1;g[y=V&A]=Y<<24|B<<16|D-m|0}}return V!==0&&(g[D+V]=R-W<<24|64<<16|0),d.bits=Y,0}},{"../utils/common":41}],51:[function(e,n,i){n.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(e,n,i){var r=e("../utils/common"),a=0,o=1;function l(U){for(var X=U.length;0<=--X;)U[X]=0}var c=0,u=29,f=256,_=f+1+u,h=30,g=19,m=2*_+1,p=15,d=16,x=7,S=256,y=16,A=17,D=18,T=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],L=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],E=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],w=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],N=new Array(2*(_+2));l(N);var R=new Array(2*h);l(R);var O=new Array(512);l(O);var b=new Array(256);l(b);var k=new Array(u);l(k);var Y,B,W,H=new Array(h);function F(U,X,nt,P,M){this.static_tree=U,this.extra_bits=X,this.extra_base=nt,this.elems=P,this.max_length=M,this.has_stree=U&&U.length}function V(U,X){this.dyn_tree=U,this.max_code=0,this.stat_desc=X}function Z(U){return U<256?O[U]:O[256+(U>>>7)]}function _t(U,X){U.pending_buf[U.pending++]=255&X,U.pending_buf[U.pending++]=X>>>8&255}function q(U,X,nt){U.bi_valid>d-nt?(U.bi_buf|=X<<U.bi_valid&65535,_t(U,U.bi_buf),U.bi_buf=X>>d-U.bi_valid,U.bi_valid+=nt-d):(U.bi_buf|=X<<U.bi_valid&65535,U.bi_valid+=nt)}function tt(U,X,nt){q(U,nt[2*X],nt[2*X+1])}function mt(U,X){for(var nt=0;nt|=1&U,U>>>=1,nt<<=1,0<--X;);return nt>>>1}function ut(U,X,nt){var P,M,z=new Array(p+1),Q=0;for(P=1;P<=p;P++)z[P]=Q=Q+nt[P-1]<<1;for(M=0;M<=X;M++){var $=U[2*M+1];$!==0&&(U[2*M]=mt(z[$]++,$))}}function dt(U){var X;for(X=0;X<_;X++)U.dyn_ltree[2*X]=0;for(X=0;X<h;X++)U.dyn_dtree[2*X]=0;for(X=0;X<g;X++)U.bl_tree[2*X]=0;U.dyn_ltree[2*S]=1,U.opt_len=U.static_len=0,U.last_lit=U.matches=0}function St(U){8<U.bi_valid?_t(U,U.bi_buf):0<U.bi_valid&&(U.pending_buf[U.pending++]=U.bi_buf),U.bi_buf=0,U.bi_valid=0}function Et(U,X,nt,P){var M=2*X,z=2*nt;return U[M]<U[z]||U[M]===U[z]&&P[X]<=P[nt]}function Ut(U,X,nt){for(var P=U.heap[nt],M=nt<<1;M<=U.heap_len&&(M<U.heap_len&&Et(X,U.heap[M+1],U.heap[M],U.depth)&&M++,!Et(X,P,U.heap[M],U.depth));)U.heap[nt]=U.heap[M],nt=M,M<<=1;U.heap[nt]=P}function zt(U,X,nt){var P,M,z,Q,$=0;if(U.last_lit!==0)for(;P=U.pending_buf[U.d_buf+2*$]<<8|U.pending_buf[U.d_buf+2*$+1],M=U.pending_buf[U.l_buf+$],$++,P===0?tt(U,M,X):(tt(U,(z=b[M])+f+1,X),(Q=T[z])!==0&&q(U,M-=k[z],Q),tt(U,z=Z(--P),nt),(Q=L[z])!==0&&q(U,P-=H[z],Q)),$<U.last_lit;);tt(U,S,X)}function bt(U,X){var nt,P,M,z=X.dyn_tree,Q=X.stat_desc.static_tree,$=X.stat_desc.has_stree,et=X.stat_desc.elems,ht=-1;for(U.heap_len=0,U.heap_max=m,nt=0;nt<et;nt++)z[2*nt]!==0?(U.heap[++U.heap_len]=ht=nt,U.depth[nt]=0):z[2*nt+1]=0;for(;U.heap_len<2;)z[2*(M=U.heap[++U.heap_len]=ht<2?++ht:0)]=1,U.depth[M]=0,U.opt_len--,$&&(U.static_len-=Q[2*M+1]);for(X.max_code=ht,nt=U.heap_len>>1;1<=nt;nt--)Ut(U,z,nt);for(M=et;nt=U.heap[1],U.heap[1]=U.heap[U.heap_len--],Ut(U,z,1),P=U.heap[1],U.heap[--U.heap_max]=nt,U.heap[--U.heap_max]=P,z[2*M]=z[2*nt]+z[2*P],U.depth[M]=(U.depth[nt]>=U.depth[P]?U.depth[nt]:U.depth[P])+1,z[2*nt+1]=z[2*P+1]=M,U.heap[1]=M++,Ut(U,z,1),2<=U.heap_len;);U.heap[--U.heap_max]=U.heap[1],(function(ct,gt){var Xt,ft,vt,Ct,Nt,Rt,Gt=gt.dyn_tree,Ht=gt.max_code,se=gt.stat_desc.static_tree,G=gt.stat_desc.has_stree,yt=gt.stat_desc.extra_bits,ot=gt.stat_desc.extra_base,lt=gt.stat_desc.max_length,xt=0;for(Ct=0;Ct<=p;Ct++)ct.bl_count[Ct]=0;for(Gt[2*ct.heap[ct.heap_max]+1]=0,Xt=ct.heap_max+1;Xt<m;Xt++)lt<(Ct=Gt[2*Gt[2*(ft=ct.heap[Xt])+1]+1]+1)&&(Ct=lt,xt++),Gt[2*ft+1]=Ct,Ht<ft||(ct.bl_count[Ct]++,Nt=0,ot<=ft&&(Nt=yt[ft-ot]),Rt=Gt[2*ft],ct.opt_len+=Rt*(Ct+Nt),G&&(ct.static_len+=Rt*(se[2*ft+1]+Nt)));if(xt!==0){do{for(Ct=lt-1;ct.bl_count[Ct]===0;)Ct--;ct.bl_count[Ct]--,ct.bl_count[Ct+1]+=2,ct.bl_count[lt]--,xt-=2}while(0<xt);for(Ct=lt;Ct!==0;Ct--)for(ft=ct.bl_count[Ct];ft!==0;)Ht<(vt=ct.heap[--Xt])||(Gt[2*vt+1]!==Ct&&(ct.opt_len+=(Ct-Gt[2*vt+1])*Gt[2*vt],Gt[2*vt+1]=Ct),ft--)}})(U,X),ut(z,ht,U.bl_count)}function v(U,X,nt){var P,M,z=-1,Q=X[1],$=0,et=7,ht=4;for(Q===0&&(et=138,ht=3),X[2*(nt+1)+1]=65535,P=0;P<=nt;P++)M=Q,Q=X[2*(P+1)+1],++$<et&&M===Q||($<ht?U.bl_tree[2*M]+=$:M!==0?(M!==z&&U.bl_tree[2*M]++,U.bl_tree[2*y]++):$<=10?U.bl_tree[2*A]++:U.bl_tree[2*D]++,z=M,ht=($=0)===Q?(et=138,3):M===Q?(et=6,3):(et=7,4))}function at(U,X,nt){var P,M,z=-1,Q=X[1],$=0,et=7,ht=4;for(Q===0&&(et=138,ht=3),P=0;P<=nt;P++)if(M=Q,Q=X[2*(P+1)+1],!(++$<et&&M===Q)){if($<ht)for(;tt(U,M,U.bl_tree),--$!=0;);else M!==0?(M!==z&&(tt(U,M,U.bl_tree),$--),tt(U,y,U.bl_tree),q(U,$-3,2)):$<=10?(tt(U,A,U.bl_tree),q(U,$-3,3)):(tt(U,D,U.bl_tree),q(U,$-11,7));z=M,ht=($=0)===Q?(et=138,3):M===Q?(et=6,3):(et=7,4)}}l(H);var J=!1;function C(U,X,nt,P){q(U,(c<<1)+(P?1:0),3),(function(M,z,Q,$){St(M),_t(M,Q),_t(M,~Q),r.arraySet(M.pending_buf,M.window,z,Q,M.pending),M.pending+=Q})(U,X,nt)}i._tr_init=function(U){J||((function(){var X,nt,P,M,z,Q=new Array(p+1);for(M=P=0;M<u-1;M++)for(k[M]=P,X=0;X<1<<T[M];X++)b[P++]=M;for(b[P-1]=M,M=z=0;M<16;M++)for(H[M]=z,X=0;X<1<<L[M];X++)O[z++]=M;for(z>>=7;M<h;M++)for(H[M]=z<<7,X=0;X<1<<L[M]-7;X++)O[256+z++]=M;for(nt=0;nt<=p;nt++)Q[nt]=0;for(X=0;X<=143;)N[2*X+1]=8,X++,Q[8]++;for(;X<=255;)N[2*X+1]=9,X++,Q[9]++;for(;X<=279;)N[2*X+1]=7,X++,Q[7]++;for(;X<=287;)N[2*X+1]=8,X++,Q[8]++;for(ut(N,_+1,Q),X=0;X<h;X++)R[2*X+1]=5,R[2*X]=mt(X,5);Y=new F(N,T,f+1,_,p),B=new F(R,L,0,h,p),W=new F(new Array(0),E,0,g,x)})(),J=!0),U.l_desc=new V(U.dyn_ltree,Y),U.d_desc=new V(U.dyn_dtree,B),U.bl_desc=new V(U.bl_tree,W),U.bi_buf=0,U.bi_valid=0,dt(U)},i._tr_stored_block=C,i._tr_flush_block=function(U,X,nt,P){var M,z,Q=0;0<U.level?(U.strm.data_type===2&&(U.strm.data_type=(function($){var et,ht=4093624447;for(et=0;et<=31;et++,ht>>>=1)if(1&ht&&$.dyn_ltree[2*et]!==0)return a;if($.dyn_ltree[18]!==0||$.dyn_ltree[20]!==0||$.dyn_ltree[26]!==0)return o;for(et=32;et<f;et++)if($.dyn_ltree[2*et]!==0)return o;return a})(U)),bt(U,U.l_desc),bt(U,U.d_desc),Q=(function($){var et;for(v($,$.dyn_ltree,$.l_desc.max_code),v($,$.dyn_dtree,$.d_desc.max_code),bt($,$.bl_desc),et=g-1;3<=et&&$.bl_tree[2*w[et]+1]===0;et--);return $.opt_len+=3*(et+1)+5+5+4,et})(U),M=U.opt_len+3+7>>>3,(z=U.static_len+3+7>>>3)<=M&&(M=z)):M=z=nt+5,nt+4<=M&&X!==-1?C(U,X,nt,P):U.strategy===4||z===M?(q(U,2+(P?1:0),3),zt(U,N,R)):(q(U,4+(P?1:0),3),(function($,et,ht,ct){var gt;for(q($,et-257,5),q($,ht-1,5),q($,ct-4,4),gt=0;gt<ct;gt++)q($,$.bl_tree[2*w[gt]+1],3);at($,$.dyn_ltree,et-1),at($,$.dyn_dtree,ht-1)})(U,U.l_desc.max_code+1,U.d_desc.max_code+1,Q+1),zt(U,U.dyn_ltree,U.dyn_dtree)),dt(U),P&&St(U)},i._tr_tally=function(U,X,nt){return U.pending_buf[U.d_buf+2*U.last_lit]=X>>>8&255,U.pending_buf[U.d_buf+2*U.last_lit+1]=255&X,U.pending_buf[U.l_buf+U.last_lit]=255&nt,U.last_lit++,X===0?U.dyn_ltree[2*nt]++:(U.matches++,X--,U.dyn_ltree[2*(b[nt]+f+1)]++,U.dyn_dtree[2*Z(X)]++),U.last_lit===U.lit_bufsize-1},i._tr_align=function(U){q(U,2,3),tt(U,S,N),(function(X){X.bi_valid===16?(_t(X,X.bi_buf),X.bi_buf=0,X.bi_valid=0):8<=X.bi_valid&&(X.pending_buf[X.pending++]=255&X.bi_buf,X.bi_buf>>=8,X.bi_valid-=8)})(U)}},{"../utils/common":41}],53:[function(e,n,i){n.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(e,n,i){(function(r){(function(a,o){if(!a.setImmediate){var l,c,u,f,_=1,h={},g=!1,m=a.document,p=Object.getPrototypeOf&&Object.getPrototypeOf(a);p=p&&p.setTimeout?p:a,l={}.toString.call(a.process)==="[object process]"?function(y){process.nextTick(function(){x(y)})}:(function(){if(a.postMessage&&!a.importScripts){var y=!0,A=a.onmessage;return a.onmessage=function(){y=!1},a.postMessage("","*"),a.onmessage=A,y}})()?(f="setImmediate$"+Math.random()+"$",a.addEventListener?a.addEventListener("message",S,!1):a.attachEvent("onmessage",S),function(y){a.postMessage(f+y,"*")}):a.MessageChannel?((u=new MessageChannel).port1.onmessage=function(y){x(y.data)},function(y){u.port2.postMessage(y)}):m&&"onreadystatechange"in m.createElement("script")?(c=m.documentElement,function(y){var A=m.createElement("script");A.onreadystatechange=function(){x(y),A.onreadystatechange=null,c.removeChild(A),A=null},c.appendChild(A)}):function(y){setTimeout(x,0,y)},p.setImmediate=function(y){typeof y!="function"&&(y=new Function(""+y));for(var A=new Array(arguments.length-1),D=0;D<A.length;D++)A[D]=arguments[D+1];var T={callback:y,args:A};return h[_]=T,l(_),_++},p.clearImmediate=d}function d(y){delete h[y]}function x(y){if(g)setTimeout(x,0,y);else{var A=h[y];if(A){g=!0;try{(function(D){var T=D.callback,L=D.args;switch(L.length){case 0:T();break;case 1:T(L[0]);break;case 2:T(L[0],L[1]);break;case 3:T(L[0],L[1],L[2]);break;default:T.apply(o,L)}})(A)}finally{d(y),g=!1}}}}function S(y){y.source===a&&typeof y.data=="string"&&y.data.indexOf(f)===0&&x(+y.data.slice(f.length))}})(typeof self>"u"?r===void 0?this:r:self)}).call(this,typeof Bo<"u"?Bo:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(Ec)),Ec.exports}var wb=Eb();const lf=Mb(wb);function Es(s){return String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ho(s,t){const e=URL.createObjectURL(s),n=document.createElement("a");n.href=e,n.download=t,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),1500)}class Tb{constructor({rootEl:t,configStore:e,getProcessedAsset:n,onImageReplace:i,onStatus:r}){this.rootEl=t,this.configStore=e,this.getProcessedAsset=n,this.onImageReplace=i,this.onStatus=r||(()=>{}),this.isOpen=!1,this.activeTab="visual",this._renderShell()}open(t){t&&(this.activeTab=t),this.isOpen=!0,this.rootEl.classList.add("is-open"),this.rootEl.setAttribute("aria-hidden","false"),this.syncFromConfig()}close(){this.isOpen=!1,this.rootEl.classList.remove("is-open"),this.rootEl.setAttribute("aria-hidden","true")}_renderShell(){this.rootEl.innerHTML=`
      <div class="studio-backdrop js-close-studio"></div>
      <aside class="studio-drawer" role="dialog" aria-label="Client Customization Studio">
        <header class="studio-header">
          <div>
            <span class="studio-badge">RIDHO STUDIO V7</span>
            <h2>Client Product Configurator</h2>
          </div>
          <button type="button" class="studio-close js-close-studio" aria-label="Close Studio">&times;</button>
        </header>

        <nav class="studio-tabs" role="tablist">
          <button type="button" class="studio-tab is-active" data-tab="visual">1. Image &amp; Style</button>
          <button type="button" class="studio-tab" data-tab="copy">2. Copy &amp; Specs</button>
          <button type="button" class="studio-tab" data-tab="pricing">3. Price &amp; Buy</button>
          <button type="button" class="studio-tab" data-tab="export">4. Save &amp; Export</button>
        </nav>

        <div class="studio-body">
          <!-- TAB 1: IMAGE & STYLE -->
          <section class="studio-pane is-active" data-pane="visual">
            <div class="studio-group">
              <label class="studio-label">Product Image (Transparent PNG / WebP)</label>
              <div class="upload-dropzone" id="studio-dropzone">
                <input type="file" id="studio-file-input" accept="image/png,image/webp,image/jpeg" hidden />
                <button type="button" class="btn btn-secondary btn-sm" id="studio-upload-btn">
                  Upload New Product Image
                </button>
                <span class="upload-hint">Drop PNG here or click to replace client product live</span>
              </div>
              <div class="preview-pair">
                <div class="preview-box">
                  <span>Processed Alpha</span>
                  <div class="checker-bg"><img id="studio-preview-color" alt="Product preview" /></div>
                </div>
                <div class="preview-box">
                  <span>2.5D Depth Map</span>
                  <div class="dark-bg"><img id="studio-preview-depth" alt="Generated depth map" /></div>
                </div>
              </div>
              <p class="studio-diag" id="studio-image-diag">Analyzing image...</p>
            </div>

            <div class="studio-group">
              <label class="studio-label">Accent Lighting Preset</label>
              <div class="preset-chips" id="studio-accent-presets">
                ${cm.map(t=>`
                  <button type="button" class="preset-chip" data-primary="${t.primary}" data-secondary="${t.secondary}">
                    <span class="swatch-pair">
                      <i style="background:${t.primary}"></i>
                      <i style="background:${t.secondary}"></i>
                    </span>
                    ${Es(t.label)}
                  </button>
                `).join("")}
              </div>
              <div class="field-row-2">
                <label class="field">
                  <span>Primary Accent</span>
                  <input type="color" id="field-accentColor" />
                </label>
                <label class="field">
                  <span>Secondary Accent</span>
                  <input type="color" id="field-secondaryAccentColor" />
                </label>
              </div>
            </div>

            <div class="studio-group">
              <label class="studio-label">Background Theme</label>
              <div class="theme-grid" id="studio-theme-presets">
                ${Object.values(Kr).map(t=>`
                  <button type="button" class="theme-card" data-theme-id="${t.id}">
                    <span class="theme-swatch" style="background:${t.bgPrimary}; border-color:${t.borderSubtle}"></span>
                    <span>${Es(t.label)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </section>

          <!-- TAB 2: COPY & SPECS -->
          <section class="studio-pane" data-pane="copy">
            <div class="field-row-2">
              <label class="field">
                <span>Brand Name</span>
                <input type="text" id="field-brandName" />
              </label>
              <label class="field">
                <span>Product Name</span>
                <input type="text" id="field-productName" />
              </label>
            </div>
            <label class="field">
              <span>Main Headline</span>
              <input type="text" id="field-mainHeadline" />
            </label>
            <label class="field">
              <span>Tagline / Edition</span>
              <input type="text" id="field-tagline" />
            </label>
            <label class="field">
              <span>Product Description</span>
              <textarea id="field-productDescription" rows="3"></textarea>
            </label>

            <div class="studio-group">
              <div class="group-head">
                <label class="studio-label">Product Benefits</label>
                <button type="button" class="btn-mini" id="add-benefit-btn">+ Add Benefit</button>
              </div>
              <div id="studio-benefits-editor" class="repeater-list"></div>
            </div>

            <div class="studio-group">
              <div class="group-head">
                <label class="studio-label">Product Specifications</label>
                <button type="button" class="btn-mini" id="add-spec-btn">+ Add Spec</button>
              </div>
              <div id="studio-specs-editor" class="repeater-list"></div>
            </div>
          </section>

          <!-- TAB 3: PRICING & PURCHASE -->
          <section class="studio-pane" data-pane="pricing">
            <div class="field-row-3">
              <label class="field">
                <span>Currency</span>
                <input type="text" id="field-currencySymbol" />
              </label>
              <label class="field">
                <span>Product Price</span>
                <input type="text" id="field-productPrice" />
              </label>
              <label class="field">
                <span>Original Price</span>
                <input type="text" id="field-originalPrice" />
              </label>
            </div>
            <label class="field">
              <span>Promotion Banner</span>
              <input type="text" id="field-promotionText" />
            </label>

            <div class="studio-group">
              <div class="group-head">
                <label class="studio-label">Purchase Channels (Empty = Hidden)</label>
                <div class="inline-btns">
                  <button type="button" class="btn-mini" id="fill-demo-links-btn">Fill Demo Links</button>
                  <button type="button" class="btn-mini" id="clear-links-btn">Clear</button>
                </div>
              </div>
              <label class="field">
                <span>WhatsApp Number (e.g. 628123456789)</span>
                <input type="text" id="field-whatsappNumber" placeholder="Leave blank to hide" />
              </label>
              <label class="field">
                <span>WhatsApp Automatic Message</span>
                <textarea id="field-whatsappMessage" rows="2"></textarea>
              </label>
              <label class="field">
                <span>Shopee URL</span>
                <input type="url" id="field-shopeeUrl" placeholder="https://shopee.co.id/..." />
              </label>
              <label class="field">
                <span>Tokopedia URL</span>
                <input type="url" id="field-tokopediaUrl" placeholder="https://tokopedia.com/..." />
              </label>
              <label class="field">
                <span>TikTok Shop URL</span>
                <input type="url" id="field-tiktokShopUrl" placeholder="https://shop.tiktok.com/..." />
              </label>
              <div class="field-row-2">
                <label class="field">
                  <span>Other Purchase URL</span>
                  <input type="url" id="field-otherPurchaseUrl" placeholder="https://..." />
                </label>
                <label class="field">
                  <span>Other Button Label</span>
                  <input type="text" id="field-otherPurchaseLabel" placeholder="Official Store" />
                </label>
              </div>
            </div>
          </section>

          <!-- TAB 4: SAVE & EXPORT -->
          <section class="studio-pane" data-pane="export">
            <div class="export-card">
              <h3>Configuration Persistence</h3>
              <p>Changes preview live immediately. Save to browser storage or reset back to the default MIXIO demo.</p>
              <div class="export-actions">
                <button type="button" class="btn btn-primary btn-sm" id="studio-save-btn">Save Configuration</button>
                <button type="button" class="btn btn-secondary btn-sm" id="studio-reset-btn">Reset to Default</button>
              </div>
            </div>

            <div class="export-card">
              <h3>Client JSON Config</h3>
              <p>Export or import a lightweight JSON profile to switch between multiple clients rapidly.</p>
              <div class="export-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="studio-download-json">Download JSON</button>
                <button type="button" class="btn btn-secondary btn-sm" id="studio-import-json-btn">Import JSON</button>
                <input type="file" id="studio-import-json-input" accept="application/json" hidden />
              </div>
            </div>

            <div class="export-card">
              <h3>Export Production-Ready Package (.ZIP)</h3>
              <p>Generates a deployable Cloudflare Pages static website bundle (with your customized client config &amp; product image embedded) or a client asset package.</p>
              <div class="export-actions">
                <button type="button" class="btn btn-primary btn-sm" id="studio-export-site-zip">
                  Generate Build-Ready Website (.ZIP)
                </button>
                <button type="button" class="btn btn-secondary btn-sm" id="studio-export-project-zip">
                  Export Client Project Bundle (.ZIP)
                </button>
              </div>
              <p class="studio-diag" id="studio-export-status"></p>
            </div>
          </section>
        </div>
      </aside>
    `,this._bindEvents()}_bindEvents(){var a,o,l,c,u,f,_,h,g,m;this.rootEl.querySelectorAll(".js-close-studio").forEach(p=>{p.addEventListener("click",()=>this.close())}),this.rootEl.querySelectorAll(".studio-tab").forEach(p=>{p.addEventListener("click",()=>{this.activeTab=p.dataset.tab,this._syncTabUi()})}),["brandName","productName","mainHeadline","tagline","productDescription","currencySymbol","productPrice","originalPrice","promotionText","whatsappNumber","whatsappMessage","shopeeUrl","tokopediaUrl","tiktokShopUrl","otherPurchaseUrl","otherPurchaseLabel","accentColor","secondaryAccentColor"].forEach(p=>{const d=this.rootEl.querySelector(`#field-${p}`);d&&d.addEventListener("input",()=>{this.configStore.update({[p]:d.value},{persist:!0})})}),this.rootEl.querySelectorAll("#studio-accent-presets .preset-chip").forEach(p=>{p.addEventListener("click",()=>{const d=p.dataset.primary,x=p.dataset.secondary;this.configStore.update({accentColor:d,secondaryAccentColor:x},{persist:!0}),this.syncFromConfig()})}),this.rootEl.querySelectorAll("#studio-theme-presets .theme-card").forEach(p=>{p.addEventListener("click",()=>{this.configStore.update({themeId:p.dataset.themeId},{persist:!0}),this.syncFromConfig()})});const e=this.rootEl.querySelector("#studio-file-input"),n=this.rootEl.querySelector("#studio-upload-btn"),i=this.rootEl.querySelector("#studio-dropzone");n==null||n.addEventListener("click",()=>e==null?void 0:e.click()),e==null||e.addEventListener("change",p=>{var x;const d=(x=p.target.files)==null?void 0:x[0];d&&this._handleUploadedFile(d)}),i==null||i.addEventListener("dragover",p=>{p.preventDefault(),i.classList.add("is-dragover")}),i==null||i.addEventListener("dragleave",()=>i.classList.remove("is-dragover")),i==null||i.addEventListener("drop",p=>{var x,S;p.preventDefault(),i.classList.remove("is-dragover");const d=(S=(x=p.dataTransfer)==null?void 0:x.files)==null?void 0:S[0];d&&this._handleUploadedFile(d)}),(a=this.rootEl.querySelector("#add-benefit-btn"))==null||a.addEventListener("click",()=>{const p=[...this.configStore.get().benefits||[]];p.push({title:"New Client Benefit",description:"Editable benefit summary."}),this.configStore.update({benefits:p},{persist:!0}),this._renderRepeaters()}),(o=this.rootEl.querySelector("#add-spec-btn"))==null||o.addEventListener("click",()=>{const p=[...this.configStore.get().specifications||[]];p.push({label:"New Spec",value:"[Editable Value]"}),this.configStore.update({specifications:p},{persist:!0}),this._renderRepeaters()}),(l=this.rootEl.querySelector("#fill-demo-links-btn"))==null||l.addEventListener("click",()=>{this.configStore.update({whatsappNumber:"6280000000000",shopeeUrl:"https://example.com/shopee-demo",tokopediaUrl:"https://example.com/tokopedia-demo",tiktokShopUrl:"https://example.com/tiktok-shop-demo",otherPurchaseUrl:"https://example.com/official-store-demo"},{persist:!0}),this.syncFromConfig()}),(c=this.rootEl.querySelector("#clear-links-btn"))==null||c.addEventListener("click",()=>{this.configStore.update({whatsappNumber:"",shopeeUrl:"",tokopediaUrl:"",tiktokShopUrl:"",otherPurchaseUrl:""},{persist:!0}),this.syncFromConfig()}),(u=this.rootEl.querySelector("#studio-save-btn"))==null||u.addEventListener("click",()=>{const p=this.configStore.save();this._setExportMsg(p.ok?"Configuration saved to browser storage.":`Save warning: ${p.error}`)}),(f=this.rootEl.querySelector("#studio-reset-btn"))==null||f.addEventListener("click",()=>{this.configStore.reset(),this.syncFromConfig(),this._setExportMsg("Reset to default MIXIO demo configuration.")}),(_=this.rootEl.querySelector("#studio-download-json"))==null||_.addEventListener("click",()=>{const p=this.configStore.get(),d=new Blob([JSON.stringify(p,null,2)],{type:"application/json"}),x=(p.brandName||"client").toLowerCase().replace(/[^a-z0-9]+/g,"-");Ho(d,`${x}-config.json`),this._setExportMsg("Downloaded client JSON configuration.")});const r=this.rootEl.querySelector("#studio-import-json-input");(h=this.rootEl.querySelector("#studio-import-json-btn"))==null||h.addEventListener("click",()=>r==null?void 0:r.click()),r==null||r.addEventListener("change",async p=>{var x;const d=(x=p.target.files)==null?void 0:x[0];if(d)try{const S=await d.text(),y=JSON.parse(S);this.configStore.update(y,{persist:!0,imageChanged:!!y.imagePath}),this.syncFromConfig(),this._setExportMsg(`Imported configuration from ${d.name}.`)}catch(S){this._setExportMsg(`Invalid JSON file: ${S==null?void 0:S.message}`)}}),(g=this.rootEl.querySelector("#studio-export-project-zip"))==null||g.addEventListener("click",()=>{this._exportProjectBundleZip()}),(m=this.rootEl.querySelector("#studio-export-site-zip"))==null||m.addEventListener("click",()=>{this._exportBuildReadySiteZip()})}_handleUploadedFile(t){const e=new FileReader;e.onload=async()=>{const n=String(e.result||"");this.configStore.update({imagePath:n,imageFileName:t.name},{persist:!0,imageChanged:!0}),this.onImageReplace&&await this.onImageReplace(n),this.syncFromConfig()},e.readAsDataURL(t)}_syncTabUi(){this.rootEl.querySelectorAll(".studio-tab").forEach(t=>{t.classList.toggle("is-active",t.dataset.tab===this.activeTab)}),this.rootEl.querySelectorAll(".studio-pane").forEach(t=>{t.classList.toggle("is-active",t.dataset.pane===this.activeTab)})}syncFromConfig(){var a;this._syncTabUi();const t=this.configStore.get();Object.keys(t).forEach(o=>{const l=this.rootEl.querySelector(`#field-${o}`);l&&typeof t[o]=="string"&&(l.value=t[o])}),this.rootEl.querySelectorAll("#studio-theme-presets .theme-card").forEach(o=>{o.classList.toggle("is-active",o.dataset.themeId===t.themeId)});const e=(a=this.getProcessedAsset)==null?void 0:a.call(this),n=this.rootEl.querySelector("#studio-preview-color"),i=this.rootEl.querySelector("#studio-preview-depth"),r=this.rootEl.querySelector("#studio-image-diag");if(e&&(n&&(n.src=e.previewDataUrl),i&&(i.src=e.depthPreviewUrl),r)){const o=e.hasTransparency?"":" Warning: low alpha transparency detected — transparent PNG recommended.";r.textContent=`${e.originalWidth}x${e.originalHeight}px | Alpha ${e.transparencyPercent}% | ${e.segmentationNote}${o}`}this._renderRepeaters()}_renderRepeaters(){const t=this.configStore.get(),e=this.rootEl.querySelector("#studio-benefits-editor");e&&(e.innerHTML=(t.benefits||[]).map((i,r)=>`
          <div class="repeater-row">
            <input type="text" data-b-title="${r}" value="${Es(i.title)}" placeholder="Benefit title" />
            <input type="text" data-b-desc="${r}" value="${Es(i.description)}" placeholder="Description" />
            <button type="button" class="btn-del" data-b-del="${r}" title="Remove">&times;</button>
          </div>
        `).join(""),e.querySelectorAll("[data-b-title]").forEach(i=>{i.addEventListener("input",()=>{const r=[...this.configStore.get().benefits];r[Number(i.dataset.bTitle)].title=i.value,this.configStore.update({benefits:r},{persist:!0})})}),e.querySelectorAll("[data-b-desc]").forEach(i=>{i.addEventListener("input",()=>{const r=[...this.configStore.get().benefits];r[Number(i.dataset.bDesc)].description=i.value,this.configStore.update({benefits:r},{persist:!0})})}),e.querySelectorAll("[data-b-del]").forEach(i=>{i.addEventListener("click",()=>{const r=this.configStore.get().benefits.filter((a,o)=>o!==Number(i.dataset.bDel));this.configStore.update({benefits:r},{persist:!0}),this._renderRepeaters()})}));const n=this.rootEl.querySelector("#studio-specs-editor");n&&(n.innerHTML=(t.specifications||[]).map((i,r)=>`
          <div class="repeater-row">
            <input type="text" data-s-label="${r}" value="${Es(i.label)}" placeholder="Spec label" />
            <input type="text" data-s-val="${r}" value="${Es(i.value)}" placeholder="Spec value" />
            <button type="button" class="btn-del" data-s-del="${r}" title="Remove">&times;</button>
          </div>
        `).join(""),n.querySelectorAll("[data-s-label]").forEach(i=>{i.addEventListener("input",()=>{const r=[...this.configStore.get().specifications];r[Number(i.dataset.sLabel)].label=i.value,this.configStore.update({specifications:r},{persist:!0})})}),n.querySelectorAll("[data-s-val]").forEach(i=>{i.addEventListener("input",()=>{const r=[...this.configStore.get().specifications];r[Number(i.dataset.sVal)].value=i.value,this.configStore.update({specifications:r},{persist:!0})})}),n.querySelectorAll("[data-s-del]").forEach(i=>{i.addEventListener("click",()=>{const r=this.configStore.get().specifications.filter((a,o)=>o!==Number(i.dataset.sDel));this.configStore.update({specifications:r},{persist:!0}),this._renderRepeaters()})}))}_setExportMsg(t){const e=this.rootEl.querySelector("#studio-export-status");e&&(e.textContent=t),this.onStatus(t)}async _getActiveAssetBlob(){const t=this.configStore.get();return await(await fetch(t.imagePath)).blob()}async _exportProjectBundleZip(){var t;this._setExportMsg("Packaging client project bundle...");try{const e={...this.configStore.get()},n=await this._getActiveAssetBlob(),i=(t=e.imageFileName)!=null&&t.toLowerCase().endsWith(".webp")?"webp":"png",r=`public/assets/client-product.${i}`;e.imagePath=`assets/client-product.${i}`;const a=new lf;a.file("config/client-config.json",JSON.stringify(e,null,2)),a.file(r,n),a.file("DEPLOY-GUIDE.txt",["RIDHO DIGITAL STUDIO V7 — CLIENT PROJECT BUNDLE",`Brand: ${e.brandName}`,`Product: ${e.productName}`,"",`1. Copy public/assets/client-product.${i} into your repo's public/assets/ folder.`,"2. Use config/client-config.json as your client preset or import it in Client Studio.","3. Build with: npm run build (Output directory: dist) for Cloudflare Pages."].join(`
`));const o=await a.generateAsync({type:"blob"}),l=(e.brandName||"client").toLowerCase().replace(/[^a-z0-9]+/g,"-");Ho(o,`${l}-studio-bundle.zip`),this._setExportMsg("Exported client project bundle (.ZIP).")}catch(e){this._setExportMsg(`Export failed: ${e==null?void 0:e.message}`)}}async _exportBuildReadySiteZip(){var t;this._setExportMsg("Building standalone Cloudflare Pages website ZIP...");try{const e={...this.configStore.get()},n=await this._getActiveAssetBlob(),i=(t=e.imageFileName)!=null&&t.toLowerCase().endsWith(".webp")?"webp":"png",r=`assets/client-product.${i}`;e.imagePath=r;const a=new lf;a.file(r,n),a.file("client-config.json",JSON.stringify(e,null,2)),a.file("_headers",`/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`);const o=Array.from(document.querySelectorAll('script[type="module"][src]')).map(d=>d.getAttribute("src")).filter(d=>d&&!d.includes("/src/")&&!d.includes("@vite")),l=Array.from(document.querySelectorAll('link[rel="stylesheet"][href]')).map(d=>d.getAttribute("href")).filter(d=>d&&!d.includes("/src/"));if(o.length===0){a.file("README-BUILD.txt",["You exported from Vite development mode.",'To generate a pure static HTML/JS/CSS bundle directly in the browser, run `npm run build` and open `npm run preview` (or your deployed Cloudflare Pages URL), then click "Generate Build-Ready Website (.ZIP)".',"Your client-config.json and assets/client-product."+i+" are already packaged in this ZIP."].join(`

`));const d=await a.generateAsync({type:"blob"}),x=(e.brandName||"client").toLowerCase().replace(/[^a-z0-9]+/g,"-");Ho(d,`${x}-cloudflare-package.zip`),this._setExportMsg("Exported asset + config package (run via built preview for full minified dist ZIP).");return}const c=document.documentElement.cloneNode(!0),u=document.createElement("script");u.id="ridho-embedded-config",u.type="application/json",u.textContent=JSON.stringify(e);for(const d of o){const x=d.replace(/^\.\//,""),y=await(await fetch(d)).arrayBuffer();a.file(x,y)}for(const d of l){const x=d.replace(/^\.\//,""),y=await(await fetch(d)).arrayBuffer();a.file(x,y)}const f=c.querySelector("head"),_=c.querySelector("#ridho-embedded-config");_&&_.remove(),f==null||f.appendChild(u);const h=c.querySelector("#studio-drawer-root");h==null||h.classList.remove("is-open"),h==null||h.setAttribute("aria-hidden","true");const g=f==null?void 0:f.querySelector("title");g&&(g.textContent=`${e.brandName} — ${e.productName}`),a.file("index.html",`<!doctype html>
${c.outerHTML}`);const m=await a.generateAsync({type:"blob"}),p=(e.brandName||"client").toLowerCase().replace(/[^a-z0-9]+/g,"-");Ho(m,`${p}-build-ready-site.zip`),this._setExportMsg("Generated build-ready Cloudflare Pages website (.ZIP)! Ready to upload.")}catch(e){this._setExportMsg(`Build export failed: ${e==null?void 0:e.message}`)}}}let Ia=null,_r=null,nr=null,rl=null;function Xa(s){const t=document.getElementById("studio-toast");t&&(t.textContent=s,t.classList.add("is-visible"),clearTimeout(Xa._timer),Xa._timer=setTimeout(()=>t.classList.remove("is-visible"),3200))}function Ab(s){document.querySelectorAll("#scene-dock .dock-item").forEach((t,e)=>{t.classList.toggle("is-active",e===s)})}async function wc(s){var e;const t=window.matchMedia("(max-width: 768px)").matches;try{Ia=await mm(s,{maxDimension:t?960:1360}),_r==null||_r.setProcessedProduct(Ia),Fu(Go.get(),Ia),(e=document.getElementById("stage-loader"))==null||e.classList.add("is-hidden")}catch(n){console.error("[RIDHO V7] Failed to process product image:",n),Xa(`Image error: ${(n==null?void 0:n.message)||"Unable to load product image"}`)}}function cf(s){const t=Kr[s.themeId]||Kr.obsidian;_r==null||_r.setThemeAndAccents({accentPrimary:s.accentColor,accentSecondary:s.secondaryAccentColor,floorBaseColor:t.studioFloor}),document.title=`${s.brandName} — ${s.productName}`}function Cb(){document.body.addEventListener("click",s=>{const t=s.target.closest(".js-open-studio");if(t){const i=t.dataset.studioTab||"visual";rl==null||rl.open(i);return}if(s.target.closest(".js-play-reel")){nr==null||nr.playCommercialReel();return}const n=s.target.closest("#scene-dock .dock-item");if(n){const i=Number(n.dataset.sceneIndex);nr==null||nr.jumpToScene(i)}})}function Rb(){const s=document.getElementById("scene-dock");s&&(s.innerHTML=Nu.map((t,e)=>`
      <button type="button" class="dock-item ${e===0?"is-active":""}" data-scene-index="${e}">
        <span class="dock-num">${t.num}</span>
        <span class="dock-label">${t.label}</span>
      </button>
    `).join(""))}async function Pb(){const s=Go.get();Fu(s,null),Rb();const t=document.getElementById("hypermotion-canvas"),e=document.getElementById("webgl-fallback-stage");_r=new Uy({canvas:t,fallbackEl:e,onStatusChange:n=>{const i=document.getElementById("engine-status-pill");i&&(i.textContent=n.webgl?"WEBGL 2.5D ACTIVE":"2.5D CSS FALLBACK")}}),cf(s),nr=new xb({sceneManager:_r,onSceneChange:n=>Ab(n),onReelStateChange:n=>{document.querySelectorAll(".js-play-reel").forEach(i=>{i.classList.toggle("is-playing",n),i.innerHTML=n?'<span class="reel-icon">&#9632;</span> Stop Commercial Reel':'<span class="reel-icon">&#9654;</span> Play 5-Scene Commercial Reel'})}}),rl=new Tb({rootEl:document.getElementById("studio-drawer-root"),configStore:Go,getProcessedAsset:()=>Ia,onImageReplace:async n=>{await wc(n),Xa("Product asset analyzed & updated in 3D stage.")},onStatus:n=>Xa(n)}),Cb(),Go.subscribe((n,i)=>{cf(n),Fu(n,Ia),i!=null&&i.imageChanged&&wc(n.imagePath)}),await wc(s.imagePath),nr.init()}window.addEventListener("DOMContentLoaded",Pb);
