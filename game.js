(()=>{var Su="170";var Dm=0,Of=1,Lm=2;var tp=1,Um=2,Ri=3,as=0,Je=1,rn=2,ss=0,_r=1,Ff=2,kf=3,Bf=4,Nm=5,Rs=100,Om=101,Fm=102,km=103,Bm=104,zm=200,Hm=201,Gm=202,Vm=203,jl=204,Ql=205,Wm=206,Xm=207,qm=208,$m=209,Ym=210,Zm=211,Jm=212,Km=213,jm=214,th=0,eh=1,nh=2,Sr=3,ih=4,sh=5,rh=6,oh=7,Eu=0,Qm=1,t0=2,rs=0,e0=1,n0=2,i0=3,s0=4,r0=5,o0=6,a0=7;var ep=300,Er=301,wr=302,ah=303,ch=304,kc=306,lh=1e3,Is=1001,hh=1002,_n=1003,c0=1004;var da=1005;var mi=1006,ml=1007;var Ps=1008;var Ui=1009,np=1010,ip=1011,bo=1012,wu=1013,Ds=1014,gi=1015,zo=1016,Tu=1017,Au=1018,Tr=1020,sp=35902,rp=1021,op=1022,ni=1023,ap=1024,cp=1025,vr=1026,Ar=1027,Ho=1028,Ru=1029,lp=1030,Cu=1031;var Iu=1033,Za=33776,Ja=33777,Ka=33778,ja=33779,uh=35840,fh=35841,dh=35842,ph=35843,mh=36196,gh=37492,xh=37496,yh=37808,_h=37809,vh=37810,Mh=37811,bh=37812,Sh=37813,Eh=37814,wh=37815,Th=37816,Ah=37817,Rh=37818,Ch=37819,Ih=37820,Ph=37821,Qa=36492,Dh=36494,Lh=36495,hp=36283,Uh=36284,Nh=36285,Oh=36286;var ec=2300,Fh=2301,gl=2302,zf=2400,Hf=2401,Gf=2402;var l0=3200,h0=3201;var Pu=0,u0=1,is="",hn="srgb",Lr="srgb-linear",Bc="linear",ve="srgb";var js=7680;var Vf=519,f0=512,d0=513,p0=514,up=515,m0=516,g0=517,x0=518,y0=519,kh=35044,fp=35048;var Wf="300 es",Pi=2e3,nc=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,Bh=180/Math.PI;function Di(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function un(n,t,e){return Math.max(t,Math.min(e,n))}function _0(n,t){return(n%t+t)%t}function xl(n,t,e){return(1-e)*n+e*t}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ot=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],C=s[2],E=s[5],w=s[8];return r[0]=o*x+a*v+c*C,r[3]=o*g+a*_+c*E,r[6]=o*m+a*y+c*w,r[1]=l*x+h*v+u*C,r[4]=l*g+h*_+u*E,r[7]=l*m+h*y+u*w,r[2]=f*x+d*v+p*C,r[5]=f*g+d*_+p*E,r[8]=f*m+d*y+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Zt;function dp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ic(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function v0(){let n=ic("canvas");return n.style.display="block",n}var Xf={};function xo(n){n in Xf||(Xf[n]=!0,console.warn(n))}function M0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function b0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function S0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(n.r=Li(n.r),n.g=Li(n.g),n.b=Li(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(n.r=Mr(n.r),n.g=Mr(n.g),n.b=Mr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===is?Bc:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qf=[.64,.33,.3,.6,.15,.06],$f=[.2126,.7152,.0722],Yf=[.3127,.329],Zf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[Lr]:{primaries:qf,whitePoint:Yf,transfer:Bc,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:$f,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:qf,whitePoint:Yf,transfer:ve,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:$f,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var Qs,zh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qs===void 0&&(Qs=ic("canvas")),Qs.width=t.width,Qs.height=t.height;let i=Qs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Qs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ic("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E0=0,sc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_l(s[o].image)):r.push(_l(s[o]))}else r=_l(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,bn=class n extends cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Is,s=Is,r=mi,o=Ps,a=ni,c=Ui,l=n.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Di(),this.name="",this.source=new sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ep)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lh:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lh:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=ep;bn.DEFAULT_ANISOTROPY=1;var be=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(d+1)/2,C=(m+1)/2,E=(h+f)/4,w=(u+x)/4,R=(p+g)/4;return _>y&&_>C?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=E/i,r=w/i):y>C?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=R/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=w/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hh=class extends cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new sc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends Hh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},rc=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gh=class extends bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let g=1-a,m=c*f+l*d+h*p+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,m*v);g=Math.sin(g*E)/C,a=Math.sin(a*E)/C}let y=a*v;if(c=c*g+f*y,l=l*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(un(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new P,Kf=new ii,Oi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),ma.subVectors(this.max,ro),tr.subVectors(t.a,ro),er.subVectors(t.b,ro),nr.subVectors(t.c,ro),Ki.subVectors(er,tr),ji.subVectors(nr,er),Ms.subVectors(tr,nr);let e=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-Ms.z,Ms.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,Ms.z,0,-Ms.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-Ms.y,Ms.x,0];return!Ml(e,tr,er,nr,ma)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,tr,er,nr,ma))?!1:(ga.crossVectors(Ki,ji),e=[ga.x,ga.y,ga.z],Ml(e,tr,er,nr,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Si=[new P,new P,new P,new P,new P,new P,new P,new P],Qn=new P,pa=new Oi,tr=new P,er=new P,nr=new P,Ki=new P,ji=new P,Ms=new P,ro=new P,ma=new P,ga=new P,bs=new P;function Ml(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){bs.fromArray(n,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=t.dot(bs),l=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var T0=new Oi,oo=new P,bl=new P,Fi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):T0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(bl)),this.expandByPoint(oo.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new P,Sl=new P,xa=new P,Qi=new P,El=new P,ya=new P,wl=new P,Rr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sl.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),Qi.copy(this.origin).sub(Sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xa),a=Qi.dot(this.direction),c=-Qi.dot(xa),l=Qi.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(xa,f),d}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){El.subVectors(e,t),ya.subVectors(i,t),wl.crossVectors(El,ya);let o=this.direction.dot(wl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,t);let c=a*this.direction.dot(ya.crossVectors(Qi,ya));if(c<0)return null;let l=a*this.direction.dot(El.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(wl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),o=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A0,t,R0)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),ts.crossVectors(i,In),ts.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ts.crossVectors(i,In)),ts.normalize(),_a.crossVectors(In,ts),s[0]=ts.x,s[4]=_a.x,s[8]=In.x,s[1]=ts.y,s[5]=_a.y,s[9]=In.y,s[2]=ts.z,s[6]=_a.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],C=i[15],E=s[0],w=s[4],R=s[8],b=s[12],M=s[1],I=s[5],z=s[9],N=s[13],U=s[2],H=s[6],L=s[10],W=s[14],G=s[3],et=s[7],st=s[11],pt=s[15];return r[0]=o*E+a*M+c*U+l*G,r[4]=o*w+a*I+c*H+l*et,r[8]=o*R+a*z+c*L+l*st,r[12]=o*b+a*N+c*W+l*pt,r[1]=h*E+u*M+f*U+d*G,r[5]=h*w+u*I+f*H+d*et,r[9]=h*R+u*z+f*L+d*st,r[13]=h*b+u*N+f*W+d*pt,r[2]=p*E+x*M+g*U+m*G,r[6]=p*w+x*I+g*H+m*et,r[10]=p*R+x*z+g*L+m*st,r[14]=p*b+x*N+g*W+m*pt,r[3]=v*E+_*M+y*U+C*G,r[7]=v*w+_*I+y*H+C*et,r[11]=v*R+_*z+y*L+C*st,r[15]=v*b+_*N+y*W+C*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=u*g*l-x*f*l+x*c*d-a*g*d-u*c*m+a*f*m,_=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,y=h*x*l-p*u*l+p*a*d-o*x*d-h*a*m+o*u*m,C=p*u*c-h*x*c-p*a*f+o*x*f+h*a*g-o*u*g,E=e*v+i*_+s*y+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=v*w,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*w,t[2]=(a*g*r-x*c*r+x*s*l-i*g*l-a*s*m+i*c*m)*w,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*w,t[4]=_*w,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*w,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=y*w,t[9]=(p*u*r-h*x*r-p*i*d+e*x*d+h*i*m-e*u*m)*w,t[10]=(o*x*r-p*a*r+p*i*l-e*x*l-o*i*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*w,t[12]=C*w,t[13]=(h*x*s-p*u*s+p*i*f-e*x*f-h*i*g+e*u*g)*w,t[14]=(p*a*s-o*x*s-p*i*c+e*x*c+o*i*g-e*a*g)*w,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=c*l,_=c*h,y=c*u,C=i.x,E=i.y,w=i.z;return s[0]=(1-(x+m))*C,s[1]=(d+y)*C,s[2]=(p-_)*C,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+m))*E,s[6]=(g+v)*E,s[7]=0,s[8]=(p+_)*w,s[9]=(g-v)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let l=1/r,h=1/o,u=1/a;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Pi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===Pi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===nc)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pi){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,d=(i+s)*h,p,x;if(a===Pi)p=(o+r)*u,x=-2*u;else if(a===nc)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ir=new P,ti=new ae,A0=new P(0,0,0),R0=new P(1,1,1),ts=new P,_a=new P,In=new P,jf=new ae,Qf=new ii,Dn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C0=0,td=new P,sr=new ii,wi=new ae,va=new P,ao=new P,I0=new P,P0=new ii,ed=new P(1,0,0),nd=new P(0,1,0),id=new P(0,0,1),sd={type:"added"},D0={type:"removed"},rr={type:"childadded",child:null},Tl={type:"childremoved",child:null},je=class n extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new Dn,i=new ii,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Zt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?va.copy(t):va.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ao,va,this.up):wi.lookAt(va,ao,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(wi),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sd),rr.child=t,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D0),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sd),rr.child=t,this.dispatchEvent(rr),rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,P0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};je.DEFAULT_UP=new P(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new P,Ti=new P,Al=new P,Ai=new P,or=new P,ar=new P,rd=new P,Rl=new P,Cl=new P,Il=new P,Pl=new be,Dl=new be,Ll=new be,Ii=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Ti.subVectors(i,e),Al.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ti),c=ei.dot(Al),l=Ti.dot(Ti),h=Ti.dot(Al),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ai.x),c.addScaledVector(o,Ai.y),c.addScaledVector(a,Ai.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pl.setScalar(0),Dl.setScalar(0),Ll.setScalar(0),Pl.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,i),Ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Ti.subVectors(t,e),ei.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;or.subVectors(s,i),ar.subVectors(r,i),Rl.subVectors(t,i);let c=or.dot(Rl),l=ar.dot(Rl);if(c<=0&&l<=0)return e.copy(i);Cl.subVectors(t,s);let h=or.dot(Cl),u=ar.dot(Cl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(or,o);Il.subVectors(t,r);let d=or.dot(Il),p=ar.dot(Il);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(ar,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return rd.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(rd,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(or,o).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Ul(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=_0(t,1),e=un(e,0,1),i=un(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let i=pp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return oe.fromWorkingColorSpace(ln.copy(this),t),Math.round(un(ln.r*255,0,255))*65536+Math.round(un(ln.g*255,0,255))*256+Math.round(un(ln.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=hn){oe.fromWorkingColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Ma);let i=xl(es.h,Ma.h,e),s=xl(es.s,Ma.s,e),r=xl(es.l,Ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Ut;Ut.NAMES=pp;var L0=0,si=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Di(),this.name="",this.blending=_r,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Ql,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==as&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ql&&(i.blendDst=this.blendDst),this.blendEquation!==Rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},De=class extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new P,ba=new ot,Ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kh,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kh&&(t.usage=this.usage),t}};var oc=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ac=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},U0=0,Hn=new ae,Nl=new je,cr=new P,Pn=new Oi,co=new Oi,Ze=new P,Ie=class n extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?ac:oc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Pn.min,co.min),Pn.expandByPoint(Ze),Ze.addVectors(Pn.max,co.max),Pn.expandByPoint(Ze)):(Pn.expandByPoint(co.min),Pn.expandByPoint(co.max))}Pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(cr.fromBufferAttribute(t,l),Ze.add(cr)),s=Math.max(s,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new P,c[R]=new P;let l=new P,h=new P,u=new P,f=new ot,d=new ot,p=new ot,x=new P,g=new P;function m(R,b,M){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),a[R].add(x),a[b].add(x),a[M].add(x),c[R].add(g),c[b].add(g),c[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let M=v[R],I=M.start,z=M.count;for(let N=I,U=I+z;N<U;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new P,y=new P,C=new P,E=new P;function w(R){C.fromBufferAttribute(s,R),E.copy(C);let b=a[R];_.copy(b),_.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(E,b);let I=y.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,b=v.length;R<b;++R){let M=v[R],I=M.start,z=M.count;for(let N=I,U=I+z;N<U;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Ke(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},od=new ae,Ss=new Rr,Sa=new Fi,ad=new P,Ea=new P,wa=new P,Ta=new P,Ol=new P,Aa=new P,cd=new P,Ra=new P,ge=class extends je{constructor(t=new Ie,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ol.fromBufferAttribute(u,t),o?Aa.addScaledVector(Ol,h):Aa.addScaledVector(Ol.sub(e),h))}e.add(Aa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(Sa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Sa,ad)===null||Ss.origin.distanceToSquared(ad)>(t.far-t.near)**2))&&(od.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(od),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,C=_;y<C;y+=3){let E=a.getX(y),w=a.getX(y+1),R=a.getX(y+2);s=Ca(this,m,t,i,l,h,u,E,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=Ca(this,o,t,i,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,C=_;y<C;y+=3){let E=y,w=y+1,R=y+2;s=Ca(this,m,t,i,l,h,u,E,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=Ca(this,o,t,i,l,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function N0(n,t,e,i,s,r,o,a){let c;if(t.side===Je?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===as,a),c===null)return null;Ra.copy(a),Ra.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ra);return l<e.near||l>e.far?null:{distance:l,point:Ra.clone(),object:n}}function Ca(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ea),n.getVertexPosition(c,wa),n.getVertexPosition(l,Ta);let h=N0(n,t,e,i,Ea,wa,Ta,cd);if(h){let u=new P;Ii.getBarycoord(cd,Ea,wa,Ta,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=Ii.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};Ii.getNormal(Ea,wa,Ta,f.normal),h.face=f,h.barycoord=u}return h}var Ve=class n extends Ie{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(x,g,m,v,_,y,C,E,w,R,b){let M=y/w,I=C/R,z=y/2,N=C/2,U=E/2,H=w+1,L=R+1,W=0,G=0,et=new P;for(let st=0;st<L;st++){let pt=st*I-N;for(let zt=0;zt<H;zt++){let he=zt*M-z;et[x]=he*v,et[g]=pt*_,et[m]=U,l.push(et.x,et.y,et.z),et[x]=0,et[g]=0,et[m]=E>0?1:-1,h.push(et.x,et.y,et.z),u.push(zt/w),u.push(1-st/R),W+=1}}for(let st=0;st<R;st++)for(let pt=0;pt<w;pt++){let zt=f+pt+H*st,he=f+pt+H*(st+1),K=f+(pt+1)+H*(st+1),lt=f+(pt+1)+H*st;c.push(zt,he,lt),c.push(he,K,lt),G+=6}a.addGroup(d,G,b),d+=G,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function yn(n){let t={};for(let e=0;e<n.length;e++){let i=Cr(n[e]);for(let s in i)t[s]=i[s]}return t}function O0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var F0={clone:Cr,merge:yn},k0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},cc=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new P,ld=new ot,hd=new ot,fn=class extends cc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bh*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,ld,hd),e.subVectors(hd,ld)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},lr=-90,hr=1,Vh=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(lr,hr,t,e);s.layers=this.layers,this.add(s);let r=new fn(lr,hr,t,e);r.layers=this.layers,this.add(r);let o=new fn(lr,hr,t,e);o.layers=this.layers,this.add(o);let a=new fn(lr,hr,t,e);a.layers=this.layers,this.add(a);let c=new fn(lr,hr,t,e);c.layers=this.layers,this.add(c);let l=new fn(lr,hr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},lc=class extends bn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Er,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wh=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new lc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:ss});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===Ps&&(e.minFilter=mi),new Vh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Fl=new P,z0=new P,H0=new Zt,Ci=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Fl.subVectors(i,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||H0.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new Fi,Ia=new P,Eo=class{constructor(t=new Ci,e=new Ci,i=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],v=s[13],_=s[14],y=s[15];if(i[0].setComponents(c-r,f-l,g-d,y-m).normalize(),i[1].setComponents(c+r,f+l,g+d,y+m).normalize(),i[2].setComponents(c+o,f+h,g+p,y+v).normalize(),i[3].setComponents(c-o,f-h,g-p,y-v).normalize(),i[4].setComponents(c-a,f-u,g-x,y-_).normalize(),e===Pi)i[5].setComponents(c+a,f+u,g+x,y+_).normalize();else if(e===nc)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function gp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function G0(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ki=class n extends Ie{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<l;_++){let y=_*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let _=v+l*m,y=v+l*(m+1),C=v+1+l*(m+1),E=v+1+l*m;d.push(_,y,E),d.push(y,C,E)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},V0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W0=`#ifdef USE_ALPHAHASH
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
#endif`,X0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z0=`#ifdef USE_AOMAP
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
#endif`,J0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fg=`#define PI 3.141592653589793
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
} // validated`,dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pg=`vec3 transformedNormal = objectNormal;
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
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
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
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ug=`uniform bool receiveShadow;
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
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zg=`PhysicalMaterial material;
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
#endif`,Hg=`struct PhysicalMaterial {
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
}`,Gg=`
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sx=`#ifdef USE_MORPHTARGETS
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
#endif`,rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,fx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cx=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,Zx=`#if DEPTH_PACKING == 3200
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
}`,Jx=`#define DISTANCE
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
}`,Kx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define LAMBERT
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
}`,oy=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,cy=`#define NORMAL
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
}`,ly=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,uy=`#define PHONG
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
}`,fy=`#define STANDARD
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
}`,dy=`#define STANDARD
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
}`,py=`#define TOON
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
}`,my=`#define TOON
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
}`,gy=`uniform float size;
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
}`,xy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,_y=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:V0,alphahash_pars_fragment:W0,alphamap_fragment:X0,alphamap_pars_fragment:q0,alphatest_fragment:$0,alphatest_pars_fragment:Y0,aomap_fragment:Z0,aomap_pars_fragment:J0,batching_pars_vertex:K0,batching_vertex:j0,begin_vertex:Q0,beginnormal_vertex:tg,bsdfs:eg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:og,clipping_planes_vertex:ag,color_fragment:cg,color_pars_fragment:lg,color_pars_vertex:hg,color_vertex:ug,common:fg,cube_uv_reflection_fragment:dg,defaultnormal_vertex:pg,displacementmap_pars_vertex:mg,displacementmap_vertex:gg,emissivemap_fragment:xg,emissivemap_pars_fragment:yg,colorspace_fragment:_g,colorspace_pars_fragment:vg,envmap_fragment:Mg,envmap_common_pars_fragment:bg,envmap_pars_fragment:Sg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Ng,envmap_vertex:wg,fog_vertex:Tg,fog_pars_vertex:Ag,fog_fragment:Rg,fog_pars_fragment:Cg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Pg,lights_lambert_fragment:Dg,lights_lambert_pars_fragment:Lg,lights_pars_begin:Ug,lights_toon_fragment:Og,lights_toon_pars_fragment:Fg,lights_phong_fragment:kg,lights_phong_pars_fragment:Bg,lights_physical_fragment:zg,lights_physical_pars_fragment:Hg,lights_fragment_begin:Gg,lights_fragment_maps:Vg,lights_fragment_end:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Yg,map_fragment:Zg,map_pars_fragment:Jg,map_particle_fragment:Kg,map_particle_pars_fragment:jg,metalnessmap_fragment:Qg,metalnessmap_pars_fragment:tx,morphinstance_vertex:ex,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:sx,morphtarget_vertex:rx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:cx,normal_pars_vertex:lx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:fx,clearcoat_normal_fragment_maps:dx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:yx,project_vertex:_x,dithering_fragment:vx,dithering_pars_fragment:Mx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:wx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ax,skinbase_vertex:Rx,skinning_pars_vertex:Cx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Dx,specularmap_pars_fragment:Lx,tonemapping_fragment:Ux,tonemapping_pars_fragment:Nx,transmission_fragment:Ox,transmission_pars_fragment:Fx,uv_pars_fragment:kx,uv_pars_vertex:Bx,uv_vertex:zx,worldpos_vertex:Hx,background_vert:Gx,background_frag:Vx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:$x,depth_vert:Yx,depth_frag:Zx,distanceRGBA_vert:Jx,distanceRGBA_frag:Kx,equirect_vert:jx,equirect_frag:Qx,linedashed_vert:ty,linedashed_frag:ey,meshbasic_vert:ny,meshbasic_frag:iy,meshlambert_vert:sy,meshlambert_frag:ry,meshmatcap_vert:oy,meshmatcap_frag:ay,meshnormal_vert:cy,meshnormal_frag:ly,meshphong_vert:hy,meshphong_frag:uy,meshphysical_vert:fy,meshphysical_frag:dy,meshtoon_vert:py,meshtoon_frag:my,points_vert:gy,points_frag:xy,shadow_vert:yy,shadow_frag:_y,sprite_vert:vy,sprite_frag:My},dt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},di={basic:{uniforms:yn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:yn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:yn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:yn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:yn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:yn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:yn([dt.points,dt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:yn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:yn([dt.common,dt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:yn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:yn([dt.sprite,dt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:yn([dt.common,dt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:yn([dt.lights,dt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};di.physical={uniforms:yn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Pa={r:0,b:0,g:0},ws=new Dn,by=new ae;function Sy(n,t,e,i,s,r,o){let a=new Ut(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,y=p(v);y===null?m(a,c):y&&y.isColor&&(m(y,1),_=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,_){let y=p(_);y&&(y.isCubeTexture||y.mapping===kc)?(h===void 0&&(h=new ge(new Ve(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Cr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ws.copy(_.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(ws)),h.material.toneMapped=oe.getTransfer(y.colorSpace)!==ve,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ge(new ki(2,2),new Ln({name:"BackgroundMaterial",uniforms:Cr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=oe.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(Pa,mp(n)),i.buffers.color.setClear(Pa.r,Pa.g,Pa.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:g}}function Ey(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,I,z,N,U){let H=!1,L=u(N,z,I);r!==L&&(r=L,l(r.object)),H=d(M,N,z,U),H&&p(M,N,z,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(M,I,z,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,I,z){let N=z.wireframe===!0,U=i[M.id];U===void 0&&(U={},i[M.id]=U);let H=U[I.id];H===void 0&&(H={},U[I.id]=H);let L=H[N];return L===void 0&&(L=f(c()),H[N]=L),L}function f(M){let I=[],z=[],N=[];for(let U=0;U<e;U++)I[U]=0,z[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,I,z,N){let U=r.attributes,H=I.attributes,L=0,W=z.getAttributes();for(let G in W)if(W[G].location>=0){let st=U[G],pt=H[G];if(pt===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),st===void 0||st.attribute!==pt||pt&&st.data!==pt.data)return!0;L++}return r.attributesNum!==L||r.index!==N}function p(M,I,z,N){let U={},H=I.attributes,L=0,W=z.getAttributes();for(let G in W)if(W[G].location>=0){let st=H[G];st===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));let pt={};pt.attribute=st,st&&st.data&&(pt.data=st.data),U[G]=pt,L++}r.attributes=U,r.attributesNum=L,r.index=N}function x(){let M=r.newAttributes;for(let I=0,z=M.length;I<z;I++)M[I]=0}function g(M){m(M,0)}function m(M,I){let z=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;z[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),U[M]!==I&&(n.vertexAttribDivisor(M,I),U[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let z=0,N=I.length;z<N;z++)I[z]!==M[z]&&(n.disableVertexAttribArray(z),I[z]=0)}function _(M,I,z,N,U,H,L){L===!0?n.vertexAttribIPointer(M,I,z,U,H):n.vertexAttribPointer(M,I,z,N,U,H)}function y(M,I,z,N){x();let U=N.attributes,H=z.getAttributes(),L=I.defaultAttributeValues;for(let W in H){let G=H[W];if(G.location>=0){let et=U[W];if(et===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let st=et.normalized,pt=et.itemSize,zt=t.get(et);if(zt===void 0)continue;let he=zt.buffer,K=zt.type,lt=zt.bytesPerElement,At=K===n.INT||K===n.UNSIGNED_INT||et.gpuType===wu;if(et.isInterleavedBufferAttribute){let ut=et.data,Ft=ut.stride,Wt=et.offset;if(ut.isInstancedInterleavedBuffer){for(let Ht=0;Ht<G.locationSize;Ht++)m(G.location+Ht,ut.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)g(G.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Ht=0;Ht<G.locationSize;Ht++)_(G.location+Ht,pt/G.locationSize,K,st,Ft*lt,(Wt+pt/G.locationSize*Ht)*lt,At)}else{if(et.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut,et.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let ut=0;ut<G.locationSize;ut++)g(G.location+ut);n.bindBuffer(n.ARRAY_BUFFER,he);for(let ut=0;ut<G.locationSize;ut++)_(G.location+ut,pt/G.locationSize,K,st,pt*lt,pt/G.locationSize*ut*lt,At)}}else if(L!==void 0){let st=L[W];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(G.location,st);break;case 3:n.vertexAttrib3fv(G.location,st);break;case 4:n.vertexAttrib4fv(G.location,st);break;default:n.vertexAttrib1fv(G.location,st)}}}}v()}function C(){R();for(let M in i){let I=i[M];for(let z in I){let N=I[z];for(let U in N)h(N[U].object),delete N[U];delete I[z]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let z in I){let N=I[z];for(let U in N)h(N[U].object),delete N[U];delete I[z]}delete i[M.id]}function w(M){for(let I in i){let z=i[I];if(z[M.id]===void 0)continue;let N=z[M.id];for(let U in N)h(N[U].object),delete N[U];delete z[M.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function wy(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ty(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==ni&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===zo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ui&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==gi&&!R)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function Ay(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ci,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,_=v*4,y=m.clippingState||null;c.value=y,y=h(p,f,_,d);for(let C=0;C!==_;++C)y[C]=e[C];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Ry(n){let t=new WeakMap;function e(o,a){return a===ah?o.mapping=Er:a===ch&&(o.mapping=wr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ah||a===ch)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var hc=class extends cc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xr=4,ud=[.125,.215,.35,.446,.526,.582],Cs=20,kl=new hc,fd=new Ut,Bl=null,zl=0,Hl=0,Gl=!1,As=(1+Math.sqrt(5))/2,ur=1/As,dd=[new P(-As,ur,0),new P(As,ur,0),new P(-ur,0,As),new P(ur,0,As),new P(0,As,-ur),new P(0,As,ur),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],uc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Bl,zl,Hl),this._renderer.xr.enabled=Gl,t.scissorTest=!1,Da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mi,minFilter:mi,generateMipmaps:!1,type:zo,format:ni,colorSpace:Lr,depthBuffer:!1},s=pd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pd(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cy(r)),this._blurMaterial=Iy(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,kl)}_sceneToCubeUV(t,e,i,s){let a=new fn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(fd),h.toneMapping=rs,h.autoClear=!1;let d=new De({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),p=new ge(new Ve,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(fd),x=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):v===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let _=this._cubeSize;Da(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Er||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Da(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,kl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dd[(s-r-1)%dd.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ge(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Cs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Cs;g>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let m=[],v=0;for(let w=0;w<Cs;++w){let R=w/x,b=Math.exp(-R*R/2);m.push(b),w===0?v+=b:w<g&&(v+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let y=this._sizeLods[s],C=3*y*(s>_-xr?s-_+xr:0),E=4*(this._cubeSize-y);Da(e,C,E,3*y,2*y),c.setRenderTarget(e),c.render(u,kl)}};function Cy(n){let t=[],e=[],i=[],s=n,r=n-xr+1+ud.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-xr?c=ud[o-n+xr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let E=0;E<d;E++){let w=E%3*2/3-1,R=E>2?0:-1,b=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(b,x*p*E),_.set(f,g*p*E);let M=[E,E,E,E,E,E];y.set(M,m*p*E)}let C=new Ie;C.setAttribute("position",new Ke(v,x)),C.setAttribute("uv",new Ke(_,g)),C.setAttribute("faceIndex",new Ke(y,m)),t.push(C),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function pd(n,t,e){let i=new Ni(n,t,e);return i.texture.mapping=kc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Da(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Iy(n,t,e){let i=new Float32Array(Cs),s=new P(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Du(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function md(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function gd(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function Py(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ah||c===ch,h=c===Er||c===wr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new uc(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new uc(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ly(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let C=v[_+0],E=v[_+1],w=v[_+2];f.push(C,E,E,w,w,C)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let C=_+0,E=_+1,w=_+2;f.push(C,E,E,w,w,C)}}else return;let g=new(dp(f)?ac:oc)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Uy(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ny(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Oy(n,t,e){let i=new WeakMap,s=new be;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*C*4*u),w=new rc(E,y,C,u);w.type=gi,w.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let I=g[M],z=m[M],N=v[M],U=y*C*4*M;for(let H=0;H<I.count;H++){let L=H*R;d===!0&&(s.fromBufferAttribute(I,H),E[U+L+0]=s.x,E[U+L+1]=s.y,E[U+L+2]=s.z,E[U+L+3]=0),p===!0&&(s.fromBufferAttribute(z,H),E[U+L+4]=s.x,E[U+L+5]=s.y,E[U+L+6]=s.z,E[U+L+7]=0),x===!0&&(s.fromBufferAttribute(N,H),E[U+L+8]=s.x,E[U+L+9]=s.y,E[U+L+10]=s.z,E[U+L+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new ot(y,C)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Fy(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var fc=class extends bn{constructor(t,e,i,s,r,o,a,c,l,h=vr){if(h!==vr&&h!==Ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===vr&&(i=Ds),i===void 0&&h===Ar&&(i=Tr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=c!==void 0?c:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xp=new bn,xd=new fc(1,1),yp=new rc,_p=new Gh,vp=new lc,yd=[],_d=[],vd=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function Ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yd[s];if(r===void 0&&(r=new Float32Array(s),yd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zc(n,t){let e=_d[t];e===void 0&&(e=new Int32Array(t),_d[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ky(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Xe(e,t)}}function zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Xe(e,t)}}function Hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Xe(e,t)}}function Gy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),Xe(e,i)}}function Vy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;Md.set(i),n.uniformMatrix3fv(this.addr,!1,Md),Xe(e,i)}}function Wy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,i))return;vd.set(i),n.uniformMatrix4fv(this.addr,!1,vd),Xe(e,i)}}function Xy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Xe(e,t)}}function $y(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Xe(e,t)}}function Yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Xe(e,t)}}function Zy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Xe(e,t)}}function Ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Xe(e,t)}}function jy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Xe(e,t)}}function Qy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xd.compareFunction=up,r=xd):r=xp,e.setTexture2D(t||r,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_p,s)}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vp,s)}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yp,s)}function i_(n){switch(n){case 5126:return ky;case 35664:return By;case 35665:return zy;case 35666:return Hy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return $y;case 35669:case 35673:return Yy;case 5125:return Zy;case 36294:return Jy;case 36295:return Ky;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(n,t){n.uniform1fv(this.addr,t)}function r_(n,t){let e=Ur(t,this.size,2);n.uniform2fv(this.addr,e)}function o_(n,t){let e=Ur(t,this.size,3);n.uniform3fv(this.addr,e)}function a_(n,t){let e=Ur(t,this.size,4);n.uniform4fv(this.addr,e)}function c_(n,t){let e=Ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l_(n,t){let e=Ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function h_(n,t){let e=Ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function u_(n,t){n.uniform1iv(this.addr,t)}function f_(n,t){n.uniform2iv(this.addr,t)}function d_(n,t){n.uniform3iv(this.addr,t)}function p_(n,t){n.uniform4iv(this.addr,t)}function m_(n,t){n.uniform1uiv(this.addr,t)}function g_(n,t){n.uniform2uiv(this.addr,t)}function x_(n,t){n.uniform3uiv(this.addr,t)}function y_(n,t){n.uniform4uiv(this.addr,t)}function __(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xp,r[o])}function v_(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_p,r[o])}function M_(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vp,r[o])}function b_(n,t,e){let i=this.cache,s=t.length,r=zc(e,s);We(i,r)||(n.uniform1iv(this.addr,r),Xe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yp,r[o])}function S_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}var Xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},qh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Sd(n,t){n.seq.push(t),n.map[t.id]=t}function E_(n,t,e){let i=n.name,s=i.length;for(Vl.lastIndex=0;;){let r=Vl.exec(i),o=Vl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sd(e,l===void 0?new Xh(a,n,t):new qh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new $h(a),Sd(e,u)),e=u}}}var br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);E_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ed(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w_=37297,T_=0;function A_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var wd=new Zt;function R_(n){oe._getMatrix(wd,oe.workingColorSpace,n);let t=`mat3( ${wd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Bc:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Td(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A_(n.getShaderSource(t),o)}else return s}function C_(n,t){let e=R_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I_(n,t){let e;switch(t){case e0:e="Linear";break;case n0:e="Reinhard";break;case i0:e="Cineon";break;case s0:e="ACESFilmic";break;case o0:e="AgX";break;case a0:e="Neutral";break;case r0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var La=new P;function P_(){oe.getLuminanceCoefficients(La);let n=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function L_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function U_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function yo(n){return n!==""}function Ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(n){return n.replace(N_,F_)}var O_=new Map;function F_(n,t){let e=Kt[t];if(e===void 0){let i=O_.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yh(e)}var k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cd(n){return n.replace(k_,B_)}function B_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Id(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function z_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Um?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function H_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Er:case wr:t="ENVMAP_TYPE_CUBE";break;case kc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case wr:t="ENVMAP_MODE_REFRACTION";break}return t}function V_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Qm:t="ENVMAP_BLENDING_MIX";break;case t0:t="ENVMAP_BLENDING_ADD";break}return t}function W_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function X_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=z_(e),l=H_(e),h=G_(e),u=V_(e),f=W_(e),d=D_(e),p=L_(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(g=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[Id(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?Kt.tonemapping_pars_fragment:"",e.toneMapping!==rs?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),P_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=Yh(o),o=Ad(o,e),o=Rd(o,e),a=Yh(a),a=Ad(a,e),a=Rd(a,e),o=Cd(o),a=Cd(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,y=v+m+a,C=Ed(s,s.VERTEX_SHADER,_),E=Ed(s,s.FRAGMENT_SHADER,y);s.attachShader(x,C),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(I){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(C).trim(),U=s.getShaderInfoLog(E).trim(),H=!0,L=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,C,E);else{let W=Td(s,C,"vertex"),G=Td(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+W+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||U==="")&&(L=!1);L&&(I.diagnostics={runnable:H,programLog:z,vertexShader:{log:N,prefix:g},fragmentShader:{log:U,prefix:m}})}s.deleteShader(C),s.deleteShader(E),R=new br(s,x),b=U_(s,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,w_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var q_=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jh(t),e.set(t,i)),i}},Jh=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function $_(n,t,e,i,s,r,o){let a=new So,c=new Zh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,M,I,z,N){let U=z.fog,H=N.geometry,L=b.isMeshStandardMaterial?z.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||L),G=W&&W.mapping===kc?W.image.height:null,et=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let st=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=st!==void 0?st.length:0,zt=0;H.morphAttributes.position!==void 0&&(zt=1),H.morphAttributes.normal!==void 0&&(zt=2),H.morphAttributes.color!==void 0&&(zt=3);let he,K,lt,At;if(et){let xe=di[et];he=xe.vertexShader,K=xe.fragmentShader}else he=b.vertexShader,K=b.fragmentShader,c.update(b),lt=c.getVertexShaderID(b),At=c.getFragmentShaderID(b);let ut=n.getRenderTarget(),Ft=n.state.buffers.depth.getReversed(),Wt=N.isInstancedMesh===!0,Ht=N.isBatchedMesh===!0,re=!!b.map,nt=!!b.matcap,ct=!!W,D=!!b.aoMap,Lt=!!b.lightMap,rt=!!b.bumpMap,bt=!!b.normalMap,ft=!!b.displacementMap,kt=!!b.emissiveMap,vt=!!b.metalnessMap,A=!!b.roughnessMap,S=b.anisotropy>0,V=b.clearcoat>0,j=b.dispersion>0,it=b.iridescence>0,Q=b.sheen>0,Ct=b.transmission>0,mt=S&&!!b.anisotropyMap,Mt=V&&!!b.clearcoatMap,jt=V&&!!b.clearcoatNormalMap,at=V&&!!b.clearcoatRoughnessMap,St=it&&!!b.iridescenceMap,Bt=it&&!!b.iridescenceThicknessMap,Vt=Q&&!!b.sheenColorMap,Et=Q&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Jt=!!b.specularColorMap,we=!!b.specularIntensityMap,O=Ct&&!!b.transmissionMap,gt=Ct&&!!b.thicknessMap,Y=!!b.gradientMap,tt=!!b.alphaMap,_t=b.alphaTest>0,xt=!!b.alphaHash,$t=!!b.extensions,Ne=rs;b.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let an={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:he,fragmentShader:K,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:At,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ht,batchingColor:Ht&&N._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&N.instanceColor!==null,instancingMorph:Wt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Lr,alphaToCoverage:!!b.alphaToCoverage,map:re,matcap:nt,envMap:ct,envMapMode:ct&&W.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Lt,bumpMap:rt,normalMap:bt,displacementMap:f&&ft,emissiveMap:kt,normalMapObjectSpace:bt&&b.normalMapType===u0,normalMapTangentSpace:bt&&b.normalMapType===Pu,metalnessMap:vt,roughnessMap:A,anisotropy:S,anisotropyMap:mt,clearcoat:V,clearcoatMap:Mt,clearcoatNormalMap:jt,clearcoatRoughnessMap:at,dispersion:j,iridescence:it,iridescenceMap:St,iridescenceThicknessMap:Bt,sheen:Q,sheenColorMap:Vt,sheenRoughnessMap:Et,specularMap:ne,specularColorMap:Jt,specularIntensityMap:we,transmission:Ct,transmissionMap:O,thicknessMap:gt,gradientMap:Y,opaque:b.transparent===!1&&b.blending===_r&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:_t,alphaHash:xt,combine:b.combine,mapUv:re&&x(b.map.channel),aoMapUv:D&&x(b.aoMap.channel),lightMapUv:Lt&&x(b.lightMap.channel),bumpMapUv:rt&&x(b.bumpMap.channel),normalMapUv:bt&&x(b.normalMap.channel),displacementMapUv:ft&&x(b.displacementMap.channel),emissiveMapUv:kt&&x(b.emissiveMap.channel),metalnessMapUv:vt&&x(b.metalnessMap.channel),roughnessMapUv:A&&x(b.roughnessMap.channel),anisotropyMapUv:mt&&x(b.anisotropyMap.channel),clearcoatMapUv:Mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(b.sheenRoughnessMap.channel),specularMapUv:ne&&x(b.specularMap.channel),specularColorMapUv:Jt&&x(b.specularColorMap.channel),specularIntensityMapUv:we&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:gt&&x(b.thicknessMap.channel),alphaMapUv:tt&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(bt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(re||tt),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:N.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:re&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ve,decodeVideoTextureEmissive:kt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===rn,flipSided:b.side===Je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$t&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&b.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(M,b),_(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=p[b.type],I;if(M){let z=di[M];I=F0.clone(z.uniforms)}else I=b.uniforms;return I}function C(b,M){let I;for(let z=0,N=h.length;z<N;z++){let U=h[z];if(U.cacheKey===M){I=U,++I.usedTimes;break}}return I===void 0&&(I=new X_(n,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:R}}function Y_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Z_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Pd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Dd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||Z_),i.length>1&&i.sort(f||Pd),s.length>1&&s.sort(f||Pd)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function J_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Dd,n.set(i,[o])):s>=r.length?(o=new Dd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function K_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ut};break;case"SpotLight":e={position:new P,direction:new P,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function j_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Q_=0;function tv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ev(n){let t=new K_,e=j_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new ae,o=new ae;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,C=0,E=0,w=0;l.sort(tv);for(let b=0,M=l.length;b<M;b++){let I=l[b],z=I.color,N=I.intensity,U=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=z.r*N,u+=z.g*N,f+=z.b*N;else if(I.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(I.sh.coefficients[L],N);w++}else if(I.isDirectionalLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,G=e.get(I);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=I.shadow.matrix,v++}i.directional[d]=L,d++}else if(I.isSpotLight){let L=t.get(I);L.position.setFromMatrixPosition(I.matrixWorld),L.color.copy(z).multiplyScalar(N),L.distance=U,L.coneCos=Math.cos(I.angle),L.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),L.decay=I.decay,i.spot[x]=L;let W=I.shadow;if(I.map&&(i.spotLightMap[C]=I.map,C++,W.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[x]=W.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=H,y++}x++}else if(I.isRectAreaLight){let L=t.get(I);L.color.copy(z).multiplyScalar(N),L.halfWidth.set(I.width*.5,0,0),L.halfHeight.set(0,I.height*.5,0),i.rectArea[g]=L,g++}else if(I.isPointLight){let L=t.get(I);if(L.color.copy(I.color).multiplyScalar(I.intensity),L.distance=I.distance,L.decay=I.decay,I.castShadow){let W=I.shadow,G=e.get(I);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,i.pointShadow[p]=G,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=I.shadow.matrix,_++}i.point[p]=L,p++}else if(I.isHemisphereLight){let L=t.get(I);L.skyColor.copy(I.color).multiplyScalar(N),L.groundColor.copy(I.groundColor).multiplyScalar(N),i.hemi[m]=L,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==C||R.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=C,R.numLightProbes=w,i.version=Q_++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:i}}function Ld(n){let t=new ev(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function nv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ld(n),t.set(s,[a])):r>=o.length?(a=new Ld(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Kh=class extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jh=class extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`;function rv(n,t,e){let i=new Eo,s=new ot,r=new ot,o=new be,a=new Kh({depthPacking:h0}),c=new jh,l={},h=e.maxTextureSize,u={[as]:Je,[Je]:as,[rn]:rn},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ie;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ge(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tp;let m=this.type;this.render=function(E,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(ss),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=m!==Ri&&this.type===Ri,U=m===Ri&&this.type!==Ri;for(let H=0,L=E.length;H<L;H++){let W=E[H],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let et=G.getFrameExtents();if(s.multiply(et),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,G.mapSize.y=r.y)),G.map===null||N===!0||U===!0){let pt=this.type!==Ri?{minFilter:_n,magFilter:_n}:{};G.map!==null&&G.map.dispose(),G.map=new Ni(s.x,s.y,pt),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let st=G.getViewportCount();for(let pt=0;pt<st;pt++){let zt=G.getViewport(pt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),z.viewport(o),G.updateMatrices(W,pt),i=G.getFrustum(),y(w,R,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Ri&&v(G,R),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,I)};function v(E,w){let R=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ni(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,R,d,x,null)}function _(E,w,R,b){let M=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=R.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=M.uuid,N=w.uuid,U=l[z];U===void 0&&(U={},l[z]=U);let H=U[N];H===void 0&&(H=M.clone(),U[N]=H,w.addEventListener("dispose",C)),M=H}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Ri?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=R}return M}function y(E,w,R,b,M){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Ri)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let N=t.update(E),U=E.material;if(Array.isArray(U)){let H=N.groups;for(let L=0,W=H.length;L<W;L++){let G=H[L],et=U[G.materialIndex];if(et&&et.visible){let st=_(E,et,b,M);E.onBeforeShadow(n,E,w,R,N,st,G),n.renderBufferDirect(R,null,N,st,E,G),E.onAfterShadow(n,E,w,R,N,st,G)}}}else if(U.visible){let H=_(E,U,b,M);E.onBeforeShadow(n,E,w,R,N,H,null),n.renderBufferDirect(R,null,N,H,E,null),E.onAfterShadow(n,E,w,R,N,H,null)}}let z=E.children;for(let N=0,U=z.length;N<U;N++)y(z[N],w,R,b,M)}function C(E){E.target.removeEventListener("dispose",C);for(let R in l){let b=l[R],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var ov={[th]:eh,[nh]:rh,[ih]:oh,[Sr]:sh,[eh]:th,[rh]:nh,[oh]:ih,[sh]:Sr};function av(n,t){function e(){let O=!1,gt=new be,Y=null,tt=new be(0,0,0,0);return{setMask:function(_t){Y!==_t&&!O&&(n.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){O=_t},setClear:function(_t,xt,$t,Ne,an){an===!0&&(_t*=Ne,xt*=Ne,$t*=Ne),gt.set(_t,xt,$t,Ne),tt.equals(gt)===!1&&(n.clearColor(_t,xt,$t,Ne),tt.copy(gt))},reset:function(){O=!1,Y=null,tt.set(-1,0,0,0)}}}function i(){let O=!1,gt=!1,Y=null,tt=null,_t=null;return{setReversed:function(xt){if(gt!==xt){let $t=t.get("EXT_clip_control");gt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Ne=_t;_t=null,this.setClear(Ne)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?ut(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(xt){Y!==xt&&!O&&(n.depthMask(xt),Y=xt)},setFunc:function(xt){if(gt&&(xt=ov[xt]),tt!==xt){switch(xt){case th:n.depthFunc(n.NEVER);break;case eh:n.depthFunc(n.ALWAYS);break;case nh:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case ih:n.depthFunc(n.EQUAL);break;case sh:n.depthFunc(n.GEQUAL);break;case rh:n.depthFunc(n.GREATER);break;case oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=xt}},setLocked:function(xt){O=xt},setClear:function(xt){_t!==xt&&(gt&&(xt=1-xt),n.clearDepth(xt),_t=xt)},reset:function(){O=!1,Y=null,tt=null,_t=null,gt=!1}}}function s(){let O=!1,gt=null,Y=null,tt=null,_t=null,xt=null,$t=null,Ne=null,an=null;return{setTest:function(xe){O||(xe?ut(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(xe){gt!==xe&&!O&&(n.stencilMask(xe),gt=xe)},setFunc:function(xe,Kn,Mi){(Y!==xe||tt!==Kn||_t!==Mi)&&(n.stencilFunc(xe,Kn,Mi),Y=xe,tt=Kn,_t=Mi)},setOp:function(xe,Kn,Mi){(xt!==xe||$t!==Kn||Ne!==Mi)&&(n.stencilOp(xe,Kn,Mi),xt=xe,$t=Kn,Ne=Mi)},setLocked:function(xe){O=xe},setClear:function(xe){an!==xe&&(n.clearStencil(xe),an=xe)},reset:function(){O=!1,gt=null,Y=null,tt=null,_t=null,xt=null,$t=null,Ne=null,an=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,C=null,E=null,w=new Ut(0,0,0),R=0,b=!1,M=null,I=null,z=null,N=null,U=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=W>=2);let et=null,st={},pt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),he=new be().fromArray(pt),K=new be().fromArray(zt);function lt(O,gt,Y,tt){let _t=new Uint8Array(4),xt=n.createTexture();n.bindTexture(O,xt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<Y;$t++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(gt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return xt}let At={};At[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(Sr),rt(!1),bt(Of),ut(n.CULL_FACE),D(ss);function ut(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Ft(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function Wt(O,gt){return u[O]!==gt?(n.bindFramebuffer(O,gt),u[O]=gt,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=gt),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ht(O,gt){let Y=d,tt=!1;if(O){Y=f.get(gt),Y===void 0&&(Y=[],f.set(gt,Y));let _t=O.textures;if(Y.length!==_t.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,$t=_t.length;xt<$t;xt++)Y[xt]=n.COLOR_ATTACHMENT0+xt;Y.length=_t.length,tt=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Y)}function re(O){return p!==O?(n.useProgram(O),p=O,!0):!1}let nt={[Rs]:n.FUNC_ADD,[Om]:n.FUNC_SUBTRACT,[Fm]:n.FUNC_REVERSE_SUBTRACT};nt[km]=n.MIN,nt[Bm]=n.MAX;let ct={[zm]:n.ZERO,[Hm]:n.ONE,[Gm]:n.SRC_COLOR,[jl]:n.SRC_ALPHA,[Ym]:n.SRC_ALPHA_SATURATE,[qm]:n.DST_COLOR,[Wm]:n.DST_ALPHA,[Vm]:n.ONE_MINUS_SRC_COLOR,[Ql]:n.ONE_MINUS_SRC_ALPHA,[$m]:n.ONE_MINUS_DST_COLOR,[Xm]:n.ONE_MINUS_DST_ALPHA,[Zm]:n.CONSTANT_COLOR,[Jm]:n.ONE_MINUS_CONSTANT_COLOR,[Km]:n.CONSTANT_ALPHA,[jm]:n.ONE_MINUS_CONSTANT_ALPHA};function D(O,gt,Y,tt,_t,xt,$t,Ne,an,xe){if(O===ss){x===!0&&(Ft(n.BLEND),x=!1);return}if(x===!1&&(ut(n.BLEND),x=!0),O!==Nm){if(O!==g||xe!==b){if((m!==Rs||y!==Rs)&&(n.blendEquation(n.FUNC_ADD),m=Rs,y=Rs),xe)switch(O){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ff:n.blendFunc(n.ONE,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ff:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case kf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,_=null,C=null,E=null,w.set(0,0,0),R=0,g=O,b=xe}return}_t=_t||gt,xt=xt||Y,$t=$t||tt,(gt!==m||_t!==y)&&(n.blendEquationSeparate(nt[gt],nt[_t]),m=gt,y=_t),(Y!==v||tt!==_||xt!==C||$t!==E)&&(n.blendFuncSeparate(ct[Y],ct[tt],ct[xt],ct[$t]),v=Y,_=tt,C=xt,E=$t),(Ne.equals(w)===!1||an!==R)&&(n.blendColor(Ne.r,Ne.g,Ne.b,an),w.copy(Ne),R=an),g=O,b=!1}function Lt(O,gt){O.side===rn?Ft(n.CULL_FACE):ut(n.CULL_FACE);let Y=O.side===Je;gt&&(Y=!Y),rt(Y),O.blending===_r&&O.transparent===!1?D(ss):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let tt=O.stencilWrite;a.setTest(tt),tt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),kt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(O){M!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),M=O)}function bt(O){O!==Dm?(ut(n.CULL_FACE),O!==I&&(O===Of?n.cullFace(n.BACK):O===Lm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),I=O}function ft(O){O!==z&&(L&&n.lineWidth(O),z=O)}function kt(O,gt,Y){O?(ut(n.POLYGON_OFFSET_FILL),(N!==gt||U!==Y)&&(n.polygonOffset(gt,Y),N=gt,U=Y)):Ft(n.POLYGON_OFFSET_FILL)}function vt(O){O?ut(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function A(O){O===void 0&&(O=n.TEXTURE0+H-1),et!==O&&(n.activeTexture(O),et=O)}function S(O,gt,Y){Y===void 0&&(et===null?Y=n.TEXTURE0+H-1:Y=et);let tt=st[Y];tt===void 0&&(tt={type:void 0,texture:void 0},st[Y]=tt),(tt.type!==O||tt.texture!==gt)&&(et!==Y&&(n.activeTexture(Y),et=Y),n.bindTexture(O,gt||At[O]),tt.type=O,tt.texture=gt)}function V(){let O=st[et];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function jt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(O){he.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),he.copy(O))}function Et(O){K.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function ne(O,gt){let Y=l.get(gt);Y===void 0&&(Y=new WeakMap,l.set(gt,Y));let tt=Y.get(O);tt===void 0&&(tt=n.getUniformBlockIndex(gt,O.name),Y.set(O,tt))}function Jt(O,gt){let tt=l.get(gt).get(O);c.get(gt)!==tt&&(n.uniformBlockBinding(gt,tt,O.__bindingPointIndex),c.set(gt,tt))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},et=null,st={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,C=null,E=null,w=new Ut(0,0,0),R=0,b=!1,M=null,I=null,z=null,N=null,U=null,he.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ft,bindFramebuffer:Wt,drawBuffers:Ht,useProgram:re,setBlending:D,setMaterial:Lt,setFlipSided:rt,setCullFace:bt,setLineWidth:ft,setPolygonOffset:kt,setScissorTest:vt,activeTexture:A,bindTexture:S,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:St,texImage3D:Bt,updateUBOMapping:ne,uniformBlockBinding:Jt,texStorage2D:jt,texStorage3D:at,texSubImage2D:Q,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:Mt,scissor:Vt,viewport:Et,reset:we}}function Ud(n,t,e,i){let s=cv(i);switch(e){case rp:return n*t;case ap:return n*t;case cp:return n*t*2;case Ho:return n*t/s.components*s.byteLength;case Ru:return n*t/s.components*s.byteLength;case lp:return n*t*2/s.components*s.byteLength;case Cu:return n*t*2/s.components*s.byteLength;case op:return n*t*3/s.components*s.byteLength;case ni:return n*t*4/s.components*s.byteLength;case Iu:return n*t*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:case ph:return Math.max(n,16)*Math.max(t,8)/4;case uh:case dh:return Math.max(n,8)*Math.max(t,8)/2;case mh:case gh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case xh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Qa:case Dh:case Lh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hp:case Uh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Nh:case Oh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cv(n){switch(n){case Ui:case np:return{byteLength:1,components:1};case bo:case ip:case zo:return{byteLength:2,components:1};case Tu:case Au:return{byteLength:2,components:4};case Ds:case wu:case gi:return{byteLength:4,components:1};case sp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function lv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return d?new OffscreenCanvas(A,S):ic("canvas")}function x(A,S,V){let j=1,it=vt(A);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(j*it.width),Ct=Math.floor(j*it.height);u===void 0&&(u=p(Q,Ct));let mt=S?p(Q,Ct):u;return mt.width=Q,mt.height=Ct,mt.getContext("2d").drawImage(A,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Ct+")."),mt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(A,S,V,j,it=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=S;if(S===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),S===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),S===n.RGBA){let Ct=it?Bc:oe.getTransfer(j);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Ct===ve?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(A,S){let V;return A?S===null||S===Ds||S===Tr?V=n.DEPTH24_STENCIL8:S===gi?V=n.DEPTH32F_STENCIL8:S===bo&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ds||S===Tr?V=n.DEPTH_COMPONENT24:S===gi?V=n.DEPTH_COMPONENT32F:S===bo&&(V=n.DEPTH_COMPONENT16),V}function C(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==mi?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){let S=A.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function w(A){let S=A.target;S.removeEventListener("dispose",w),M(S)}function R(A){let S=i.get(A);if(S.__webglInit===void 0)return;let V=A.source,j=f.get(V);if(j){let it=j[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(A),Object.keys(j).length===0&&f.delete(V)}i.remove(A)}function b(A){let S=i.get(A);n.deleteTexture(S.__webglTexture);let V=A.source,j=f.get(V);delete j[S.__cacheKey],o.memory.textures--}function M(A){let S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let it=0;it<S.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(S.__webglFramebuffer[j][it]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=A.textures;for(let j=0,it=V.length;j<it;j++){let Q=i.get(V[j]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(A)}let I=0;function z(){I=0}function N(){let A=I;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),I+=1,A}function U(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function H(A,S){let V=i.get(A);if(A.isVideoTexture&&ft(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,A,S);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+S)}function L(A,S){let V=i.get(A);if(A.version>0&&V.__version!==A.version){K(V,A,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+S)}function W(A,S){let V=i.get(A);if(A.version>0&&V.__version!==A.version){K(V,A,S);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+S)}function G(A,S){let V=i.get(A);if(A.version>0&&V.__version!==A.version){lt(V,A,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+S)}let et={[lh]:n.REPEAT,[Is]:n.CLAMP_TO_EDGE,[hh]:n.MIRRORED_REPEAT},st={[_n]:n.NEAREST,[c0]:n.NEAREST_MIPMAP_NEAREST,[da]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[Ps]:n.LINEAR_MIPMAP_LINEAR},pt={[f0]:n.NEVER,[y0]:n.ALWAYS,[d0]:n.LESS,[up]:n.LEQUAL,[p0]:n.EQUAL,[x0]:n.GEQUAL,[m0]:n.GREATER,[g0]:n.NOTEQUAL};function zt(A,S){if(S.type===gi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===mi||S.magFilter===ml||S.magFilter===da||S.magFilter===Ps||S.minFilter===mi||S.minFilter===ml||S.minFilter===da||S.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,et[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,et[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,et[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,st[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,st[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==da&&S.minFilter!==Ps||S.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function he(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));let j=S.source,it=f.get(j);it===void 0&&(it={},f.set(j,it));let Q=U(S);if(Q!==A.__cacheKey){it[Q]===void 0&&(it[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Q].usedTimes++;let Ct=it[A.__cacheKey];Ct!==void 0&&(it[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(S)),A.__cacheKey=Q,A.__webglTexture=it[Q].texture}return V}function K(A,S,V){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);let it=he(A,S),Q=S.source;e.bindTexture(j,A.__webglTexture,n.TEXTURE0+V);let Ct=i.get(Q);if(Q.version!==Ct.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let mt=oe.getPrimaries(oe.workingColorSpace),Mt=S.colorSpace===is?null:oe.getPrimaries(S.colorSpace),jt=S.colorSpace===is||mt===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let at=x(S.image,!1,s.maxTextureSize);at=kt(S,at);let St=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),Vt=_(S.internalFormat,St,Bt,S.colorSpace,S.isVideoTexture);zt(j,S);let Et,ne=S.mipmaps,Jt=S.isVideoTexture!==!0,we=Ct.__version===void 0||it===!0,O=Q.dataReady,gt=C(S,at);if(S.isDepthTexture)Vt=y(S.format===Ar,S.type),we&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,Vt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Vt,at.width,at.height,0,St,Bt,null));else if(S.isDataTexture)if(ne.length>0){Jt&&we&&e.texStorage2D(n.TEXTURE_2D,gt,Vt,ne[0].width,ne[0].height);for(let Y=0,tt=ne.length;Y<tt;Y++)Et=ne[Y],Jt?O&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Et.width,Et.height,St,Bt,Et.data):e.texImage2D(n.TEXTURE_2D,Y,Vt,Et.width,Et.height,0,St,Bt,Et.data);S.generateMipmaps=!1}else Jt?(we&&e.texStorage2D(n.TEXTURE_2D,gt,Vt,at.width,at.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,St,Bt,at.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,at.width,at.height,0,St,Bt,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Jt&&we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Vt,ne[0].width,ne[0].height,at.depth);for(let Y=0,tt=ne.length;Y<tt;Y++)if(Et=ne[Y],S.format!==ni)if(St!==null)if(Jt){if(O)if(S.layerUpdates.size>0){let _t=Ud(Et.width,Et.height,S.format,S.type);for(let xt of S.layerUpdates){let $t=Et.data.subarray(xt*_t/Et.data.BYTES_PER_ELEMENT,(xt+1)*_t/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,xt,Et.width,Et.height,1,St,$t)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Et.width,Et.height,at.depth,St,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Vt,Et.width,Et.height,at.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Et.width,Et.height,at.depth,St,Bt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Vt,Et.width,Et.height,at.depth,0,St,Bt,Et.data)}else{Jt&&we&&e.texStorage2D(n.TEXTURE_2D,gt,Vt,ne[0].width,ne[0].height);for(let Y=0,tt=ne.length;Y<tt;Y++)Et=ne[Y],S.format!==ni?St!==null?Jt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Vt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?O&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Et.width,Et.height,St,Bt,Et.data):e.texImage2D(n.TEXTURE_2D,Y,Vt,Et.width,Et.height,0,St,Bt,Et.data)}else if(S.isDataArrayTexture)if(Jt){if(we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Vt,at.width,at.height,at.depth),O)if(S.layerUpdates.size>0){let Y=Ud(at.width,at.height,S.format,S.type);for(let tt of S.layerUpdates){let _t=at.data.subarray(tt*Y/at.data.BYTES_PER_ELEMENT,(tt+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,St,Bt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,Bt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,at.width,at.height,at.depth,0,St,Bt,at.data);else if(S.isData3DTexture)Jt?(we&&e.texStorage3D(n.TEXTURE_3D,gt,Vt,at.width,at.height,at.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,Bt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,at.width,at.height,at.depth,0,St,Bt,at.data);else if(S.isFramebufferTexture){if(we)if(Jt)e.texStorage2D(n.TEXTURE_2D,gt,Vt,at.width,at.height);else{let Y=at.width,tt=at.height;for(let _t=0;_t<gt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Vt,Y,tt,0,St,Bt,null),Y>>=1,tt>>=1}}else if(ne.length>0){if(Jt&&we){let Y=vt(ne[0]);e.texStorage2D(n.TEXTURE_2D,gt,Vt,Y.width,Y.height)}for(let Y=0,tt=ne.length;Y<tt;Y++)Et=ne[Y],Jt?O&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,St,Bt,Et):e.texImage2D(n.TEXTURE_2D,Y,Vt,St,Bt,Et);S.generateMipmaps=!1}else if(Jt){if(we){let Y=vt(at);e.texStorage2D(n.TEXTURE_2D,gt,Vt,Y.width,Y.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Bt,at)}else e.texImage2D(n.TEXTURE_2D,0,Vt,St,Bt,at);g(S)&&m(j),Ct.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function lt(A,S,V){if(S.image.length!==6)return;let j=he(A,S),it=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);let Q=i.get(it);if(it.version!==Q.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let Ct=oe.getPrimaries(oe.workingColorSpace),mt=S.colorSpace===is?null:oe.getPrimaries(S.colorSpace),Mt=S.colorSpace===is||Ct===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let jt=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,St=[];for(let tt=0;tt<6;tt++)!jt&&!at?St[tt]=x(S.image[tt],!0,s.maxCubemapSize):St[tt]=at?S.image[tt].image:S.image[tt],St[tt]=kt(S,St[tt]);let Bt=St[0],Vt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),ne=_(S.internalFormat,Vt,Et,S.colorSpace),Jt=S.isVideoTexture!==!0,we=Q.__version===void 0||j===!0,O=it.dataReady,gt=C(S,Bt);zt(n.TEXTURE_CUBE_MAP,S);let Y;if(jt){Jt&&we&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ne,Bt.width,Bt.height);for(let tt=0;tt<6;tt++){Y=St[tt].mipmaps;for(let _t=0;_t<Y.length;_t++){let xt=Y[_t];S.format!==ni?Vt!==null?Jt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,xt.width,xt.height,Vt,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,ne,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,0,0,xt.width,xt.height,Vt,Et,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t,ne,xt.width,xt.height,0,Vt,Et,xt.data)}}}else{if(Y=S.mipmaps,Jt&&we){Y.length>0&&gt++;let tt=vt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){Jt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,St[tt].width,St[tt].height,Vt,Et,St[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,St[tt].width,St[tt].height,0,Vt,Et,St[tt].data);for(let _t=0;_t<Y.length;_t++){let $t=Y[_t].image[tt].image;Jt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,$t.width,$t.height,Vt,Et,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,ne,$t.width,$t.height,0,Vt,Et,$t.data)}}else{Jt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Vt,Et,St[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Vt,Et,St[tt]);for(let _t=0;_t<Y.length;_t++){let xt=Y[_t];Jt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,0,0,Vt,Et,xt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,_t+1,ne,Vt,Et,xt.image[tt])}}}g(S)&&m(n.TEXTURE_CUBE_MAP),Q.__version=it.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function At(A,S,V,j,it,Q){let Ct=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),Mt=_(V.internalFormat,Ct,mt,V.colorSpace),jt=i.get(S),at=i.get(V);if(at.__renderTarget=S,!jt.__hasExternalTextures){let St=Math.max(1,S.width>>Q),Bt=Math.max(1,S.height>>Q);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Mt,St,Bt,S.depth,0,Ct,mt,null):e.texImage2D(it,Q,Mt,St,Bt,0,Ct,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),bt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,at.__webglTexture,0,rt(S)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,at.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(A,S,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){let j=S.depthTexture,it=j&&j.isDepthTexture?j.type:null,Q=y(S.stencilBuffer,it),Ct=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=rt(S);bt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,Q,S.width,S.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,A)}else{let j=S.textures;for(let it=0;it<j.length;it++){let Q=j[it],Ct=r.convert(Q.format,Q.colorSpace),mt=r.convert(Q.type),Mt=_(Q.internalFormat,Ct,mt,Q.colorSpace),jt=rt(S);V&&bt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Mt,S.width,S.height):bt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt,Mt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Mt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let it=j.__webglTexture,Q=rt(S);if(S.depthTexture.format===vr)bt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(S.depthTexture.format===Ar)bt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Wt(A){let S=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=j}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ft(S.__webglFramebuffer,A)}else if(V){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),ut(S.__webglDepthbuffer[j],A,!1);else{let it=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ut(S.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(A,S,V){let j=i.get(A);S!==void 0&&At(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Wt(A)}function re(A){let S=A.texture,V=i.get(A),j=i.get(S);A.addEventListener("dispose",w);let it=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Ct=it.length>1;if(Ct||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)V.__webglFramebuffer[mt][Mt]=n.createFramebuffer()}else V.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)V.__webglFramebuffer[mt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let mt=0,Mt=it.length;mt<Mt;mt++){let jt=i.get(it[mt]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),o.memory.textures++)}if(A.samples>0&&bt(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){let Mt=it[mt];V.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);let jt=r.convert(Mt.format,Mt.colorSpace),at=r.convert(Mt.type),St=_(Mt.internalFormat,jt,at,Mt.colorSpace,A.isXRRenderTarget===!0),Bt=rt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,St,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),zt(n.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)At(V.__webglFramebuffer[mt][Mt],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Mt);else At(V.__webglFramebuffer[mt],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(S)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let mt=0,Mt=it.length;mt<Mt;mt++){let jt=it[mt],at=i.get(jt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),zt(n.TEXTURE_2D,jt),At(V.__webglFramebuffer,A,jt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),g(jt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(mt=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),zt(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)At(V.__webglFramebuffer[Mt],A,S,n.COLOR_ATTACHMENT0,mt,Mt);else At(V.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,mt,0);g(S)&&m(mt),e.unbindTexture()}A.depthBuffer&&Wt(A)}function nt(A){let S=A.textures;for(let V=0,j=S.length;V<j;V++){let it=S[V];if(g(it)){let Q=v(A),Ct=i.get(it).__webglTexture;e.bindTexture(Q,Ct),m(Q),e.unbindTexture()}}}let ct=[],D=[];function Lt(A){if(A.samples>0){if(bt(A)===!1){let S=A.textures,V=A.width,j=A.height,it=n.COLOR_BUFFER_BIT,Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(A),mt=S.length>1;if(mt)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let jt=i.get(S[Mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,it,n.NEAREST),c===!0&&(ct.length=0,D.length=0,ct.push(n.COLOR_ATTACHMENT0+Mt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ct.push(Q),D.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Mt]);let jt=i.get(S[Mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Mt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function rt(A){return Math.min(s.maxSamples,A.samples)}function bt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ft(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function kt(A,S){let V=A.colorSpace,j=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Lr&&V!==is&&(oe.getTransfer(V)===ve?(j!==ni||it!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function vt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=z,this.setTexture2D=H,this.setTexture2DArray=L,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=Ht,this.setupRenderTarget=re,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=bt}function hv(n,t){function e(i,s=is){let r,o=oe.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===Tu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Au)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===np)return n.BYTE;if(i===ip)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===wu)return n.INT;if(i===Ds)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===zo)return n.HALF_FLOAT;if(i===rp)return n.ALPHA;if(i===op)return n.RGB;if(i===ni)return n.RGBA;if(i===ap)return n.LUMINANCE;if(i===cp)return n.LUMINANCE_ALPHA;if(i===vr)return n.DEPTH_COMPONENT;if(i===Ar)return n.DEPTH_STENCIL;if(i===Ho)return n.RED;if(i===Ru)return n.RED_INTEGER;if(i===lp)return n.RG;if(i===Cu)return n.RG_INTEGER;if(i===Iu)return n.RGBA_INTEGER;if(i===Za||i===Ja||i===Ka||i===ja)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===fh||i===dh||i===ph)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===mh||i===gh)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yh||i===_h||i===vh||i===Mh||i===bh||i===Sh||i===Eh||i===wh||i===Th||i===Ah||i===Rh||i===Ch||i===Ih||i===Ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ah)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rh)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ih)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qa||i===Dh||i===Lh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qa)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hp||i===Uh||i===Nh||i===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Qa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Qh=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Tt=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},uv={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:fv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=new tu,g=e.getContextAttributes(),m=null,v=null,_=[],y=[],C=new ot,E=null,w=new fn;w.viewport=new be;let R=new fn;R.viewport=new be;let b=[w,R],M=new Qh,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=_[K];return lt===void 0&&(lt=new _o,_[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=_[K];return lt===void 0&&(lt=new _o,_[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=_[K];return lt===void 0&&(lt=new _o,_[K]=lt),lt.getHandSpace()};function N(K){let lt=y.indexOf(K.inputSource);if(lt===-1)return;let At=_[lt];At!==void 0&&(At.update(K.inputSource,K.frame,l||o),At.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let K=0;K<_.length;K++){let lt=y[K];lt!==null&&(y[K]=null,_[K].disconnect(lt))}I=null,z=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,v=null,he.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ni(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let lt=null,At=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=g.stencil?Ar:vr,At=g.stencil?Tr:Ds);let Ft={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ni(f.textureWidth,f.textureHeight,{format:ni,type:Ui,depthTexture:new fc(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(K){for(let lt=0;lt<K.removed.length;lt++){let At=K.removed[lt],ut=y.indexOf(At);ut>=0&&(y[ut]=null,_[ut].disconnect(At))}for(let lt=0;lt<K.added.length;lt++){let At=K.added[lt],ut=y.indexOf(At);if(ut===-1){for(let Wt=0;Wt<_.length;Wt++)if(Wt>=y.length){y.push(At),ut=Wt;break}else if(y[Wt]===null){y[Wt]=At,ut=Wt;break}if(ut===-1)break}let Ft=_[ut];Ft&&Ft.connect(At)}}let L=new P,W=new P;function G(K,lt,At){L.setFromMatrixPosition(lt.matrixWorld),W.setFromMatrixPosition(At.matrixWorld);let ut=L.distanceTo(W),Ft=lt.projectionMatrix.elements,Wt=At.projectionMatrix.elements,Ht=Ft[14]/(Ft[10]-1),re=Ft[14]/(Ft[10]+1),nt=(Ft[9]+1)/Ft[5],ct=(Ft[9]-1)/Ft[5],D=(Ft[8]-1)/Ft[0],Lt=(Wt[8]+1)/Wt[0],rt=Ht*D,bt=Ht*Lt,ft=ut/(-D+Lt),kt=ft*-D;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(kt),K.translateZ(ft),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let vt=Ht+ft,A=re+ft,S=rt-kt,V=bt+(ut-kt),j=nt*re/A*vt,it=ct*re/A*vt;K.projectionMatrix.makePerspective(S,V,j,it,vt,A),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function et(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,At=K.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(At=x.depthFar)),M.near=R.near=w.near=lt,M.far=R.far=w.far=At,(I!==M.near||z!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,z=M.far),w.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,M.layers.mask=w.layers.mask|R.layers.mask;let ut=K.parent,Ft=M.cameras;et(M,ut);for(let Wt=0;Wt<Ft.length;Wt++)et(Ft[Wt],ut);Ft.length===2?G(M,w,R):M.projectionMatrix.copy(w.projectionMatrix),st(K,M,ut)};function st(K,lt,At){At===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(At.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Bh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let pt=null;function zt(K,lt){if(h=lt.getViewerPose(l||o),p=lt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let ut=!1;At.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Wt=0;Wt<At.length;Wt++){let Ht=At[Wt],re=null;if(d!==null)re=d.getViewport(Ht);else{let ct=u.getViewSubImage(f,Ht);re=ct.viewport,Wt===0&&(t.setRenderTargetTextures(v,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(v))}let nt=b[Wt];nt===void 0&&(nt=new fn,nt.layers.enable(Wt),nt.viewport=new be,b[Wt]=nt),nt.matrix.fromArray(Ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(re.x,re.y,re.width,re.height),Wt===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(nt)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Wt=u.getDepthInformation(At[0]);Wt&&Wt.isValid&&Wt.texture&&x.init(t,Wt,s.renderState)}}for(let At=0;At<_.length;At++){let ut=y[At],Ft=_[At];ut!==null&&Ft!==void 0&&Ft.update(ut,lt,l||o)}pt&&pt(K,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let he=new gp;he.setAnimationLoop(zt),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}},Ts=new Dn,pv=new ae;function mv(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,mp(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Ts.copy(y),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(Ts)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let C=_.program;i.updateUBOMapping(v,C);let E=t.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){let _=u();v.__bindingPointIndex=_;let y=n.createBuffer(),C=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,C,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,w=y.length;E<w;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,M=R.length;b<M;b++){let I=R[b];if(d(I,E,b,C)===!0){let z=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],U=0;for(let H=0;H<N.length;H++){let L=N[H],W=x(L);typeof L=="number"||typeof L=="boolean"?(I.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,z+U,I.__data)):L.isMatrix3?(I.__data[0]=L.elements[0],I.__data[1]=L.elements[1],I.__data[2]=L.elements[2],I.__data[3]=0,I.__data[4]=L.elements[3],I.__data[5]=L.elements[4],I.__data[6]=L.elements[5],I.__data[7]=0,I.__data[8]=L.elements[6],I.__data[9]=L.elements[7],I.__data[10]=L.elements[8],I.__data[11]=0):(L.toArray(I.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,_,y,C){let E=v.value,w=_+"_"+y;if(C[w]===void 0)return typeof E=="number"||typeof E=="boolean"?C[w]=E:C[w]=E.clone(),!0;{let R=C[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function p(v){let _=v.uniforms,y=0,C=16;for(let w=0,R=_.length;w<R;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,I=b.length;M<I;M++){let z=b[M],N=Array.isArray(z.value)?z.value:[z.value];for(let U=0,H=N.length;U<H;U++){let L=N[U],W=x(L),G=y%C,et=G%W.boundary,st=G+et;y+=et,st!==0&&C-st<W.storage&&(y+=C-st),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=W.storage}}}let E=y%C;return E>0&&(y+=C-E),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var dc=class{constructor(t={}){let{canvas:e=v0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=rs,this.toneMappingExposure=1;let y=this,C=!1,E=0,w=0,R=null,b=-1,M=null,I=new be,z=new be,N=null,U=new Ut(0),H=0,L=e.width,W=e.height,G=1,et=null,st=null,pt=new be(0,0,L,W),zt=new be(0,0,L,W),he=!1,K=new Eo,lt=!1,At=!1,ut=new ae,Ft=new ae,Wt=new P,Ht=new be,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ct(){return R===null?G:1}let D=i;function Lt(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Su}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),D===null){let k="webgl2";if(D=Lt(k,T),D===null)throw Lt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,bt,ft,kt,vt,A,S,V,j,it,Q,Ct,mt,Mt,jt,at,St,Bt,Vt,Et,ne,Jt,we,O;function gt(){rt=new Dy(D),rt.init(),Jt=new hv(D,rt),bt=new Ty(D,rt,t,Jt),ft=new av(D,rt),bt.reverseDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),kt=new Ny(D),vt=new Y_,A=new lv(D,rt,ft,vt,bt,Jt,kt),S=new Ry(y),V=new Py(y),j=new G0(D),we=new Ey(D,j),it=new Ly(D,j,kt,we),Q=new Fy(D,it,j,kt),Vt=new Oy(D,bt,A),at=new Ay(vt),Ct=new $_(y,S,V,rt,bt,we,at),mt=new mv(y,vt),Mt=new J_,jt=new nv(rt),Bt=new Sy(y,S,V,ft,Q,d,c),St=new rv(y,Q,bt),O=new gv(D,kt,bt,ft),Et=new wy(D,rt,kt),ne=new Uy(D,rt,kt),kt.programs=Ct.programs,y.capabilities=bt,y.extensions=rt,y.properties=vt,y.renderLists=Mt,y.shadowMap=St,y.state=ft,y.info=kt}gt();let Y=new eu(y,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(L,W,!1))},this.getSize=function(T){return T.set(L,W)},this.setSize=function(T,k,X=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=T,W=k,e.width=Math.floor(T*G),e.height=Math.floor(k*G),X===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(L*G,W*G).floor()},this.setDrawingBufferSize=function(T,k,X){L=T,W=k,G=X,e.width=Math.floor(T*X),e.height=Math.floor(k*X),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,k,X,q){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,k,X,q),ft.viewport(I.copy(pt).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(zt)},this.setScissor=function(T,k,X,q){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,k,X,q),ft.scissor(z.copy(zt).multiplyScalar(G).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(T){ft.setScissorTest(he=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(T=!0,k=!0,X=!0){let q=0;if(T){let B=!1;if(R!==null){let ht=R.texture.format;B=ht===Iu||ht===Cu||ht===Ru}if(B){let ht=R.texture.type,yt=ht===Ui||ht===Ds||ht===bo||ht===Tr||ht===Tu||ht===Au,It=Bt.getClearColor(),Pt=Bt.getClearAlpha(),Xt=It.r,Yt=It.g,Dt=It.b;yt?(p[0]=Xt,p[1]=Yt,p[2]=Dt,p[3]=Pt,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Xt,x[1]=Yt,x[2]=Dt,x[3]=Pt,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}k&&(q|=D.DEPTH_BUFFER_BIT),X&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Mt.dispose(),jt.dispose(),vt.dispose(),S.dispose(),V.dispose(),Q.dispose(),we.dispose(),O.dispose(),Ct.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Rf),Y.removeEventListener("sessionend",Cf),vs.stop()};function tt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=kt.autoReset,k=St.enabled,X=St.autoUpdate,q=St.needsUpdate,B=St.type;gt(),kt.autoReset=T,St.enabled=k,St.autoUpdate=X,St.needsUpdate=q,St.type=B}function xt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $t(T){let k=T.target;k.removeEventListener("dispose",$t),Ne(k)}function Ne(T){an(T),vt.remove(T)}function an(T){let k=vt.get(T).programs;k!==void 0&&(k.forEach(function(X){Ct.releaseProgram(X)}),T.isShaderMaterial&&Ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,X,q,B,ht){k===null&&(k=re);let yt=B.isMesh&&B.matrixWorld.determinant()<0,It=Cm(T,k,X,q,B);ft.setMaterial(q,yt);let Pt=X.index,Xt=1;if(q.wireframe===!0){if(Pt=it.getWireframeAttribute(X),Pt===void 0)return;Xt=2}let Yt=X.drawRange,Dt=X.attributes.position,ue=Yt.start*Xt,Te=(Yt.start+Yt.count)*Xt;ht!==null&&(ue=Math.max(ue,ht.start*Xt),Te=Math.min(Te,(ht.start+ht.count)*Xt)),Pt!==null?(ue=Math.max(ue,0),Te=Math.min(Te,Pt.count)):Dt!=null&&(ue=Math.max(ue,0),Te=Math.min(Te,Dt.count));let Re=Te-ue;if(Re<0||Re===1/0)return;we.setup(B,q,It,X,Pt);let Mn,pe=Et;if(Pt!==null&&(Mn=j.get(Pt),pe=ne,pe.setIndex(Mn)),B.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*ct()),pe.setMode(D.LINES)):pe.setMode(D.TRIANGLES);else if(B.isLine){let Nt=q.linewidth;Nt===void 0&&(Nt=1),ft.setLineWidth(Nt*ct()),B.isLineSegments?pe.setMode(D.LINES):B.isLineLoop?pe.setMode(D.LINE_LOOP):pe.setMode(D.LINE_STRIP)}else B.isPoints?pe.setMode(D.POINTS):B.isSprite&&pe.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Nt=B._multiDrawStarts,bi=B._multiDrawCounts,me=B._multiDrawCount,jn=Pt?j.get(Pt).bytesPerElement:1,Ks=vt.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<me;Cn++)Ks.setValue(D,"_gl_DrawID",Cn),pe.render(Nt[Cn]/jn,bi[Cn])}else if(B.isInstancedMesh)pe.renderInstances(ue,Re,B.count);else if(X.isInstancedBufferGeometry){let Nt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,bi=Math.min(X.instanceCount,Nt);pe.renderInstances(ue,Re,bi)}else pe.render(ue,Re)};function xe(T,k,X){T.transparent===!0&&T.side===rn&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,fa(T,k,X),T.side=as,T.needsUpdate=!0,fa(T,k,X),T.side=rn):fa(T,k,X)}this.compile=function(T,k,X=null){X===null&&(X=T),m=jt.get(X),m.init(k),_.push(m),X.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==X&&T.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let q=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ht=B.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let It=ht[yt];xe(It,X,B),q.add(It)}else xe(ht,X,B),q.add(ht)}),_.pop(),m=null,q},this.compileAsync=function(T,k,X=null){let q=this.compile(T,k,X);return new Promise(B=>{function ht(){if(q.forEach(function(yt){vt.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){B(T);return}setTimeout(ht,10)}rt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Kn=null;function Mi(T){Kn&&Kn(T)}function Rf(){vs.stop()}function Cf(){vs.start()}let vs=new gp;vs.setAnimationLoop(Mi),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(T){Kn=T,Y.setAnimationLoop(T),T===null?vs.stop():vs.start()},Y.addEventListener("sessionstart",Rf),Y.addEventListener("sessionend",Cf),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,k,R),m=jt.get(T,_.length),m.init(k),_.push(m),Ft.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),K.setFromProjectionMatrix(Ft),At=this.localClippingEnabled,lt=at.init(this.clippingPlanes,At),g=Mt.get(T,v.length),g.init(),v.push(g),Y.enabled===!0&&Y.isPresenting===!0){let ht=y.xr.getDepthSensingMesh();ht!==null&&pl(ht,k,-1/0,y.sortObjects)}pl(T,k,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(et,st),nt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,nt&&Bt.addToRenderList(g,T),this.info.render.frame++,lt===!0&&at.beginShadows();let X=m.state.shadowsArray;St.render(X,T,k),lt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,B=g.transmissive;if(m.setupLights(),k.isArrayCamera){let ht=k.cameras;if(B.length>0)for(let yt=0,It=ht.length;yt<It;yt++){let Pt=ht[yt];Pf(q,B,T,Pt)}nt&&Bt.render(T);for(let yt=0,It=ht.length;yt<It;yt++){let Pt=ht[yt];If(g,T,Pt,Pt.viewport)}}else B.length>0&&Pf(q,B,T,k),nt&&Bt.render(T),If(g,T,k);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,k),we.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],lt===!0&&at.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function pl(T,k,X,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){q&&Ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ft);let yt=Q.update(T),It=T.material;It.visible&&g.push(T,yt,It,X,Ht.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){let yt=Q.update(T),It=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ht.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ht.copy(yt.boundingSphere.center)),Ht.applyMatrix4(T.matrixWorld).applyMatrix4(Ft)),Array.isArray(It)){let Pt=yt.groups;for(let Xt=0,Yt=Pt.length;Xt<Yt;Xt++){let Dt=Pt[Xt],ue=It[Dt.materialIndex];ue&&ue.visible&&g.push(T,yt,ue,X,Ht.z,Dt)}}else It.visible&&g.push(T,yt,It,X,Ht.z,null)}}let ht=T.children;for(let yt=0,It=ht.length;yt<It;yt++)pl(ht[yt],k,X,q)}function If(T,k,X,q){let B=T.opaque,ht=T.transmissive,yt=T.transparent;m.setupLightsView(X),lt===!0&&at.setGlobalState(y.clippingPlanes,X),q&&ft.viewport(I.copy(q)),B.length>0&&ua(B,k,X),ht.length>0&&ua(ht,k,X),yt.length>0&&ua(yt,k,X),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Pf(T,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Ni(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?zo:Ui,minFilter:Ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let ht=m.state.transmissionRenderTarget[q.id],yt=q.viewport||I;ht.setSize(yt.z,yt.w);let It=y.getRenderTarget();y.setRenderTarget(ht),y.getClearColor(U),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),nt&&Bt.render(X);let Pt=y.toneMapping;y.toneMapping=rs;let Xt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),lt===!0&&at.setGlobalState(y.clippingPlanes,q),ua(T,X,q),A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Dt=0,ue=k.length;Dt<ue;Dt++){let Te=k[Dt],Re=Te.object,Mn=Te.geometry,pe=Te.material,Nt=Te.group;if(pe.side===rn&&Re.layers.test(q.layers)){let bi=pe.side;pe.side=Je,pe.needsUpdate=!0,Df(Re,X,q,Mn,pe,Nt),pe.side=bi,pe.needsUpdate=!0,Yt=!0}}Yt===!0&&(A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht))}y.setRenderTarget(It),y.setClearColor(U,H),Xt!==void 0&&(q.viewport=Xt),y.toneMapping=Pt}function ua(T,k,X){let q=k.isScene===!0?k.overrideMaterial:null;for(let B=0,ht=T.length;B<ht;B++){let yt=T[B],It=yt.object,Pt=yt.geometry,Xt=q===null?yt.material:q,Yt=yt.group;It.layers.test(X.layers)&&Df(It,k,X,Pt,Xt,Yt)}}function Df(T,k,X,q,B,ht){T.onBeforeRender(y,k,X,q,B,ht),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,k,X,q,T,ht),B.transparent===!0&&B.side===rn&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,y.renderBufferDirect(X,k,q,B,T,ht),B.side=as,B.needsUpdate=!0,y.renderBufferDirect(X,k,q,B,T,ht),B.side=rn):y.renderBufferDirect(X,k,q,B,T,ht),T.onAfterRender(y,k,X,q,B,ht)}function fa(T,k,X){k.isScene!==!0&&(k=re);let q=vt.get(T),B=m.state.lights,ht=m.state.shadowsArray,yt=B.state.version,It=Ct.getParameters(T,B.state,ht,k,X),Pt=Ct.getProgramCacheKey(It),Xt=q.programs;q.environment=T.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(T.isMeshStandardMaterial?V:S).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",$t),Xt=new Map,q.programs=Xt);let Yt=Xt.get(Pt);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===yt)return Uf(T,It),Yt}else It.uniforms=Ct.getUniforms(T),T.onBeforeCompile(It,y),Yt=Ct.acquireProgram(It,Pt),Xt.set(Pt,Yt),q.uniforms=It.uniforms;let Dt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Uf(T,It),q.needsLights=Pm(T),q.lightsStateVersion=yt,q.needsLights&&(Dt.ambientLightColor.value=B.state.ambient,Dt.lightProbe.value=B.state.probe,Dt.directionalLights.value=B.state.directional,Dt.directionalLightShadows.value=B.state.directionalShadow,Dt.spotLights.value=B.state.spot,Dt.spotLightShadows.value=B.state.spotShadow,Dt.rectAreaLights.value=B.state.rectArea,Dt.ltc_1.value=B.state.rectAreaLTC1,Dt.ltc_2.value=B.state.rectAreaLTC2,Dt.pointLights.value=B.state.point,Dt.pointLightShadows.value=B.state.pointShadow,Dt.hemisphereLights.value=B.state.hemi,Dt.directionalShadowMap.value=B.state.directionalShadowMap,Dt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Dt.spotShadowMap.value=B.state.spotShadowMap,Dt.spotLightMatrix.value=B.state.spotLightMatrix,Dt.spotLightMap.value=B.state.spotLightMap,Dt.pointShadowMap.value=B.state.pointShadowMap,Dt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function Lf(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=br.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Uf(T,k){let X=vt.get(T);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Cm(T,k,X,q,B){k.isScene!==!0&&(k=re),A.resetTextureUnits();let ht=k.fog,yt=q.isMeshStandardMaterial?k.environment:null,It=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Lr,Pt=(q.isMeshStandardMaterial?V:S).get(q.envMap||yt),Xt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Dt=!!X.morphAttributes.position,ue=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,Re=rs;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Re=y.toneMapping);let Mn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=Mn!==void 0?Mn.length:0,Nt=vt.get(q),bi=m.state.lights;if(lt===!0&&(At===!0||T!==M)){let zn=T===M&&q.id===b;at.setState(q,T,zn)}let me=!1;q.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==bi.state.version||Nt.outputColorSpace!==It||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==Pt||q.fog===!0&&Nt.fog!==ht||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==at.numPlanes||Nt.numIntersection!==at.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==Yt||Nt.morphTargets!==Dt||Nt.morphNormals!==ue||Nt.morphColors!==Te||Nt.toneMapping!==Re||Nt.morphTargetsCount!==pe)&&(me=!0):(me=!0,Nt.__version=q.version);let jn=Nt.currentProgram;me===!0&&(jn=fa(q,k,B));let Ks=!1,Cn=!1,io=!1,Ce=jn.getUniforms(),fi=Nt.uniforms;if(ft.useProgram(jn.program)&&(Ks=!0,Cn=!0,io=!0),q.id!==b&&(b=q.id,Cn=!0),Ks||M!==T){ft.buffers.depth.getReversed()?(ut.copy(T.projectionMatrix),b0(ut),S0(ut),Ce.setValue(D,"projectionMatrix",ut)):Ce.setValue(D,"projectionMatrix",T.projectionMatrix),Ce.setValue(D,"viewMatrix",T.matrixWorldInverse);let Zi=Ce.map.cameraPosition;Zi!==void 0&&Zi.setValue(D,Wt.setFromMatrixPosition(T.matrixWorld)),bt.logarithmicDepthBuffer&&Ce.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Cn=!0,io=!0)}if(B.isSkinnedMesh){Ce.setOptional(D,B,"bindMatrix"),Ce.setOptional(D,B,"bindMatrixInverse");let zn=B.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Ce.setValue(D,"boneTexture",zn.boneTexture,A))}B.isBatchedMesh&&(Ce.setOptional(D,B,"batchingTexture"),Ce.setValue(D,"batchingTexture",B._matricesTexture,A),Ce.setOptional(D,B,"batchingIdTexture"),Ce.setValue(D,"batchingIdTexture",B._indirectTexture,A),Ce.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Ce.setValue(D,"batchingColorTexture",B._colorsTexture,A));let so=X.morphAttributes;if((so.position!==void 0||so.normal!==void 0||so.color!==void 0)&&Vt.update(B,X,jn),(Cn||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,Ce.setValue(D,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(fi.envMap.value=Pt,fi.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(fi.envMapIntensity.value=k.environmentIntensity),Cn&&(Ce.setValue(D,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&Im(fi,io),ht&&q.fog===!0&&mt.refreshFogUniforms(fi,ht),mt.refreshMaterialUniforms(fi,q,G,W,m.state.transmissionRenderTarget[T.id]),br.upload(D,Lf(Nt),fi,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(br.upload(D,Lf(Nt),fi,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(D,"center",B.center),Ce.setValue(D,"modelViewMatrix",B.modelViewMatrix),Ce.setValue(D,"normalMatrix",B.normalMatrix),Ce.setValue(D,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let zn=q.uniformsGroups;for(let Zi=0,Ji=zn.length;Zi<Ji;Zi++){let Nf=zn[Zi];O.update(Nf,jn),O.bind(Nf,jn)}}return jn}function Im(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Pm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,k,X){vt.get(T.texture).__webglTexture=k,vt.get(T.depthTexture).__webglTexture=X;let q=vt.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,k){let X=vt.get(T);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,X=0){R=T,E=k,w=X;let q=!0,B=null,ht=!1,yt=!1;if(T){let Pt=vt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Pt.__hasExternalTextures)A.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Dt=T.depthTexture;if(Pt.__boundDepthTexture!==Dt){if(Dt!==null&&vt.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}let Xt=T.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(yt=!0);let Yt=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[k])?B=Yt[k][X]:B=Yt[k],ht=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?B=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?B=Yt[X]:B=Yt,I.copy(T.viewport),z.copy(T.scissor),N=T.scissorTest}else I.copy(pt).multiplyScalar(G).floor(),z.copy(zt).multiplyScalar(G).floor(),N=he;if(ft.bindFramebuffer(D.FRAMEBUFFER,B)&&q&&ft.drawBuffers(T,B),ft.viewport(I),ft.scissor(z),ft.setScissorTest(N),ht){let Pt=vt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pt.__webglTexture,X)}else if(yt){let Pt=vt.get(T.texture),Xt=k||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.__webglTexture,X||0,Xt)}b=-1},this.readRenderTargetPixels=function(T,k,X,q,B,ht,yt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){ft.bindFramebuffer(D.FRAMEBUFFER,It);try{let Pt=T.texture,Xt=Pt.format,Yt=Pt.type;if(!bt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&X>=0&&X<=T.height-B&&D.readPixels(k,X,q,B,Jt.convert(Xt),Jt.convert(Yt),ht)}finally{let Pt=R!==null?vt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,k,X,q,B,ht,yt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){let Pt=T.texture,Xt=Pt.format,Yt=Pt.type;if(!bt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=T.width-q&&X>=0&&X<=T.height-B){ft.bindFramebuffer(D.FRAMEBUFFER,It);let Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(k,X,q,B,Jt.convert(Xt),Jt.convert(Yt),0);let ue=R!==null?vt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(D.FRAMEBUFFER,ue);let Te=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await M0(D,Te,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(Dt),D.deleteSync(Te),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,k=null,X=0){T.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-X),B=Math.floor(T.image.width*q),ht=Math.floor(T.image.height*q),yt=k!==null?k.x:0,It=k!==null?k.y:0;A.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,yt,It,B,ht),ft.unbindTexture()},this.copyTextureToTexture=function(T,k,X=null,q=null,B=0){T.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],k=arguments[2],B=arguments[3]||0,X=null);let ht,yt,It,Pt,Xt,Yt,Dt,ue,Te,Re=T.isCompressedTexture?T.mipmaps[B]:T.image;X!==null?(ht=X.max.x-X.min.x,yt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Xt=X.min.y,Yt=X.isBox3?X.min.z:0):(ht=Re.width,yt=Re.height,It=Re.depth||1,Pt=0,Xt=0,Yt=0),q!==null?(Dt=q.x,ue=q.y,Te=q.z):(Dt=0,ue=0,Te=0);let Mn=Jt.convert(k.format),pe=Jt.convert(k.type),Nt;k.isData3DTexture?(A.setTexture3D(k,0),Nt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(A.setTexture2DArray(k,0),Nt=D.TEXTURE_2D_ARRAY):(A.setTexture2D(k,0),Nt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let bi=D.getParameter(D.UNPACK_ROW_LENGTH),me=D.getParameter(D.UNPACK_IMAGE_HEIGHT),jn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ks=D.getParameter(D.UNPACK_SKIP_ROWS),Cn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Re.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Re.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);let io=T.isDataArrayTexture||T.isData3DTexture,Ce=k.isDataArrayTexture||k.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let fi=vt.get(T),so=vt.get(k),zn=vt.get(fi.__renderTarget),Zi=vt.get(so.__renderTarget);ft.bindFramebuffer(D.READ_FRAMEBUFFER,zn.__webglFramebuffer),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let Ji=0;Ji<It;Ji++)io&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,B,Yt+Ji),T.isDepthTexture?(Ce&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(k).__webglTexture,B,Te+Ji),D.blitFramebuffer(Pt,Xt,ht,yt,Dt,ue,ht,yt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Ce?D.copyTexSubImage3D(Nt,B,Dt,ue,Te+Ji,Pt,Xt,ht,yt):D.copyTexSubImage2D(Nt,B,Dt,ue,Te+Ji,Pt,Xt,ht,yt);ft.bindFramebuffer(D.READ_FRAMEBUFFER,null),ft.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ce?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Nt,B,Dt,ue,Te,ht,yt,It,Mn,pe,Re.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,B,Dt,ue,Te,ht,yt,It,Mn,Re.data):D.texSubImage3D(Nt,B,Dt,ue,Te,ht,yt,It,Mn,pe,Re):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,B,Dt,ue,ht,yt,Mn,pe,Re.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,B,Dt,ue,Re.width,Re.height,Mn,Re.data):D.texSubImage2D(D.TEXTURE_2D,B,Dt,ue,ht,yt,Mn,pe,Re);D.pixelStorei(D.UNPACK_ROW_LENGTH,bi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me),D.pixelStorei(D.UNPACK_SKIP_PIXELS,jn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ks),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Cn),B===0&&k.generateMipmaps&&D.generateMipmap(Nt),ft.unbindTexture()},this.copyTextureToTexture3D=function(T,k,X=null,q=null,B=0){return T.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,T=arguments[2],k=arguments[3],B=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,X,q,B)},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,ft.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var pc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mc=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},gc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kh,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new P,wo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},To=class extends si{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fr,lo=new P,dr=new P,pr=new P,mr=new ot,ho=new ot,Mp=new ae,Ua=new P,uo=new P,Na=new P,Nd=new ot,Wl=new ot,Od=new ot,xc=class extends je{constructor(t=new To){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new gc(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new wo(i,3,0,!1)),fr.setAttribute("uv",new wo(i,2,3,!1))}this.geometry=fr,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Mp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Oa(Ua.set(-.5,-.5,0),pr,o,dr,s,r),Oa(uo.set(.5,-.5,0),pr,o,dr,s,r),Oa(Na.set(.5,.5,0),pr,o,dr,s,r),Nd.set(0,0),Wl.set(1,0),Od.set(1,1);let a=t.ray.intersectTriangle(Ua,uo,Na,!1,lo);if(a===null&&(Oa(uo.set(-.5,.5,0),pr,o,dr,s,r),Wl.set(0,1),a=t.ray.intersectTriangle(Ua,Na,uo,!1,lo),a===null))return;let c=t.ray.origin.distanceTo(lo);c<t.near||c>t.far||e.push({distance:c,point:lo.clone(),uv:Ii.getInterpolation(lo,Ua,uo,Na,Nd,Wl,Od,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Oa(n,t,e,i,s,r){mr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ho.x=r*mr.x-s*mr.y,ho.y=s*mr.x+r*mr.y):ho.copy(mr),n.copy(t),n.x+=ho.x,n.y+=ho.y,n.applyMatrix4(Mp)}var Ao=class extends bn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=_n,h=_n,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ro=class extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new ae,Fd=new ae,Fa=[],kd=new Oi,xv=new ae,fo=new ge,po=new Fi,yc=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ro(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),kd.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(kd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),po.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Fd.multiplyMatrices(i,gr),fo.matrixWorld=Fd,fo.raycast(t,Fa);for(let o=0,a=Fa.length;o<a;o++){let c=Fa[o];c.instanceId=r,c.object=this,e.push(c)}Fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(s*this.count),s,this.count,Ho,gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ls=class extends si{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_c=new P,vc=new P,Bd=new ae,mo=new Rr,ka=new Fi,Xl=new P,zd=new P,nu=class extends je{constructor(t=new Ie,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)_c.fromBufferAttribute(e,s-1),vc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=_c.distanceTo(vc);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,t.ray.intersectsSphere(ka)===!1)return;Bd.copy(s).invert(),mo.copy(t.ray).applyMatrix4(Bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),v=h.getX(x+1),_=Ba(this,t,mo,c,m,v);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Ba(this,t,mo,c,x,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=Ba(this,t,mo,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Ba(this,t,mo,c,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ba(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(_c.fromBufferAttribute(o,s),vc.fromBufferAttribute(o,r),e.distanceSqToSegment(_c,vc,Xl,zd)>i)return;Xl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xl);if(!(c<t.near||c>t.far))return{distance:c,point:zd.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Hd=new P,Gd=new P,Ir=class extends nu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Hd.fromBufferAttribute(e,s),Gd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Hd.distanceTo(Gd);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Co=class extends si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new ae,iu=new Rr,za=new Fi,Ha=new P,Mc=class extends je{constructor(t=new Ie,e=new Co){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),za.radius+=r,t.ray.intersectsSphere(za)===!1)return;Vd.copy(s).invert(),iu.copy(t.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);Ha.fromBufferAttribute(u,g),Wd(Ha,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Ha.fromBufferAttribute(u,p),Wd(Ha,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(n,t,e,i,s,r,o){let a=iu.distanceSqToPoint(n);if(a<e){let c=new P;iu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Io=class extends bn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],o=[],a=new P,c=new ae;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(un(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Po=class extends Gn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},su=class extends Po{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ga=new P,ql=new Lu,$l=new Lu,Yl=new Lu,ls=class extends Gn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ga.subVectors(s[0],s[1]).add(s[0]),l=Ga);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ga.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ql.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),$l.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),Yl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),$l.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Yl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(ql.calc(c),$l.calc(c),Yl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function yv(n,t){let e=1-n;return e*e*t}function _v(n,t){return 2*(1-n)*n*t}function vv(n,t){return n*n*t}function vo(n,t,e,i){return yv(n,t)+_v(n,e)+vv(n,i)}function Mv(n,t){let e=1-n;return e*e*e*t}function bv(n,t){let e=1-n;return 3*e*e*n*t}function Sv(n,t){return 3*(1-n)*n*n*t}function Ev(n,t){return n*n*n*t}function Mo(n,t,e,i,s){return Mv(n,t)+bv(n,e)+Sv(n,i)+Ev(n,s)}var bc=class extends Gn{constructor(t=new ot,e=new ot,i=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ru=class extends Gn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mo(t,s.x,r.x,o.x,a.x),Mo(t,s.y,r.y,o.y,a.y),Mo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends Gn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ou=class extends Gn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ec=class extends Gn{constructor(t=new ot,e=new ot,i=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ot){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends Gn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vo(t,s.x,r.x,o.x),vo(t,s.y,r.y,o.y),vo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Xd(a,c.x,l.x,h.x,u.x),Xd(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this}},Ac=Object.freeze({__proto__:null,ArcCurve:su,CatmullRomCurve3:ls,CubicBezierCurve:bc,CubicBezierCurve3:ru,EllipseCurve:Po,LineCurve:Sc,LineCurve3:ou,QuadraticBezierCurve:Ec,QuadraticBezierCurve3:wc,SplineCurve:Tc}),au=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ac[s.type]().fromJSON(s))}return this}},Rc=class extends au{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Sc(this.currentPoint.clone(),new ot(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ec(this.currentPoint.clone(),new ot(t,e),new ot(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new bc(this.currentPoint.clone(),new ot(t,e),new ot(i,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Tc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Po(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ri=class n extends Ie{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new P,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Do=class n extends Ie{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function v(){let y=new P,C=new P,E=0,w=(e-t)/i;for(let R=0;R<=r;R++){let b=[],M=R/r,I=M*(e-t)+t;for(let z=0;z<=s;z++){let N=z/s,U=N*c+a,H=Math.sin(U),L=Math.cos(U);C.x=I*H,C.y=-M*i+g,C.z=I*L,u.push(C.x,C.y,C.z),y.set(H,w,L).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-M),b.push(p++)}x.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=x[b][R],I=x[b+1][R],z=x[b+1][R+1],N=x[b][R+1];(t>0||b!==0)&&(h.push(M,I,N),E+=3),(e>0||b!==r-1)&&(h.push(I,z,N),E+=3)}l.addGroup(m,E,0),m+=E}function _(y){let C=p,E=new ot,w=new P,R=0,b=y===!0?t:e,M=y===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),p++;let I=p;for(let z=0;z<=s;z++){let U=z/s*c+a,H=Math.cos(U),L=Math.sin(U);w.x=b*L,w.y=g*M,w.z=b*H,u.push(w.x,w.y,w.z),f.push(0,M,0),E.x=H*.5+.5,E.y=L*.5*M+.5,d.push(E.x,E.y),p++}for(let z=0;z<s;z++){let N=C+z,U=I+z;y===!0?h.push(U,U+1,N):h.push(U+1,U,N),R+=3}l.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class n extends Do{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lo=class n extends Ie{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new P,y=new P,C=new P;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],y),d(e[E+2],C),c(_,y,C,v)}function c(v,_,y,C){let E=C+1,w=[];for(let R=0;R<=E;R++){w[R]=[];let b=v.clone().lerp(y,R/E),M=_.clone().lerp(y,R/E),I=E-R;for(let z=0;z<=I;z++)z===0&&R===E?w[R][z]=b:w[R][z]=b.clone().lerp(M,z/I)}for(let R=0;R<E;R++)for(let b=0;b<2*(E-R)-1;b++){let M=Math.floor(b/2);b%2===0?(f(w[R][M+1]),f(w[R+1][M]),f(w[R][M])):(f(w[R][M+1]),f(w[R+1][M+1]),f(w[R+1][M]))}}function l(v){let _=new P;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;o.push(y,1-C)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],C=o[v+4],E=Math.max(_,y,C),w=Math.min(_,y,C);E>.9&&w<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let v=new P,_=new P,y=new P,C=new P,E=new ot,w=new ot,R=new ot;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),C.copy(v).add(_).add(y).divideScalar(3);let I=g(C);x(E,M+0,v,I),x(w,M+2,_,I),x(R,M+4,y,I)}}function x(v,_,y,C){C<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=C/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Uo=class n extends Lo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Va=new P,Wa=new P,Zl=new P,Xa=new Ii,Pr=class extends Ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(tc*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:g,c:m}=Xa;if(x.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Xa.getNormal(Zl),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,y=u[v],C=u[_],E=Xa[h[v]],w=Xa[h[_]],R=`${y}_${C}`,b=`${C}_${y}`;b in f&&f[b]?(Zl.dot(f[b].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(w.x,w.y,w.z)),f[b]=null):R in f||(f[R]={index0:l[v],index1:l[_],normal:Zl.clone()})}}for(let p in f)if(f[p]){let{index0:x,index1:g}=f[p];Va.fromBufferAttribute(a,x),Wa.fromBufferAttribute(a,g),d.push(Va.x,Va.y,Va.z),d.push(Wa.x,Wa.y,Wa.z)}this.setAttribute("position",new qt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Us=class extends Rc{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Rc().fromJSON(s))}return this}},wv={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=bp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(i&&(r=Iv(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let p=e;p<s;p+=e)u=n[p],f=n[p+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return No(r,o,e,a,c,d,0),o}};function bp(n,t,e,i,s){let r,o;if(s===Hv(n,t,e,i)>0)for(r=t;r<e;r+=i)o=qd(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=qd(r,n[r],n[r+1],o);return o&&Hc(o,o.next)&&(Fo(o),o=o.next),o}function Ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Hc(e,e.next)||Le(e.prev,e,e.next)===0)){if(Fo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function No(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Nv(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Av(n,i,s,r):Tv(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),Fo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Rv(Ns(n),t,e),No(n,t,e,i,s,r,2)):o===2&&Cv(n,t,e,i,s,r):No(Ns(n),t,e,i,s,r,1);break}}}function Tv(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l,p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&yr(s,a,r,c,o,l,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Av(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Le(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,p=h<u?h<f?h:f:u<f?u:f,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,m=cu(d,p,t,e,i),v=cu(x,g,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&yr(a,h,c,u,l,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&yr(a,h,c,u,l,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&yr(a,h,c,u,l,f,_.x,_.y)&&Le(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&yr(a,h,c,u,l,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Rv(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Hc(s,r)&&Sp(s,i,i.next,r)&&Oo(s,r)&&Oo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Fo(i),Fo(i.next),i=n=r),i=i.next}while(i!==n);return Ns(i)}function Cv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kv(o,a)){let c=Ep(o,a);o=Ns(o,o.next),c=Ns(c,c.next),No(o,t,e,i,s,r,0),No(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Iv(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=bp(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Fv(l));for(s.sort(Pv),r=0;r<s.length;r++)e=Dv(s[r],e);return e}function Pv(n,t){return n.x-t.x}function Dv(n,t){let e=Lv(n,t);if(!e)return t;let i=Ep(e,n);return Ns(i,i.next),Ns(e,e.next)}function Lv(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&yr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Oo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Uv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Uv(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function Nv(n,t,e,i){let s=n;do s.z===0&&(s.z=cu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ov(s)}function Ov(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function cu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fv(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function yr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function kv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bv(n,t)&&(Oo(n,t)&&Oo(t,n)&&zv(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||Hc(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Hc(n,t){return n.x===t.x&&n.y===t.y}function Sp(n,t,e,i){let s=$a(Le(n,t,e)),r=$a(Le(n,t,i)),o=$a(Le(e,i,n)),a=$a(Le(e,i,t));return!!(s!==r&&o!==a||s===0&&qa(n,e,t)||r===0&&qa(n,i,t)||o===0&&qa(e,n,i)||a===0&&qa(e,t,i))}function qa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $a(n){return n>0?1:n<0?-1:0}function Bv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Sp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Oo(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function zv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ep(n,t){let e=new lu(n.i,n.x,n.y),i=new lu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function qd(n,t,e,i){let s=new lu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Hv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var os=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];$d(t),Yd(i,t);let o=t.length;e.forEach($d);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Yd(i,e[c]);let a=wv.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function $d(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Yd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ic=class n extends Ie{constructor(t=new Us([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Gv,_,y=!1,C,E,w,R;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,C=m.computeFrenetFrames(h,!1),E=new P,w=new P,R=new P),f||(g=0,d=0,p=0,x=0);let b=a.extractPoints(l),M=b.shape,I=b.holes;if(!os.isClockWise(M)){M=M.reverse();for(let nt=0,ct=I.length;nt<ct;nt++){let D=I[nt];os.isClockWise(D)&&(I[nt]=D.reverse())}}let N=os.triangulateShape(M,I),U=M;for(let nt=0,ct=I.length;nt<ct;nt++){let D=I[nt];M=M.concat(D)}function H(nt,ct,D){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ct,D)}let L=M.length,W=N.length;function G(nt,ct,D){let Lt,rt,bt,ft=nt.x-ct.x,kt=nt.y-ct.y,vt=D.x-nt.x,A=D.y-nt.y,S=ft*ft+kt*kt,V=ft*A-kt*vt;if(Math.abs(V)>Number.EPSILON){let j=Math.sqrt(S),it=Math.sqrt(vt*vt+A*A),Q=ct.x-kt/j,Ct=ct.y+ft/j,mt=D.x-A/it,Mt=D.y+vt/it,jt=((mt-Q)*A-(Mt-Ct)*vt)/(ft*A-kt*vt);Lt=Q+ft*jt-nt.x,rt=Ct+kt*jt-nt.y;let at=Lt*Lt+rt*rt;if(at<=2)return new ot(Lt,rt);bt=Math.sqrt(at/2)}else{let j=!1;ft>Number.EPSILON?vt>Number.EPSILON&&(j=!0):ft<-Number.EPSILON?vt<-Number.EPSILON&&(j=!0):Math.sign(kt)===Math.sign(A)&&(j=!0),j?(Lt=-kt,rt=ft,bt=Math.sqrt(S)):(Lt=ft,rt=kt,bt=Math.sqrt(S/2))}return new ot(Lt/bt,rt/bt)}let et=[];for(let nt=0,ct=U.length,D=ct-1,Lt=nt+1;nt<ct;nt++,D++,Lt++)D===ct&&(D=0),Lt===ct&&(Lt=0),et[nt]=G(U[nt],U[D],U[Lt]);let st=[],pt,zt=et.concat();for(let nt=0,ct=I.length;nt<ct;nt++){let D=I[nt];pt=[];for(let Lt=0,rt=D.length,bt=rt-1,ft=Lt+1;Lt<rt;Lt++,bt++,ft++)bt===rt&&(bt=0),ft===rt&&(ft=0),pt[Lt]=G(D[Lt],D[bt],D[ft]);st.push(pt),zt=zt.concat(pt)}for(let nt=0;nt<g;nt++){let ct=nt/g,D=d*Math.cos(ct*Math.PI/2),Lt=p*Math.sin(ct*Math.PI/2)+x;for(let rt=0,bt=U.length;rt<bt;rt++){let ft=H(U[rt],et[rt],Lt);ut(ft.x,ft.y,-D)}for(let rt=0,bt=I.length;rt<bt;rt++){let ft=I[rt];pt=st[rt];for(let kt=0,vt=ft.length;kt<vt;kt++){let A=H(ft[kt],pt[kt],Lt);ut(A.x,A.y,-D)}}}let he=p+x;for(let nt=0;nt<L;nt++){let ct=f?H(M[nt],zt[nt],he):M[nt];y?(w.copy(C.normals[0]).multiplyScalar(ct.x),E.copy(C.binormals[0]).multiplyScalar(ct.y),R.copy(_[0]).add(w).add(E),ut(R.x,R.y,R.z)):ut(ct.x,ct.y,0)}for(let nt=1;nt<=h;nt++)for(let ct=0;ct<L;ct++){let D=f?H(M[ct],zt[ct],he):M[ct];y?(w.copy(C.normals[nt]).multiplyScalar(D.x),E.copy(C.binormals[nt]).multiplyScalar(D.y),R.copy(_[nt]).add(w).add(E),ut(R.x,R.y,R.z)):ut(D.x,D.y,u/h*nt)}for(let nt=g-1;nt>=0;nt--){let ct=nt/g,D=d*Math.cos(ct*Math.PI/2),Lt=p*Math.sin(ct*Math.PI/2)+x;for(let rt=0,bt=U.length;rt<bt;rt++){let ft=H(U[rt],et[rt],Lt);ut(ft.x,ft.y,u+D)}for(let rt=0,bt=I.length;rt<bt;rt++){let ft=I[rt];pt=st[rt];for(let kt=0,vt=ft.length;kt<vt;kt++){let A=H(ft[kt],pt[kt],Lt);y?ut(A.x,A.y+_[h-1].y,_[h-1].x+D):ut(A.x,A.y,u+D)}}}K(),lt();function K(){let nt=s.length/3;if(f){let ct=0,D=L*ct;for(let Lt=0;Lt<W;Lt++){let rt=N[Lt];Ft(rt[2]+D,rt[1]+D,rt[0]+D)}ct=h+g*2,D=L*ct;for(let Lt=0;Lt<W;Lt++){let rt=N[Lt];Ft(rt[0]+D,rt[1]+D,rt[2]+D)}}else{for(let ct=0;ct<W;ct++){let D=N[ct];Ft(D[2],D[1],D[0])}for(let ct=0;ct<W;ct++){let D=N[ct];Ft(D[0]+L*h,D[1]+L*h,D[2]+L*h)}}i.addGroup(nt,s.length/3-nt,0)}function lt(){let nt=s.length/3,ct=0;At(U,ct),ct+=U.length;for(let D=0,Lt=I.length;D<Lt;D++){let rt=I[D];At(rt,ct),ct+=rt.length}i.addGroup(nt,s.length/3-nt,1)}function At(nt,ct){let D=nt.length;for(;--D>=0;){let Lt=D,rt=D-1;rt<0&&(rt=nt.length-1);for(let bt=0,ft=h+g*2;bt<ft;bt++){let kt=L*bt,vt=L*(bt+1),A=ct+Lt+kt,S=ct+rt+kt,V=ct+rt+vt,j=ct+Lt+vt;Wt(A,S,V,j)}}}function ut(nt,ct,D){c.push(nt),c.push(ct),c.push(D)}function Ft(nt,ct,D){Ht(nt),Ht(ct),Ht(D);let Lt=s.length/3,rt=v.generateTopUV(i,s,Lt-3,Lt-2,Lt-1);re(rt[0]),re(rt[1]),re(rt[2])}function Wt(nt,ct,D,Lt){Ht(nt),Ht(ct),Ht(Lt),Ht(ct),Ht(D),Ht(Lt);let rt=s.length/3,bt=v.generateSideWallUV(i,s,rt-6,rt-3,rt-2,rt-1);re(bt[0]),re(bt[1]),re(bt[3]),re(bt[1]),re(bt[2]),re(bt[3])}function Ht(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function re(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ac[s.type]().fromJSON(s)),new n(i,t.options)}},Gv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(f,1-p),new ot(x,1-m)]:[new ot(a,1-c),new ot(h,1-u),new ot(d,1-p),new ot(g,1-m)]}};function Vv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qe=class n extends Lo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Bi=class n extends Lo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Pc=class n extends Ie{constructor(t=new Us([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;os.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];os.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=os.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],_=v[0]+u,y=v[1]+u,C=v[2]+u;i.push(_,y,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Wv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var hs=class n extends Ie{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=0;m===0&&o===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+y,1-_),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],C=h[m+1][v],E=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,E),(m!==i-1||c<Math.PI)&&d.push(y,C,E)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vn=class n extends Ie{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=i;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,v=(s+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Dc=class n extends Ie{constructor(t=1,e=.4,i=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:r,q:o},i=Math.floor(i),s=Math.floor(s);let a=[],c=[],l=[],h=[],u=new P,f=new P,d=new P,p=new P,x=new P,g=new P,m=new P;for(let _=0;_<=i;++_){let y=_/i*r*Math.PI*2;v(y,r,o,t,d),v(y+.01,r,o,t,p),g.subVectors(p,d),m.addVectors(p,d),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let C=0;C<=s;++C){let E=C/s*Math.PI*2,w=-e*Math.cos(E),R=e*Math.sin(E);u.x=d.x+(w*m.x+R*x.x),u.y=d.y+(w*m.y+R*x.y),u.z=d.z+(w*m.z+R*x.z),c.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(_/i),h.push(C/s)}}for(let _=1;_<=i;_++)for(let y=1;y<=s;y++){let C=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),w=(s+1)*_+y,R=(s+1)*(_-1)+y;a.push(C,E,R),a.push(E,w,R)}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2));function v(_,y,C,E,w){let R=Math.cos(_),b=Math.sin(_),M=C/y*_,I=Math.cos(M);w.x=E*(2+I)*.5*R,w.y=E*(2+I)*b*.5,w.z=E*Math.sin(M)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Os=class n extends Ie{constructor(t=new wc(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,c=new P,l=new ot,h=new P,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),v(),m()}function g(_){h=t.getPointAt(_/e,h);let y=o.normals[_],C=o.binormals[_];for(let E=0;E<=s;E++){let w=E/s*Math.PI*2,R=Math.sin(w),b=-Math.cos(w);c.x=b*y.x+R*C.x,c.y=b*y.y+R*C.y,c.z=b*y.z+R*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let C=(s+1)*(_-1)+(y-1),E=(s+1)*_+(y-1),w=(s+1)*_+y,R=(s+1)*(_-1)+y;p.push(C,E,R),p.push(E,w,R)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var zi=class extends si{static get type(){return"MeshToonMaterial"}constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Ut(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fs=class extends si{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ya(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Xv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Dr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hu=class extends Dr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zf,endingEnd:zf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hf:r=t,a=2*e-i;break;case Gf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Hf:o=t,c=2*i-e;break;case Gf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let C=0;C!==a;++C)r[C]=m*o[h+C]+v*o[l+C]+_*o[c+C]+y*o[u+C];return r}},uu=class extends Dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},fu=class extends Dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ya(e,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ya(t.times,Array),values:Ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ec:e=this.InterpolantFactoryMethodDiscrete;break;case Fh:e=this.InterpolantFactoryMethodLinear;break;case gl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ec;case this.InterpolantFactoryMethodLinear:return Fh;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Xv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Fh;var ks=class extends oi{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=ec;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends oi{};du.prototype.ValueTypeName="color";var pu=class extends oi{};pu.prototype.ValueTypeName="number";var mu=class extends Dr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ii.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lc=class extends oi{InterpolantFactoryMethodLinear(t){return new mu(this.times,this.values,this.getValueSize(),t)}};Lc.prototype.ValueTypeName="quaternion";Lc.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends oi{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ec;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends oi{};gu.prototype.ValueTypeName="vector";var xu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},qv=new xu,yu=class{constructor(t){this.manager=t!==void 0?t:qv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ko=class extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Uc=class extends ko{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Jl=new ae,Zd=new P,Jd=new P,Nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),Jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jd),e.updateMatrixWorld(),Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Kd=new ae,go=new P,Kl=new P,_u=class extends Nc{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),go.setFromMatrixPosition(t.matrixWorld),i.position.copy(go),Kl.copy(i.position),Kl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Kl),i.updateMatrixWorld(),s.makeTranslation(-go.x,-go.y,-go.z),Kd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd)}},Bo=class extends ko{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vu=class extends Nc{constructor(){super(new hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oc=class extends ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Uu="\\[\\]\\.:\\/",$v=new RegExp("["+Uu+"]","g"),Nu="[^"+Uu+"]",Yv="[^"+Uu.replace("\\.","")+"]",Zv=/((?:WC+[\/:])*)/.source.replace("WC",Nu),Jv=/(WCOD+)?/.source.replace("WCOD",Yv),Kv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),jv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),Qv=new RegExp("^"+Zv+Jv+Kv+jv+"$"),t1=["material","materials","bones","map"],Mu=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($v,"")}static parseTrackName(t){let e=Qv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);t1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Mu;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FM=new Float32Array(1);var jd=new ae,Fc=class{constructor(t,e,i=0,s=1/0){this.ray=new Rr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(t,e=!0,i=[]){return bu(t,this,i,e),i.sort(Qd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)bu(t[s],this,i,e);return i.sort(Qd),i}};function Qd(n,t){return n.distance-t.distance}function bu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)bu(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Su);function Gc(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ie,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=wp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=wp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function wp(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ke(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Rt=n=>document.querySelector(n),de=(n,t,e)=>Math.max(t,Math.min(e,n)),Sn=(n,t,e)=>n+(t-n)*e,ke=n=>n[Math.floor(Math.random()*n.length)];function oa(n){return function(){n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Qt(n,t,e,i){let s=Math.imul(n|0,374761393)+Math.imul(t|0,668265263)+Math.imul(e|0,1274126177)+Math.imul(i|0,982451653)|0;return s=Math.imul(s^s>>>13,1274126177),s^=s>>>16,(s>>>0)/4294967296}function Hr(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=n-i,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Qt(i,0,s,e),h=Qt(i+1,0,s,e),u=Qt(i,0,s+1,e),f=Qt(i+1,0,s+1,e);return Sn(Sn(l,h,a),Sn(u,f,a),c)}function Nr(n,t,e,i){let s=Math.floor(n),r=Math.floor(t),o=Math.floor(e),a=n-s,c=t-r,l=e-o,h=a*a*(3-2*a),u=c*c*(3-2*c),f=l*l*(3-2*l),d=(p,x,g)=>Qt(s+p,r+x,o+g,i);return Sn(Sn(Sn(d(0,0,0),d(1,0,0),h),Sn(d(0,1,0),d(1,1,0),h),u),Sn(Sn(d(0,0,1),d(1,0,1),h),Sn(d(0,1,1),d(1,1,1),h),u),f)}var Wi=(n=new Date)=>`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`,kp=()=>{let n=new Date;return n.setDate(n.getDate()-1),Wi(n)},$e=n=>String(n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Gt=96,Jn=48,ce=96,qn=16,Ko=Gt/qn,jo=ce/qn,n1=30,Tp=10.5,i1=5.4,s1=6.5,r1=40,o1=480,Oe={x:48,z:48,h:20},lf="mischief-save-v2-3d",Nn=2822983,$={AIR:0,GRASS:1,DIRT:2,STONE:3,STEM:4,CAP:5,SOCK:6,GLITTER:7,PLANK:8,CHEESE:9,BEDROCK:10,CAPB:11,BRICK:12,LAMP:13,GOO:14,DECO:15,CANDY:16},On={[$.GRASS]:{name:"Fizzgrass",hard:.35,drop:"dirt",c:14256814,top:9365160},[$.DIRT]:{name:"Pudding Dirt",hard:.3,drop:"dirt",c:14256814},[$.STONE]:{name:"Jellystone",hard:.8,drop:"stone",c:7324378},[$.GOO]:{name:"Grumblerock",hard:1,drop:"goo",c:5911712},[$.STEM]:{name:"Mushroom Stem",hard:.5,drop:"wood",c:16050902},[$.CAP]:{name:"Spotted Cap",hard:.3,drop:"cap",c:15221855},[$.CAPB]:{name:"Ghoul Cap",hard:.3,drop:"capb",c:9071615},[$.SOCK]:{name:"Fossil Sock Ore",hard:1.1,drop:"sock",c:7324378},[$.GLITTER]:{name:"Glitter Vein",hard:1.4,drop:"glitter",c:4862576},[$.PLANK]:{name:"Wonky Plank",hard:.45,drop:"plank",c:13208410},[$.CHEESE]:{name:"Cloud Cheese",hard:.35,drop:"cheese",c:16769162},[$.BEDROCK]:{name:"The Floor of Everything",hard:1/0,drop:null,c:2822983},[$.BRICK]:{name:"Candy Brick",hard:.7,drop:"brick",c:16752591},[$.LAMP]:{name:"Glow Jar",hard:.2,drop:"lamp",c:16762977},[$.DECO]:{name:"Odd Sprout",hard:.05,drop:null,c:9365160},[$.CANDY]:{name:"Lollipop Candy",hard:.5,drop:"brick",c:16740277}},hi=[{id:"snack",name:"Snack",icon:"\u{1F369}",color:"#ffb83f",decay:100/420},{id:"snooze",name:"Snooze",icon:"\u{1F4A4}",color:"#8fa8ff",decay:100/600},{id:"giggle",name:"Giggles",icon:"\u{1F602}",color:"#ff5fb7",decay:100/360},{id:"bubbles",name:"Bubbles",icon:"\u{1FAE7}",color:"#34d0ff",decay:100/540},{id:"weird",name:"Weirdness",icon:"\u{1F300}",color:"#9b5bff",decay:100/400}],Fe={board:{name:"Quest Board",icon:"\u{1F4DC}",w:2,h:3,d:1,action:"tasks",desc:"Opens the Quest Scroll. A small bat lives on top. It is supportive."},desk:{name:"Focus Desk",icon:"\u{1FAD6}",w:2,h:2,d:1,action:"focus",desc:"Opens the Brain Kettle."},bed:{name:"Cozy Noodle Coffin",icon:"\u26B0\uFE0F",w:3,h:1,d:2,need:"snooze",desc:"Restores Snooze. Lined with warm noodles. Very restful. Slightly ominous."},fridge:{name:"Toaster Fridge",icon:"\u{1F35E}",w:1,h:2,d:1,need:"snack",desc:"Restores Snack. It has teeth. It's fine."},tv:{name:"Giggle Box",icon:"\u{1F4FA}",w:2,h:2,d:1,need:"giggle",desc:"Restores Giggles. It laughs at you, then with you."},tub:{name:"Bubble Tub",icon:"\u{1F6C1}",w:3,h:1,d:2,need:"bubbles",desc:"Restores Bubbles. The rubber duck is watching. Supportively."},weirdo:{name:"Weird-o-tron",icon:"\u{1F300}",w:2,h:3,d:1,need:"weird",desc:"Restores Weirdness. Do not stare into the knot. Okay, maybe once."},disco:{name:"Disco Toadstool",icon:"\u{1F344}",w:1,h:2,d:1,action:"decor",desc:"Pure vibes. Glows, spins, blinks."}},sn={pick:{name:"Wiggle Pick",kind:"tool",icon:"\u26CF\uFE0F"},dirt:{name:"Pudding Dirt",kind:"block",block:$.DIRT},stone:{name:"Jellystone",kind:"block",block:$.STONE},goo:{name:"Grumblerock",kind:"block",block:$.GOO},wood:{name:"Mushroom Stem",kind:"block",block:$.STEM},cap:{name:"Spotted Cap",kind:"block",block:$.CAP},capb:{name:"Ghoul Cap",kind:"block",block:$.CAPB},plank:{name:"Wonky Plank",kind:"block",block:$.PLANK},brick:{name:"Candy Brick",kind:"block",block:$.BRICK},cheese:{name:"Cloud Cheese",kind:"block",block:$.CHEESE},lamp:{name:"Glow Jar",kind:"block",block:$.LAMP},sock:{name:"Fossil Sock",kind:"mat",icon:"\u{1F9E6}"},glitter:{name:"Raw Glitter",kind:"mat",icon:"\u2728"},bun:{name:"Spicy Cloud Bun",kind:"food",icon:"\u{1F96F}",need:"snack",amt:35},joke:{name:"Joke Book (Haunted)",kind:"food",icon:"\u{1F4D5}",need:"giggle",amt:35},soap:{name:"Soap Comet",kind:"food",icon:"\u2604\uFE0F",need:"bubbles",amt:35},pickle:{name:"Strange Pickle",kind:"food",icon:"\u{1F952}",need:"weird",amt:35},nap:{name:"Pocket Nap",kind:"food",icon:"\u{1F319}",need:"snooze",amt:35}};for(let n in Fe)sn["f_"+n]={name:Fe[n].name,kind:"furn",furn:n,icon:Fe[n].icon};var Bp=[{out:"plank",n:4,cost:{wood:1},coins:0,lvl:1,desc:"Squash a mushroom stem flat. It doesn't mind. It doesn't feel things. Probably."},{out:"brick",n:2,cost:{stone:2},coins:0,lvl:1,desc:"Boil jellystone in syrup until it gives up."},{out:"lamp",n:2,cost:{glitter:1,plank:1},coins:0,lvl:1,desc:"A jar with a tiny face. It glows when it's happy, which is always, which is suspicious."},{out:"bun",n:1,cost:{},coins:6,lvl:1,desc:"+35 Snack. Spicy. Cloudy. Bun."},{out:"joke",n:1,cost:{},coins:7,lvl:1,desc:"+35 Giggles. The jokes tell themselves. Out loud. At 3am."},{out:"soap",n:1,cost:{},coins:6,lvl:1,desc:"+35 Bubbles. Scrubs you at orbital velocity."},{out:"nap",n:1,cost:{},coins:8,lvl:1,desc:"+35 Snooze. A nap, folded up small."},{out:"pickle",n:1,cost:{sock:1},coins:5,lvl:1,desc:"+35 Weirdness. It hums. It knows."},{out:"f_desk",n:1,cost:{plank:6},coins:15,lvl:1,desc:Fe.desk.desc},{out:"f_board",n:1,cost:{plank:4},coins:10,lvl:1,desc:Fe.board.desc},{out:"f_bed",n:1,cost:{plank:6},coins:25,lvl:1,desc:Fe.bed.desc},{out:"f_fridge",n:1,cost:{brick:4},coins:25,lvl:1,desc:Fe.fridge.desc},{out:"f_tv",n:1,cost:{plank:4,glitter:2},coins:40,lvl:2,desc:Fe.tv.desc},{out:"f_tub",n:1,cost:{brick:4,sock:3},coins:35,lvl:2,desc:Fe.tub.desc},{out:"f_weirdo",n:1,cost:{glitter:4,sock:3},coins:60,lvl:3,desc:Fe.weirdo.desc},{out:"f_disco",n:1,cost:{cap:2,glitter:1},coins:20,lvl:2,desc:Fe.disco.desc}],qr=[["\u{1FAD9}","A Jar of Tuesday"],["\u{1F944}","Left-Handed Spoon"],["\u{1FAA8}","Whispering Pebble"],["\u26A1","Pocket Thunder"],["\u{1F39F}\uFE0F","Moon Parking Ticket"],["\u{1F952}","Philosophical Pickle"],["\u{1F464}","Spare Shadow"],["\u{1F518}","Nostalgic Button"],["\u{1F9C0}","Cheese That Knows Your Name"],["\u{1F3BB}","Violin With Stage Fright"],["\u{1FAB6}","Feather of Mild Inconvenience"],["\u{1F9F2}","Magnet for Compliments"],["\u{1F441}\uFE0F","Spare Eyeball (Friendly)"],["\u{1F5DD}\uFE0F","Key to a Door You Imagined"],["\u{1F9E4}","Single Glove of Destiny"],["\u{1F302}","Umbrella For Indoor Rain"],["\u{1F9B7}","Tooth Fairy Receipt"],["\u{1F388}","Balloon Full of Yesterday"],["\u{1F4CE}","Ambitious Paperclip"],["\u{1F41A}","Shell That Plays Elevator Music"],["\u{1F570}\uFE0F","Clock That Runs on Gossip"],["\u{1F9C3}","Juice Box of Pure Vibes"],["\u{1FA80}","Yo-Yo That Comes Back Changed"],["\u{1F56F}\uFE0F","Candle That Lights Itself (Rudely)"]],Xo=[{id:"claw",name:"Crystal Claw",color:"#5ff6ff",blurb:"digging & loot"},{id:"moth",name:"Moth Soul",color:"#ff6fd8",blurb:"hops, glides & sight"},{id:"rot",name:"Cozy Rot",color:"#7bffb2",blurb:"needs, coins & friends"}],Qo=[{id:"sharp",br:0,col:0,tier:0,ic:"\u26CF\uFE0F",name:"Sharp Wiggle",max:3,cost:1,req:[],desc:n=>`Dig ${20*n}% faster.`,look:"The Wiggle Pick wiggles with intent."},{id:"lucky",br:0,col:-1,tier:1,ic:"\u{1F340}",name:"Lucky Crumbs",max:2,cost:1,req:["sharp"],desc:n=>`${15*n}% chance a dug block drops a bonus copy.`,look:"A faint smell of four-leaf clover."},{id:"arms",br:0,col:1,tier:1,ic:"\u{1F4AA}",name:"Noodle Arms",max:1,cost:1,req:["sharp"],desc:()=>"Reach 2 blocks further.",look:"Your arms get long and bendy."},{id:"spikes",br:0,col:-1,tier:2,ic:"\u{1F48E}",name:"Crystal Spine",max:1,cost:1,req:["lucky"],desc:()=>"Fossil Socks and Raw Glitter drop double. Glitter veins hide oddities 3\xD7 as often.",look:"Glowing crystals sprout along your back."},{id:"tremor",br:0,col:0,tier:3,ic:"\u{1F30B}",name:"Tremor Hiccup",max:1,cost:2,req:["arms","spikes"],desc:()=>"Every 4th block you break, you hiccup a shockwave that breaks up to 6 natural blocks around it.",look:"Three pebbles orbit you, waiting."},{id:"bouncy",br:1,col:0,tier:0,ic:"\u{1F998}",name:"Bouncy Bones",max:2,cost:1,req:[],desc:n=>`Walk ${8*n}% faster and jump a little higher.`,look:"Springs where your ankles used to be."},{id:"double",br:1,col:-1,tier:1,ic:"\u2934\uFE0F",name:"Double Hop",max:1,cost:1,req:["bouncy"],desc:()=>"Press Space again in mid-air to hop off nothing.",look:"A puff of glitter under every second hop."},{id:"scurry",br:1,col:1,tier:1,ic:"\u{1F4A8}",name:"Scurry Legs",max:1,cost:1,req:["bouncy"],desc:()=>"Hold Shift while walking to scurry 60% faster.",look:"Little dust clouds when you scurry."},{id:"wings",br:1,col:-1,tier:2,ic:"\u{1F98B}",name:"Moth Wings",max:1,cost:1,req:["double"],desc:()=>"Hold Space while falling to glide.",look:"Dusty moth wings, with eyes on them."},{id:"third",br:1,col:0,tier:3,ic:"\u{1F441}\uFE0F",name:"Third Eye",max:1,cost:2,req:["wings","scurry"],desc:()=>"See in the dark, and sense buried socks and glitter through the ground nearby.",look:"A third eye opens on your forehead."},{id:"snug",br:2,col:0,tier:0,ic:"\u{1F6CC}",name:"Snug Bones",max:3,cost:1,req:[],desc:n=>`Needs drain ${10*n}% slower.`,look:"You feel like a warm sock."},{id:"whisper",br:2,col:-1,tier:1,ic:"\u{1FA91}",name:"Furniture Whisperer",max:2,cost:1,req:["snug"],desc:n=>`Furniture refills needs ${30*n}% faster.`,look:"Chairs sigh happily when you sit."},{id:"haggle",br:2,col:1,tier:1,ic:"\u{1F9D0}",name:"Haggle Goblin",max:2,cost:1,req:["snug"],desc:n=>`Workshop coin prices ${15*n}% lower.`,look:"A gold monocle over your button eye."},{id:"charm",br:2,col:-1,tier:2,ic:"\u{1F48C}",name:"Critter Charm",max:1,cost:1,req:["whisper"],desc:()=>"Critters ask for favors twice as often and pay 50% more.",look:"A tiny heart floats above your hat."},{id:"grin",br:2,col:0,tier:3,ic:"\u{1F601}",name:"Golden Grin",max:1,cost:2,req:["charm","haggle"],desc:()=>"Your mood bonus never drops below \xD71.00, and real-life tasks pay 25% more.",look:"Your fang turns to gold."}],$o=Object.fromEntries(Qo.map(n=>[n.id,n])),jc=[{id:"dig",ic:"\u{1FAB1}",text:"The worms are nervous today.",fx:"Dig 25% faster today."},{id:"coin",ic:"\u{1FA99}",text:"Coins smell like you today.",fx:"Real-life tasks pay 15% more today."},{id:"snug",ic:"\u{1F9E6}",text:"Your bones are extra snug today.",fx:"Needs drain 25% slower today."},{id:"hop",ic:"\u{1F319}",text:"The ground is bouncy today.",fx:"You jump higher today."},{id:"luck",ic:"\u{1F340}",text:"Crumbs are falling upward today.",fx:"+20% bonus-drop chance today."}],Se,ds,aa,Gi,Vi={},mn=null,hf=0,kr=0,Z,yi=[],ps=[],ta=[],nn={},ui=0,qs=0,kn=1,ee={},$n={},Fn=[],Xi=[],li=[],en={tasksDone:0,focusDone:0,focusMinutes:0,today:Wi(),doneToday:0},Ye=null,Yn=.32,Jr=1,vn=0,Qe=[],Zs=!1,$c=!1,ie=null,Bn=!0,ca=!0,ea=0,Js=new Set,na=new Set,te=n=>Vi[n]||0,vi=n=>!!mn&&mn.day===Wi()&&mn.id===n,uf=()=>qr.filter(([,n])=>$n[n]).length;function Zu(){let n=0;for(let t of Qo)n+=te(t.id)*t.cost;return n}var a1=()=>kn+Math.floor(uf()/4),rl=()=>a1()-Zu(),Ju=n=>n.req.every(t=>te(t)>0),ia=n=>te(n.id)<n.max&&Ju(n)&&rl()>=n.cost,c1=()=>(1+.2*te("sharp"))*(vi("dig")?1.25:1),l1=()=>.15*te("lucky")+(vi("luck")?.2:0),zp=()=>s1+2*te("arms"),h1=()=>1+.08*te("bouncy"),Ap=()=>1+.05*te("bouncy")+(vi("hop")?.08:0),u1=()=>(1-.1*te("snug"))*(vi("snug")?.75:1),f1=()=>1+.3*te("whisper"),Ku=n=>Math.ceil(n.coins*(1-.15*te("haggle"))),ms=Rt("#game"),la=new dc({canvas:ms,antialias:!0});la.setPixelRatio(Math.min(window.devicePixelRatio||1,2));la.outputColorSpace=hn;var _e=new mc;_e.fog=new pc(16767468,34,125);var pn=new fn(55,1,.1,1400),Yo=1,Zo=1;function Hp(){Yo=window.innerWidth,Zo=window.innerHeight,la.setSize(Yo,Zo,!1),pn.aspect=Yo/Zo,pn.updateProjectionMatrix()}window.addEventListener("resize",Hp);Hp();var Yc=new Uc(12166911,6966412,1.6);_e.add(Yc);var Gr=new Oc(16773856,1.8);_e.add(Gr);_e.add(Gr.target);var ju=new Bo(16764810,0,9,1.7);_e.add(ju);var d1=Array.from({length:4},()=>{let n=new Bo(16762977,0,12,1.5);return _e.add(n),n}),qi=new Ao(new Uint8Array([70,160,255]),3,1,Ho);qi.minFilter=qi.magFilter=_n;qi.needsUpdate=!0;var Ou=new Map;function J(n,t){let e=n+(t?JSON.stringify(t):"");return Ou.has(e)||Ou.set(e,new zi({color:n,gradientMap:qi,...t||{}})),Ou.get(e)}var Fu=new Map;function Ee(n,t){let e=n+(t?JSON.stringify(t):"");return Fu.has(e)||Fu.set(e,new De({color:n,...t||{}})),Fu.get(e)}var Vr=new De({color:Nn,side:Je}),p1=new Ln({uniforms:{t:{value:.03},color:{value:new Ut(Nn)}},vertexShader:"uniform float t; void main(){ vec3 p = position + normal * t; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }",fragmentShader:`uniform vec3 color; void main(){ gl_FragColor = vec4(color, 1.0);
#include <colorspace_fragment>
}`,side:Je});function Kr(n,t=.035){let e=[];n.traverse(i=>{i.isMesh&&!i.userData.noOutline&&!i.userData.isOutline&&e.push(i)});for(let i of e){let s=i.geometry,r=s.parameters||{},o;if(s.type==="BoxGeometry")o=new ge(s,Vr),o.scale.set(1+2*t/r.width,1+2*t/r.height,1+2*t/r.depth);else if(s.type==="SphereGeometry")o=new ge(s,Vr),o.scale.setScalar(1+t/r.radius);else if(s.type==="CylinderGeometry"||s.type==="ConeGeometry"){let a=r.radius??Math.max(r.radiusTop,r.radiusBottom);o=new ge(s,Vr),o.scale.set(1+t/Math.max(a,.01),1+2*t/r.height,1+t/Math.max(a,.01))}else r.radius!==void 0&&/hedron/.test(s.type)?(o=new ge(s,Vr),o.scale.setScalar(1+t/r.radius)):o=new ge(s,p1);o.userData.isOutline=!0,i.add(o)}return n}function F(n,t,e=0,i=0,s=0,r){let o=new ge(n,t);return o.position.set(e,i,s),r&&r.add(o),o}var m1=0,ye=(n,t,e)=>{let i=new Ve(n,t,e),s=oa(24301+m1++*7919),r=i.attributes.position,o={},a=[(s()-.5)*Math.min(.1,t*.08),(s()-.5)*Math.min(.08,t*.06)],c=1-s()*.07;for(let l=0;l<r.count;l++){let h=r.getX(l),u=r.getY(l),f=r.getZ(l),d=(h>0)*4+(u>0)*2+(f>0),p=u>0,x=p?c:1;o[d]||(o[d]=[(s()-.5)*Math.min(.05,n*.08),(s()-.5)*Math.min(.05,t*.08),(s()-.5)*Math.min(.05,e*.08)]),r.setXYZ(l,h*x+o[d][0]+(p?a[0]:0),u+o[d][1],f*x+o[d][2]+(p?a[1]:0))}return i.computeVertexNormals(),i};function ff(n){let t=n.toNonIndexed();return t.type=n.type,t.parameters=n.parameters,t.computeVertexNormals(),n.dispose(),t}var Ot=(n,t=9,e=7)=>ff(new hs(n,Math.min(t,10),Math.min(e,7))),fe=(n,t,e,i=8)=>ff(new Do(n,t,e,Math.min(i,9))),tn=(n,t,e=7)=>ff(new Cc(n,t,Math.min(e,8)));function Ge(n=.1,t=7028640){let e=new Tt;F(Ot(n),J(16777215),0,0,0,e);let i=F(Ot(n*.58,10,7),J(t),0,0,n*.72,e);i.scale.z=.5,i.userData.noOutline=!0;let s=F(Ot(n*.32,8,6),Ee(1312799),0,0,n*.9,e);s.scale.z=.45,s.userData.noOutline=!0;let r=F(Ot(n*.12,6,4),Ee(16777215),n*.16,n*.16,n*1.02,e);return r.userData.noOutline=!0,e.userData.iris=i,e.userData.pupil=s,e}function Qu(n=.08){let t=new Tt,e=F(fe(n,n,.04,14),J(2822983),0,0,0,t);e.rotation.x=Math.PI/2;for(let[i,s]of[[-1,-1],[1,-1],[-1,1],[1,1]]){let r=F(Ot(n*.16,6,4),Ee(9071541),i*n*.32,s*n*.32,.025,t);r.userData.noOutline=!0}return t}function Zc(n,t,e,i,s,r,o=0){let a=new Tt;a.position.set(t,e,i),a.rotation.z=o,F(ye(s,.012,.012),Ee(Nn),0,0,0,a).userData.noOutline=!0;for(let c=0;c<r;c++){let l=F(ye(.012,.07,.012),Ee(Nn),-s/2+(c+.5)*s/r,0,0,a);l.rotation.z=.3,l.userData.noOutline=!0}return n.add(a),a}var le=(n,t,e)=>n+Gt*(e+ce*t),An=(n,t,e)=>n>=0&&n<Gt&&e>=0&&e<ce&&t>=0&&t<Jn;function Zn(n,t,e){return t<0?$.BEDROCK:An(n,t,e)?Se[le(n,t,e)]:$.AIR}function Un(n,t,e){let i=Zn(n,t,e);return i!==$.AIR&&i!==$.DECO}function df(n,t,e){if(n<0||n>=Gt||e<0||e>=ce||t<0)return!0;if(t>=Jn)return!1;let i=le(n,t,e),s=Se[i];return s!==$.AIR&&s!==$.DECO?!0:Js.has(i)}function pf(n,t){let e=Jn-1;for(;e>0&&!Un(n,e,t);)e--;ds[n+Gt*t]=e;let i=0,s=0;for(let r=Jn-1;r>=0;r--){s++;let o=s<=4?1:Math.max(.3,1-(s-4)*.07);aa[le(n,r,t)]=Math.min(255,Math.round(i*o*10)),Un(n,r,t)&&(i++,s=0)}}function g1(n){Gi=n;let t=oa(n);Se=new Uint8Array(Gt*Jn*ce),ds=new Int8Array(Gt*ce),aa=new Uint8Array(Gt*Jn*ce),ta=[];let e=new Int16Array(Gt*ce);for(let s=0;s<Gt;s++)for(let r=0;r<ce;r++){let a=13+(Hr(s/30,r/30,n)*.6+Hr(s/13,r/13,n+1)*.3+Hr(s/6,r/6,n+2)*.1)*17,c=Math.hypot(s-Oe.x,r-Oe.z);c<13&&(a=Sn(Oe.h,a,de((c-7)/6,0,1))),e[s+Gt*r]=Math.round(a)}for(let s=0;s<Gt;s++)for(let r=0;r<ce;r++){let o=e[s+Gt*r],a=3+Math.floor(Hr(s/7,r/7,n+9)*3);for(let c=0;c<=o;c++){let l=o-c,h;if(c===0?h=$.BEDROCK:l===0?h=$.GRASS:l<a?h=$.DIRT:h=l>11+Nr(s/8,c/8,r/8,n+6)*5?$.GOO:$.STONE,c>0&&l>2){let u=Nr(s/12,c/9,r/12,n+11),f=Nr(s/12,c/9,r/12,n+12),d=Math.abs(u-.5)<.06&&Math.abs(f-.5)<.06,p=l>6&&Nr(s/9,c/7,r/9,n+13)>.74,x=Math.hypot(s-Oe.x,r-Oe.z)<9&&l<6;(d||p)&&!x&&(h=$.AIR)}(h===$.STONE||h===$.GOO)&&(l>4&&Nr(s/2.6,c/2.6,r/2.6,n+4)>.8?h=$.SOCK:l>9&&Nr(s/2.4,c/2.4,r/2.4,n+5)>.82&&(h=$.GLITTER)),Se[le(s,c,r)]=h}}let i=[];for(let s=0;s<900&&i.length<30;s++){let r=4+Math.floor(t()*(Gt-8)),o=4+Math.floor(t()*(ce-8));if(Math.hypot(r-Oe.x,o-Oe.z)<11||i.some(d=>Math.hypot(d[0]-r,d[1]-o)<7))continue;let a=e[r+Gt*o];if(Zn(r,a,o)!==$.GRASS)continue;if(i.push([r,o]),t()<.18){let d=4+Math.floor(t()*3);for(let x=a+1;x<=a+d;x++)Se[le(r,x,o)]=$.STEM;let p=a+d+2;for(let x=-2;x<=2;x++)for(let g=-2;g<=2;g++)for(let m=-2;m<=2;m++)x*x+g*g+m*m<=5&&An(r+x,p+g,o+m)&&(Se[le(r+x,p+g,o+m)]=$.CANDY);continue}let c=t()<.35,l=(c?7:4)+Math.floor(t()*3);for(let d=a+1;d<=a+l;d++)Se[le(r,d,o)]=$.STEM;let h=t()<.55?$.CAP:$.CAPB,u=c?3:2,f=a+l+1;for(let d=0;d<=u;d++){let p=u-d+(d===0?.5:0);for(let x=-u;x<=u;x++)for(let g=-u;g<=u;g++)x*x+g*g<=p*p+.6&&An(r+x,f+d,o+g)&&(Se[le(r+x,f+d,o+g)]=h)}if(t()<.75){let[d,p]=ke([[1,0],[-1,0],[0,1],[0,-1]]);ta.push({x:r+d*u,y:f,z:o+p*u,nx:d,nz:p,big:c})}}for(let s=1;s<Gt-1;s++)for(let r=1;r<ce-1;r++){let o=e[s+Gt*r];Zn(s,o,r)!==$.GRASS||Zn(s,o+1,r)!==$.AIR||Math.hypot(s-Oe.x,r-Oe.z)<5||Qt(s,0,r,n+21)<.11&&(Se[le(s,o+1,r)]=$.DECO)}for(let s=1;s<Gt-1;s++)for(let r=1;r<ce-1;r++){let o=e[s+Gt*r];for(let a=1;a<o-4;a++){let c=Se[le(s,a,r)];c!==$.STONE&&c!==$.GOO&&c!==$.DIRT||Se[le(s,a+1,r)]===$.AIR&&Qt(s,a,r,n+22)<.07&&(Se[le(s,a+1,r)]=$.DECO)}}for(let s=0;s<7;s++){let r=10+Math.floor(t()*(Gt-20)),o=10+Math.floor(t()*(ce-20)),a=36+Math.floor(t()*5),c=3+t()*2.5,l=3+t()*2.5,h=1.6+t();for(let u=-6;u<=6;u++)for(let f=-6;f<=6;f++)for(let d=-4;d<=1;d++)u*u/(c*c)+f*f/(l*l)+d*d/(h*h)*(d>0?4:1)<=1&&An(r+u,a+d,o+f)&&(Se[le(r+u,a+d,o+f)]=$.CHEESE);An(r,a+1,o)&&(Se[le(r,a+1,o)]=$.LAMP)}for(let s=0;s<Gt;s++)for(let r=0;r<ce;r++)pf(s,r)}var mf=[{d:[-1,0,0],r:[[0,1,0],[0,0,0],[0,0,1],[0,1,1]],a:0,t1:2,t2:1,shade:.8},{d:[1,0,0],r:[[1,1,1],[1,0,1],[1,0,0],[1,1,0]],a:0,t1:2,t2:1,shade:.8},{d:[0,-1,0],r:[[1,0,1],[0,0,1],[0,0,0],[1,0,0]],a:1,t1:0,t2:2,shade:.55},{d:[0,1,0],r:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],a:1,t1:0,t2:2,shade:1},{d:[0,0,-1],r:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],a:2,t1:0,t2:1,shade:.7},{d:[0,0,1],r:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],a:2,t1:0,t2:1,shade:.9}],Or=[.55,.72,.86,1],ku={};function Ue(n){if(!ku[n]){let t=new Ut(n);ku[n]=[t.r,t.g,t.b]}return ku[n]}var Qc=class{constructor(){this.p=[],this.n=[],this.c=[]}vert(t,e,i){this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(i[0],i[1],i[2])}quad(t,e,i,s=0){let r=s?[1,2,3,1,3,0]:[0,1,2,0,2,3];for(let o of r)this.vert(t[o],e,i[o])}triN(t,e,i,s,r){let o=Vs(t,e,i);o[0]*s[0]+o[1]*s[1]+o[2]*s[2]<0&&([e,i]=[i,e]),this.vert(t,s,r),this.vert(e,s,r),this.vert(i,s,r)}gem(t,e,i,s,r,o,a,c,l,h){let u=(v,_)=>Array.from({length:l},(y,C)=>{let E=h+C/l*Math.PI*2,w=v/r;return[t+Math.cos(E)*_+o*w,e+v,i+Math.sin(E)*_+a*w]}),f=u(0,s*.62),d=u(r*.68,s),p=[t+o,e+r,i+a],x=[t+o*.4,e+r*.4,i+a*.4],g=Ue(c),m=(v,_,y)=>{let C=Vs(v,_,y),E=[(v[0]+_[0]+y[0])/3-x[0],(v[1]+_[1]+y[1])/3-x[1],(v[2]+_[2]+y[2])/3-x[2]];C[0]*E[0]+C[1]*E[1]+C[2]*E[2]<0&&([_,y]=[y,_],C=[-C[0],-C[1],-C[2]]);let w=.5+.55*Math.max(0,C[0]*.45+C[1]*.75+C[2]*.48),R=[Math.min(1,g[0]*w+.04),Math.min(1,g[1]*w+.04),Math.min(1,g[2]*w+.04)];this.vert(v,C,R),this.vert(_,C,R),this.vert(y,C,R)};for(let v=0;v<l;v++){let _=(v+1)%l;m(f[v],f[_],d[_]),m(f[v],d[_],d[v]),m(d[v],d[_],p)}}fface(t,e,i,s,r,o){let a=Vs(t,e,i),c=[(t[0]+e[0]+i[0])/3-s[0],(t[1]+e[1]+i[1])/3-s[1],(t[2]+e[2]+i[2])/3-s[2]];a[0]*c[0]+a[1]*c[1]+a[2]*c[2]<0&&([e,i]=[i,e],a=[-a[0],-a[1],-a[2]]);let l=r;if(o){let h=.5+.55*Math.max(0,a[0]*.45+a[1]*.75+a[2]*.48);l=[Math.min(1,r[0]*h+.04),Math.min(1,r[1]*h+.04),Math.min(1,r[2]*h+.04)]}this.vert(t,a,l),this.vert(e,a,l),this.vert(i,a,l)}stack(t,e,i,s,r=!1){let o=t.map(([a,c,l,h,u=0])=>Array.from({length:e},(f,d)=>{let p=i+u+d/e*Math.PI*2;return[a+Math.cos(p)*h,c,l+Math.sin(p)*h]}));for(let a=0;a+1<t.length;a++){let c=o[a],l=o[a+1],h=[(t[a][0]+t[a+1][0])/2,(t[a][1]+t[a+1][1])/2,(t[a][2]+t[a+1][2])/2];for(let u=0;u<e;u++){let f=(u+1)%e;t[a][3]>0&&this.fface(c[u],c[f],l[f],h,s,r),t[a+1][3]>0&&this.fface(c[u],l[f],l[u],h,s,r)}}for(let a of[0,t.length-1]){if(t[a][3]<=0)continue;let c=t[a],l=[c[0],c[1]+(a?-1:1),c[2]];for(let h=0;h<e;h++)this.fface([c[0],c[1],c[2]],o[a][h],o[a][(h+1)%e],l,s,r)}}ball(t,e,i,s,r,o=!1,a=1,c=0){this.stack([[t,e-s*a,i,0],[t,e-s*.42*a,i,s*.9],[t,e+s*.42*a,i,s*.9,Math.PI/5],[t,e+s*a,i,0]],5,c,r,o)}disc(t,e,i,s,r,o=0){let a=Math.abs(e[1])>.9?[1,0,0]:[0,1,0],c=Vs([0,0,0],e,a),l=Vs([0,0,0],c,e),h=Array.from({length:s},(f,d)=>{let p=o+d/s*Math.PI*2,x=Math.cos(p)*i,g=Math.sin(p)*i;return[t[0]+c[0]*x+l[0]*g,t[1]+c[1]*x+l[1]*g,t[2]+c[2]*x+l[2]*g]}),u=[t[0]-e[0],t[1]-e[1],t[2]-e[2]];for(let f=0;f<s;f++)this.fface(t,h[f],h[(f+1)%s],u,r,!1)}slab(t,e,i,s){let r=t.map(([f,d])=>i([f,d,e/2])),o=t.map(([f,d])=>i([f,d,-e/2])),a=0,c=0;for(let[f,d]of t)a+=f,c+=d;a/=t.length,c/=t.length;let l=i([a,c,0]),h=i([a,c,e/2]),u=i([a,c,-e/2]);for(let f=0;f<t.length;f++){let d=(f+1)%t.length;this.fface(h,r[f],r[d],l,s,!1),this.fface(u,o[f],o[d],l,s,!1),this.fface(r[f],r[d],o[d],l,s,!1),this.fface(r[f],o[d],o[f],l,s,!1)}}boxAt(t,e,i,s,r,o,a,c=!1){let l=s/2,h=r/2,u=o/2;for(let f of mf){let d=f.r.map(x=>[t+(x[0]?l:-l),e+(x[1]?h:-h),i+(x[2]?u:-u)]),p=c?a.map(x=>x*f.shade):a;this.quad(d,f.d,[p,p,p,p])}}geometry(){let t=new Ie;return t.setAttribute("position",new qt(this.p,3)),t.setAttribute("normal",new qt(this.n,3)),t.setAttribute("color",new qt(this.c,3)),t.computeBoundingSphere(),t}};function Vs(n,t,e){let i=[t[0]-n[0],t[1]-n[1],t[2]-n[2]],s=[e[0]-n[0],e[1]-n[1],e[2]-n[2]],r=[i[1]*s[2]-i[2]*s[1],i[2]*s[0]-i[0]*s[2],i[0]*s[1]-i[1]*s[0]],o=Math.hypot(r[0],r[1],r[2])||1;return[r[0]/o,r[1]/o,r[2]/o]}var Rp=.17,x1=.1;function Gp(n,t,e){return[n+(Qt(n,t,e,101)-.5)*2*Rp,t+(Qt(n,t,e,102)-.5)*2*x1,e+(Qt(n,t,e,103)-.5)*2*Rp]}for(let n of mf)n.uv=n.r.map(t=>[t[n.t1],t[n.t2]]);function y1(n,t){let e=[];for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],o=t(s),a=t(r);if(o>=0&&e.push(s),o>=0!=a>=0){let c=o/(o-a);e.push([s[0]+(r[0]-s[0])*c,s[1]+(r[1]-s[1])*c])}}return e}function _1(n,t,e,i,s,r,o,a,c,l=.01){let h=e.uv,u=i?1:0,f=i?3:2,d=h[u],p=h[f],x=m=>(p[0]-d[0])*(m[1]-d[1])-(p[1]-d[1])*(m[0]-d[0]),g=[[s,r],[o,r],[o,a],[s,a]];for(let m of i?[[1,2,3],[1,3,0]]:[[0,1,2],[0,2,3]]){let v=m.find(H=>H!==u&&H!==f),_=Math.sign(x(h[v])),y=y1(g,H=>x(H)*_);if(y.length<3)continue;let[C,E,w]=m.map(H=>h[H]),[R,b,M]=m.map(H=>t[H]),I=Vs(R,b,M);I[0]*e.d[0]+I[1]*e.d[1]+I[2]*e.d[2]<0&&(I=[-I[0],-I[1],-I[2]]);let z=(E[0]-C[0])*(w[1]-C[1])-(w[0]-C[0])*(E[1]-C[1]),N=H=>{let L=((H[0]-C[0])*(w[1]-C[1])-(w[0]-C[0])*(H[1]-C[1]))/z,W=((E[0]-C[0])*(H[1]-C[1])-(H[0]-C[0])*(E[1]-C[1]))/z,G=1-L-W;return[0,1,2].map(et=>R[et]*G+b[et]*L+M[et]*W+I[et]*l)},U=y.map(N);for(let H=1;H<U.length-1;H++)n.triN(U[0],U[H],U[H+1],I,c)}}var ol=[7208878,11633663,4187090],Bu=null,Cp=-1;function al(n,t){if(Cp!==Gi){Cp=Gi,Bu=new Uint8Array(Gt*ce);for(let e=0;e<Gt;e++)for(let i=0;i<ce;i++){let s=Hr(e/34,i/34,Gi+40)*.86+Hr(e/11,i/11,Gi+41)*.14;Bu[e+Gt*i]=s<.43?0:s<.57?1:2}}return Bu[de(n,0,Gt-1)+Gt*de(t,0,ce-1)]}function cl(n,t,e){if(n<0||n>=Gt||e<0||e>=ce||t>=Jn||t<0)return 1;let i=aa[le(n,t,e)];return i?de(1-i*.012,.2,.92):1}var dn=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],v1=new Fs({vertexColors:!0,flatShading:!0}),M1=new De({vertexColors:!0}),jr=[];for(let n=0;n<Ko;n++){jr[n]=[];for(let t=0;t<jo;t++)jr[n][t]={mesh:null,glow:null,dirty:!0}}var gf=new Uint8Array(32),$s=new Uint8Array(32);for(let n of[$.GRASS,$.DIRT,$.STONE,$.STEM,$.CAP,$.SOCK,$.GLITTER,$.CHEESE,$.BEDROCK,$.CAPB,$.GOO,$.CANDY])gf[n]=1;for(let n of[$.PLANK,$.BRICK,$.LAMP])$s[n]=1;function sa(n,t,e){return t<0?1:t>=Jn||n<0||n>=Gt||e<0||e>=ce?0:gf[Se[le(n,t,e)]]}function xf(n,t,e){return An(n,t,e)&&$s[Se[le(n,t,e)]]===1}var tf=new Map;function Vp(n,t,e){let i=n+2+128*(e+2+128*(t+2)),s=tf.get(i);return s||(s=Wp(n,t,e),tf.set(i,s)),s}function Wp(n,t,e){let i=[],s=0;for(let l=0;l<8;l++){let h=sa(n+(l&1),t+(l>>1&1),e+(l>>2));i.push(h),s+=h}let r=0,o=0,a=0,c=0;for(let l=0;l<2;l++)for(let h=0;h<2;h++)i[0|l<<1|h<<2]!==i[1|l<<1|h<<2]&&(r+=n+1,o+=t+l+.5,a+=e+h+.5,c++),i[l|0|h<<2]!==i[l|2|h<<2]&&(r+=n+l+.5,o+=t+1,a+=e+h+.5,c++),i[l|h<<1]!==i[l|h<<1|4]&&(r+=n+l+.5,o+=t+h+.5,a+=e+1,c++);return c||(r=n+1,o=t+1,a=e+1,c=1),[r/c+(Qt(n,t,e,201)-.5)*.26,o/c+(Qt(n,t,e,202)-.5)*.16,a/c+(Qt(n,t,e,203)-.5)*.26,s]}var Vc={h:0,gx:0,gz:0};function Xp(n,t,e){let i=Math.round(e)-1,s=!1;for(let[f,d]of[[0,0],[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]]){let p=Math.floor(n+f),x=Math.floor(t+d);if(xf(p,i,x)||An(p,i,x)&&Js.has(le(p,i,x)))return null;sa(p,i,x)&&(s=!0)}if(!s)return null;let r=Math.floor(n),o=Math.floor(t),a=n-r,c=t-o,l=[];for(let[f,d]of[[0,0],[1,0],[0,1],[1,1]]){let p=e;for(let x=i+1;x>=i-1;x--){let g=Wp(r-1+f,x,o-1+d);if(g[3]>0&&g[3]<8){p=g[1];break}}l.push(p)}let h=l[0]+(l[1]-l[0])*a,u=l[2]+(l[3]-l[2])*a;return Vc.h=h+(u-h)*c,Vc.gx=(l[1]-l[0])*(1-c)+(l[3]-l[2])*c,Vc.gz=u-h,Vc}function qp(n,t,e=!1){let i=!e&&n.onGround?Xp(n.x,n.z,n.y):null,s=i?de(i.h-n.y,-.7,.7):0;return n.gOff=(n.gOff||0)+(s-(n.gOff||0))*Math.min(1,t*16),i}var Go=n=>de(1+(4-n)*.085,.62,1.1),b1=[[1,0,0],[0,1,0],[0,0,1]],S1=[[[0,-1,-1],[0,0,-1],[0,0,0],[0,-1,0]],[[-1,0,-1],[0,0,-1],[0,0,0],[-1,0,0]],[[-1,-1,0],[0,-1,0],[0,0,0],[-1,0,0]]];function E1(n,t,e,i,s,r){let o=Qt(t*3+s,e,i*3-s,77+(r?1:0));switch(n){case $.GRASS:return[ol[al(t,i)],o<.08?1.12:1];case $.CAP:return[o<.24?16773880:15221855,1];case $.CAPB:return[o<.24?16773880:9071615,1];case $.CHEESE:return[o<.22?15906352:16767050,1];case $.CANDY:return[o<.4?16773368:16740277,1];case $.SOCK:return[o<.25?16740277:o<.45?16769126:On[n].c,1];case $.GLITTER:return[o<.38?-1:On[n].c,1];default:return[On[n].c,1]}}var w1=[16777215,16769126,8126386,16752098,9430015];function T1(n,t,e,i){let s=e===0?-1:e,r=i===0?-1:i;for(let o=0;o<3;o++){let a=b1[o],c=S1[o];for(let l=0;l<Jn;l++)for(let h=o===2?r:i;h<i+qn;h++)for(let u=o===0?s:e;u<e+qn;u++){let f=sa(u,l,h),d=sa(u+a[0],l+a[1],h+a[2]);if(f===d)continue;let[p,x,g]=f?[u,l,h]:[u+a[0],l+a[1],h+a[2]],[m,v,_]=f?[u+a[0],l+a[1],h+a[2]]:[u,l,h],y=x<0?$.BEDROCK:Se[le(p,x,g)],C=f?1:-1,E=c.map(L=>Vp(u+L[0],l+L[1],h+L[2])),w=E.map(L=>[L[0],L[1],L[2]]),R=E.map(L=>L[3]);Vs(w[0],w[1],w[2])[o]*C<0&&(w=[w[0],w[3],w[2],w[1]],R=[R[0],R[3],R[2],R[1]]);let M=[a[0]*C,a[1]*C,a[2]*C],I=cl(m,v,_),z=.92+Qt(p,x,g,7)*.14,[N,U]=E1(y,p,x,g,o,o===1&&C>0),H=Go(R[0])+Go(R[2])<Go(R[1])+Go(R[3])?0:1;if(N===-1){let L=Ue(w1[Math.floor(Qt(p,x+o,g,78)*5)]);t.quad(w,M,[L,L,L,L],H)}else{let L=dn(Ue(N),z*U);n.quad(w,M,R.map(W=>dn(L,Go(W)*I)),H)}}}}function $p(n,t){let e=new Qc,i=new Qc,s=n*qn,r=t*qn;tf=new Map,T1(e,i,s,r);for(let a=0;a<Jn;a++)for(let c=r;c<r+qn;c++)for(let l=s;l<s+qn;l++){let h=Se[le(l,a,c)];if(h===$.AIR)continue;if(h===$.DECO){C1(e,i,l,a,c);continue}if(!$s[h])continue;let u=On[h],f=.9+Qt(l,a,c,7)*.18,d=dn(Ue(u.c),f);for(let p=0;p<6;p++){let x=mf[p],g=l+x.d[0],m=a+x.d[1],v=c+x.d[2];if(xf(g,m,v)||p===2&&sa(g,m,v))continue;let _=cl(g,m,v),y=[0,0,0,0];for(let U=0;U<4;U++){let H=x.r[U],L=[0,0,0],W=[0,0,0],G=[0,1,2].filter(zt=>zt!==x.a);L[G[0]]=H[G[0]]?1:-1,W[G[1]]=H[G[1]]?1:-1;let et=Un(g+L[0],m+L[1],v+L[2])?1:0,st=Un(g+W[0],m+W[1],v+W[2])?1:0,pt=Un(g+L[0]+W[0],m+L[1]+W[1],v+L[2]+W[2])?1:0;y[U]=et&&st?0:3-(et+st+pt)}let C=y[0]+y[2]>y[1]+y[3]?0:1,E=x.r.map(U=>Gp(l+U[0],a+U[1],c+U[2])),w=(U,H,L,W,G,et)=>_1(U,E,x,C,H,L,W,G,et),R=h===$.LAMP,b=d,M=h===$.GRASS?Ue(ol[al(l,c)]):null;if(h===$.GRASS&&p===3&&(b=dn(M,f)),h===$.BRICK&&Qt(l,a,c,p)<.5&&(b=dn(Ue(16773368),f)),R){let U=Ue(p===3?10115626:16765803);i.quad(E,x.d,y.map(H=>dn(U,Or[H]*x.shade)),C)}else e.quad(E,x.d,y.map(U=>dn(b,Or[U]*_)),C);let z=(Or[y[0]]+Or[y[1]]+Or[y[2]]+Or[y[3]])/4*_,N=U=>Qt(l*3+p,a*5+U,c*7,31+U);if(h===$.GRASS&&x.a!==1){let U=dn(M,f*z);w(e,0,.74,1,1,U);for(let H=0;H<2;H++)if(N(H)<.6){let L=.1+N(H+5)*.7;w(e,L,.48+N(H+9)*.2,L+.14,.75,U)}}else if((h===$.CAP||h===$.CAPB)&&p!==2){if(N(0)<.55){let U=.25+N(1)*.2,H=.1+N(2)*(.8-U),L=.1+N(3)*(.8-U);w(e,H,L,H+U,L+U,dn(Ue(16774907),z))}}else if(h===$.SOCK)for(let U=0;U<2;U++){let H=dn(Ue(U?16769126:16740277),z),L=.12+U*.42+N(U)*.08,W=.2+N(U+2)*.35;w(e,L,W+.12,L+.14,W+.42,H),w(e,L,W,L+.3,W+.13,H)}else if(h===$.GLITTER)for(let U=0;U<4;U++){let H=.1+N(U)*.7,L=.1+N(U+4)*.7,W=.1+N(U+8)*.1;w(i,H,L,H+W,L+W,Ue([16777215,16769126,8126386,16752098,9430015][Math.floor(N(U+12)*5)]))}else if(h===$.LAMP&&x.a!==1){let U=dn(Ue(5909008),1);w(e,.22,.55,.38,.72,U),w(e,.62,.55,.78,.72,U),w(e,.3,.25,.7,.38,U),w(e,0,.9,1,1,dn(Ue(10115626),z))}else if(h===$.PLANK){let U=dn(Ue(9067066),z*f);x.a===1?(w(e,0,.32,1,.37,U),w(e,0,.65,1,.7,U)):(w(e,0,.47,1,.53,U),w(e,.15+N(1)*.2,.75,.22+N(1)*.2,.82,U),w(e,.6+N(2)*.2,.18,.67+N(2)*.2,.25,U))}else if(h===$.STEM&&x.a!==1&&N(0)<.6){let U=.15+N(1)*.6,H=.1+N(2)*.7;w(e,U,H,U+.1,H+.25,dn(Ue(14273456),z))}else if(h===$.CHEESE&&p!==2&&N(0)<.5){let U=.15+N(1)*.2,H=.1+N(2)*.6,L=.1+N(3)*.6;w(e,H,L,H+U,L+U,dn(Ue(15909424),z))}}}let o=jr[n][t];for(let a of["mesh","glow"])o[a]&&(_e.remove(o[a]),o[a].geometry.dispose(),o[a]=null);e.p.length&&(o.mesh=new ge(e.geometry(),v1),_e.add(o.mesh)),i.p.length&&(o.glow=new ge(i.geometry(),M1),_e.add(o.glow)),o.dirty=!1}var A1=[[0,0,2,4,4,0,5],[1,1,3,3,0,1,3],[5,5,5,2,4,2,0]],R1=[[6289151,10513407,8257487],[16740312,16753226,16770140],[10513407,6289151,16740312]];function Yp(n,t,e,i=cl(n,t,e)){let s=Qt(n,t,e,11);return i<.4?s<.6?5:2:A1[al(n,e)][Math.floor(s*7)]}function C1(n,t,e,i,s){let r=cl(e,i,s),o=Yp(e,i,s,r),a=0,c=0,l=0,h=xf(e,i-1,s);for(let[v,_]of[[0,0],[1,0],[1,1],[0,1]]){let y=h?Gp(e+v,i,s+_):Vp(e-1+v,i-1,s-1+_);a+=y[0],c+=y[1],l+=y[2]}a/=4,c/=4,l/=4;let u=(Qt(e,i,s,12)-.5)*.3,f=(Qt(e,i,s,13)-.5)*.3,d=a+u,p=l+f,x=c-.04,g=v=>dn(Ue(v),r),m=g(5223295);switch(o){case 0:{let v=z=>Qt(e,i,s,14+z),_=(v(0)-.5)*.16,y=(v(1)-.5)*.16,C=.5+v(2)*.18;n.stack([[d,x,p,.04],[d+_*.5,x+C*.55,p+y*.5,.032],[d+_,x+C,p+y,.026]],4,v(3)*2,m);let E=v(4)*Math.PI*2,w=[d+Math.cos(E)*.04,x+.2,p+Math.sin(E)*.04];n.slab([[0,0],[.05,.09],[.15,.16],[.1,.04]],.02,z=>[w[0]+Math.cos(E)*z[0]-Math.sin(E)*z[2],w[1]+z[1],w[2]+Math.sin(E)*z[0]+Math.cos(E)*z[2]],m);let R=[d+_,x+C+.14,p+y],b=.15;t.ball(R[0],R[1],R[2],b,Ue(16774907),!0,1,v(5)*2);let M=v(6)*Math.PI*2,I=[Math.cos(M)*.97,.24,Math.sin(M)*.97];t.disc([R[0]+I[0]*b*.98,R[1]+I[1]*b*.98,R[2]+I[2]*b*.98],I,b*.66,6,Ue([9064416,2792847,14696591][Math.floor(v(7)*3)]),v(8)),t.disc([R[0]+I[0]*(b*.98+.012),R[1]+I[1]*(b*.98+.012),R[2]+I[2]*(b*.98+.012)],I,b*.32,5,Ue(1312799),v(9)),t.disc([R[0]+I[0]*(b*.98+.02),R[1]+I[1]*(b*.98+.02)+.035,R[2]+I[2]*(b*.98+.02)],I,b*.1,4,Ue(16777215),.3);break}case 1:{let v=G=>Qt(e,i,s,30+G),_=(v(0)-.5)*1.2,y=(v(1)-.5)*.34,C=(v(2)-.5)*.2,E=.17+v(3)*.05,w=.4+v(4)*.14,R=Math.cos(_),b=Math.sin(_),M=Math.cos(y),I=Math.sin(y),z=Math.cos(C),N=Math.sin(C),U=([G,et,st])=>{let pt=G*z-et*N,zt=G*N+et*z,he=zt*M-st*I,K=zt*I+st*M;return[d+pt*R+K*b,x-.05+he,p-pt*b+K*R]},H=g([12103888,10985412,13222109][Math.floor(v(5)*3)]);n.slab([[-E,0],[E,0],[E*1.04,w*.72],[E*.62,w*.94],[0,w],[-E*.62,w*.94],[-E*1.04,w*.72]],.11,U,H);let L=g(5917306),W=.058;n.slab([[-.018,w*.28],[.018,w*.28],[.018,w*.78],[-.018,w*.78]],.01,G=>U([G[0],G[1],G[2]+W]),L),n.slab([[-.07,w*.6],[.07,w*.6],[.07,w*.66],[-.07,w*.66]],.01,G=>U([G[0],G[1],G[2]+W]),L);break}case 2:{let v=R=>Qt(e,i,s,17+R),_=(v(1)-.5)*.12,y=(v(2)-.5)*.12,C=.24+v(3)*.14;n.stack([[d,x,p,.05],[d+_*.4,x+C*.5,p+y*.4,.04],[d+_,x+C,p+y,.045]],5,v(4)*2,g(16050902));let E=Ue([8126386,16752098,9430015][Math.floor(v(0)*3)]),w=.16+v(5)*.07;t.stack([[d+_,x+C-.03,p+y,w*.55],[d+_*1.1,x+C+.03,p+y*1.1,w],[d+_*1.2,x+C+.11,p+y*1.2,w*.62,.4],[d+_*1.25,x+C+.15,p+y*1.25,0]],6,v(6)*2,E,!0);break}case 3:{let v=b=>Qt(e,i,s,50+b),_=.24+v(0)*.18,y=g(16774890),C=v(1)*2;n.stack([[d,x,p,.085],[d+.01,x+_*.6,p,.075,.2],[d+.015,x+_,p,.07,.1]],6,C,y);let E=v(2)*Math.PI*2,w=Math.cos(E)*.075,R=Math.sin(E)*.075;n.stack([[d+w,x+_*.45,p+R,0],[d+w,x+_*.62,p+R,.03],[d+w*.9,x+_+.01,p+R*.9,.035]],4,C,y),t.stack([[d+.015,x+_+.01,p,.02],[d+.02,x+_+.06,p,.045],[d+.03,x+_+.17,p,0]],4,C,Ue(16762977),!0);break}case 5:{let v=R1[r<.4?Math.floor(Qt(e,i,s,15)*3):al(e,s)===2?0:Math.floor(Qt(e,i,s,15)*3)],_=3+Math.floor(Qt(e,i,s,16)*3);for(let y=0;y<_;y++){let C=z=>Qt(e*7+y,i,s*5-y,40+z),E=y===0,w=C(0)*Math.PI*2,R=E?0:.12+C(1)*.14,b=E?.55+C(2)*.4:.22+C(2)*.3,M=E?.12:.06+C(3)*.05,I=E?.06:.12+C(4)*.1;t.gem(d+Math.cos(w)*R,x,p+Math.sin(w)*R,M,b,Math.cos(w)*I,Math.sin(w)*I,v[y%v.length],5+y%2,C(5)*3)}break}default:{let v=R=>Qt(e,i,s,60+R),_=v(0)*Math.PI*2,y=.18+v(1)*.16,C=.55+v(2)*.25,E=[];for(let R=0;R<=5;R++){let b=R/5,M=y*b*b;E.push([d+Math.cos(_)*M,x+C*Math.sin(b*1.35)/Math.sin(1.35),p+Math.sin(_)*M,(1-b*.85)*.075,R*.35])}n.stack(E,5,v(3)*2,g(10845183));let w=E[E.length-1];n.ball(w[0]+Math.cos(_)*.04,w[1]+.02,w[2]+Math.sin(_)*.04,.045,g(16752098));for(let R=1;R<4;R++){let b=E[R],M=_+Math.PI;n.disc([b[0]+Math.cos(M)*b[3]*.95,b[1],b[2]+Math.sin(M)*b[3]*.95],[Math.cos(M),0,Math.sin(M)],b[3]*.45,5,g(16766704))}}}}function I1(n,t){let e=Math.floor(n/qn),i=Math.floor(t/qn);for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++){let o=Math.floor((n+s)/qn),a=Math.floor((t+r)/qn);o>=0&&o<Ko&&a>=0&&a<jo&&(jr[o][a].dirty=!0)}e>=0&&e<Ko&&i>=0&&i<jo&&(jr[e][i].dirty=!0)}function tl(n,t,e,i){if(!An(n,t,e))return;let s=Se[le(n,t,e)];Se[le(n,t,e)]=i,s===$.LAMP&&na.delete(le(n,t,e)),i===$.LAMP&&na.add(le(n,t,e)),pf(n,e),I1(n,e)}function P1(n=3){let t=0;for(let e=0;e<Ko;e++)for(let i=0;i<jo;i++)jr[e][i].dirty&&t<n&&($p(e,i),t++)}function D1(){na=new Set;for(let n=0;n<Se.length;n++)Se[n]===$.LAMP&&na.add(n)}function Zp(n,t,e,i=!1){let s=Math.floor(n.x),r=Math.floor(n.y),o=Math.floor(n.z),a=t.x>0?1:-1,c=t.y>0?1:-1,l=t.z>0?1:-1,h=t.x!==0?Math.abs(1/t.x):1/0,u=t.y!==0?Math.abs(1/t.y):1/0,f=t.z!==0?Math.abs(1/t.z):1/0,d=t.x!==0?(a>0?s+1-n.x:n.x-s)*h:1/0,p=t.y!==0?(c>0?r+1-n.y:n.y-r)*u:1/0,x=t.z!==0?(l>0?o+1-n.z:n.z-o)*f:1/0,g=[0,0,0],m=0;for(let v=0;v<400;v++){if(An(s,r,o)){let _=Se[le(s,r,o)];if(_!==$.AIR&&(!i||_!==$.DECO))return{x:s,y:r,z:o,n:g,t:m,b:_}}if(d<p&&d<x?(s+=a,m=d,d+=h,g=[-a,0,0]):p<x?(r+=c,m=p,p+=u,g=[0,-c,0]):(o+=l,m=x,x+=f,g=[0,0,-l]),m>e)return null}return null}var ef=new Ln({uniforms:{top:{value:new Ut},bot:{value:new Ut}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bot; varying vec3 vP; void main(){ float h = clamp(vP.y * 1.5 + 0.12, 0.0, 1.0); gl_FragColor = vec4(mix(bot, top, pow(h, 0.75)), 1.0);
#include <colorspace_fragment>
}`,side:Je,depthWrite:!1,fog:!1}),eo=new Tt;_e.add(eo);var Jp=new ge(new hs(500,24,16),ef);Jp.renderOrder=-10;eo.add(Jp);var Kp=new Ie;{let n=[];for(let t=0;t<700;t++){let e=Math.random()*Math.PI*2,i=Math.random()*.9+.05,s=420;n.push(Math.cos(e)*Math.cos(i)*s,Math.sin(i)*s,Math.sin(e)*Math.cos(i)*s)}Kp.setAttribute("position",new qt(n,3))}var jp=new Co({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1});eo.add(new Mc(Kp,jp));function L1(n){let t=document.createElement("canvas");t.width=t.height=256,n(t.getContext("2d"));let e=new Io(t);return e.colorSpace=hn,e}var Xn=new Tt;eo.add(Xn);var Wc=n=>new De({color:n,fog:!1});{let n=new De({vertexColors:!0,fog:!1});F(En(new qe(24,1),16766011,{vary:.22,sd:31}),n,0,0,0,Xn);let t=new Tt;Xn.add(t),Xn.userData.rays=t;for(let a=0;a<11;a++){let c=a/11*Math.PI*2,l=a%2?1:1.35,h=F(En(new Bi(1,0),a%2?16754747:16769126,{vary:.3,sd:40+a}),n,Math.cos(c)*31*l,Math.sin(c)*31*l,-4,t);h.scale.set(3.4,9*l,2.2),h.rotation.z=c-Math.PI/2}let e=Wc(2822983),i=new Tt;i.position.z=21.5,Xn.add(i);let s=[];for(let a of[-1,1]){let c=F(Ot(3.4,6,5),e,a*8.5,4,0,i);c.scale.set(1,1.25,.35),s.push(c),F(Ot(1,5,4),Wc(16777215),a*8.5+1.1,5.6,1.2,i)}Xn.userData.eyes=s;let r=F(new Vn(7,.9,4,9,Math.PI*.8),e,0,-2,1,i);r.rotation.z=Math.PI*1.1,F(tn(1.4,3.4,4),Wc(16777215),-1.5,-9.4,1.4,i).rotation.x=Math.PI;for(let a of[-1,1])F(Ot(3,6,4),Wc(16752098),a*14,-3,-.5,i).scale.set(1,.6,.3);let o=new Tt;o.position.set(13,-11,.5),o.rotation.z=-.5,i.add(o),F(new Ve(10,.7,.5),e,0,0,0,o);for(let a=0;a<4;a++)F(new Ve(.6,3,.5),e,-3.6+a*2.4,0,0,o);Xn.traverse(a=>{a.renderOrder=-9})}var us=new Tt;eo.add(us);F(Ot(24,24,16),new De({color:15722239,fog:!1}),0,0,0,us);for(let[n,t,e]of[[-12,10,4],[10,-12,3],[14,12,2.5]])F(Ot(e,10,8),new De({color:13944050,fog:!1}),n,t,22,us);var Ys=new Tt;Ys.position.z=18;us.add(Ys);{let n=F(Ot(11,20,14),new De({color:16777215,fog:!1}),0,0,0,Ys);n.scale.z=.5;let t=F(Ot(6,16,12),new De({color:12596858,fog:!1}),0,0,5,Ys);t.scale.z=.3,Ys.userData.iris=t;let e=F(Ot(3.2,12,10),new De({color:1312799,fog:!1}),0,0,6.5,t);e.scale.z=.4}us.traverse(n=>{n.renderOrder=-9});var U1=new Fs({vertexColors:!0,flatShading:!0}),N1=new ii,O1=new Dn;function ai(n=0,t=0,e=0,i=1,s=1,r=1,o=0,a=0,c=0){return new ae().compose(new P(n,t,e),N1.setFromEuler(O1.set(o,a,c)),new P(i,s,r))}function En(n,t,{jit:e=0,sd:i=1,vary:s=.12,m:r=null}={}){let o=n.index?n.toNonIndexed():n.clone();n.dispose(),o.deleteAttribute("uv"),o.deleteAttribute("normal"),r&&o.applyMatrix4(r);let a=o.attributes.position;if(e)for(let h=0;h<a.count;h++){let u=a.getX(h),f=a.getY(h),d=a.getZ(h),p=Math.round(u*50),x=Math.round(f*50),g=Math.round(d*50);a.setXYZ(h,u+(Qt(p,x,g,i)-.5)*2*e,f+(Qt(p,x,g,i+1)-.5)*2*e,d+(Qt(p,x,g,i+2)-.5)*2*e)}let c=new Ut(t),l=new Float32Array(a.count*3);for(let h=0;h<a.count;h+=3){let u=1-s/2+Qt(h,i,7,9)*s;for(let f=0;f<3;f++)l.set([c.r*u,c.g*u,c.b*u],(h+f)*3)}return o.setAttribute("color",new Ke(l,3)),o}function nf(n,t=U1){let e=Gc(n);return n.forEach(i=>i.dispose()),e.computeVertexNormals(),e.computeBoundingSphere(),new ge(e,t)}var Wr=new Tt;_e.add(Wr);var yf=[],F1=new Fs({vertexColors:!0,flatShading:!0,fog:!1}),k1=new De({vertexColors:!0,fog:!1}),B1=[16736162,16756794,6289151,11992927,10513407,16740193,8257487],z1=[15105204,11565784,14250127];function H1(){Wr.clear(),yf.length=0,el.length=0;let n=oa(Gi+5),t=F(new ki(3e3,3e3),new Fs({color:11046133}),Gt/2,9.2,ce/2,Wr);t.rotation.x=-Math.PI/2;let e=[];for(let i=0;i<46;i++){let s=i/46*Math.PI*2+n()*.1,r=80+n()*110,o=Gt/2+Math.cos(s)*r,a=ce/2+Math.sin(s)*r;if(i%2){let c=15+n()*40,l=1.5+n()*3,h=l*(3+n()*2),u=(n()-.5)*.3,f=ai(o,9,a,1,1,1,0,0,u),d=(x,g,m,v=1,_=1,y=1,C=0)=>f.clone().multiply(ai(x,g,m,v,_,y,C));e.push(En(fe(l*.8,l,c,6,4),16050902,{jit:l*.12,sd:i,m:d(0,c/2,0)}));let p=ke([15221855,9071615,16736162,4187090,16756794]);e.push(En(new hs(h,9,3,0,Math.PI*2,0,Math.PI/2),p,{m:d(0,c,0,1,.6,1)})),e.push(En(new ri(h*.99,9),16178412,{m:d(0,c+.05,0,1,1,1,Math.PI/2)}));for(let x=0;x<6;x++){let g=n()*Math.PI*2,m=.3+n()*.5;e.push(En(new qe(h*.14,0),16777215,{m:d(Math.cos(g)*Math.sin(m)*h*.98,c+Math.cos(m)*h*.6,Math.sin(g)*Math.sin(m)*h*.98)}))}if(n()<.45){let x=new Tt;x.position.set(o,9,a),x.rotation.z=u,Wr.add(x);let g=Ge(h*.35);g.position.set(0,c-h*.05,0),g.userData.bg=!0,x.add(g),el.push(g)}}else{let c=18+n()*30;e.push(En(new qe(c,1),ke([11963647,16748488,7332792,9417983]),{jit:c*.07,sd:50+i,m:ai(o,9-c*.45,a,1,.8,1)}))}}Wr.add(nf(e));for(let i=0;i<12;i++)G1(n,i)}function G1(n,t){let e=t/12*Math.PI*2+n()*.4,i=62+n()*38,s=Gt/2+Math.cos(e)*i,r=ce/2+Math.sin(e)*i,o=30+n()*26,a=2.6+n()*3.6,c=n()<.5?6:8,l=300+t*17,h=t%3,u=[],f=[];u.push(En(fe(a,a*.95,.7,c,1),ol[h],{jit:a*.05,sd:l})),u.push(En(fe(a*.95,a*.78,1,c,1),z1[h],{jit:a*.05,sd:l,m:ai(0,-.85,0)})),u.push(En(tn(a*.78,a*1.5,c,3),9071536,{jit:a*.07,sd:l,m:ai(0,-1.35-a*.75,0,1,1,1,Math.PI)}));let d=1+Math.floor(n()*3);for(let x=0;x<d;x++){let g=n()*Math.PI*2,m=d===1?0:a*(.25+n()*.35),v=Math.cos(g)*m,_=Math.sin(g)*m,y=1.4+n()*2.2,C=.8+n()*1;u.push(En(fe(.16,.26,y,5),ke([16050902,10119818]),{m:ai(v,.35+y/2,_)}));let E=ke(B1);u.push(En(new qe(C,0),E,{jit:C*.12,sd:l+x,vary:.2,m:ai(v,.35+y+C*.55,_,1,1.15,1,0,n()*3)})),n()<.5&&u.push(En(new qe(C*.55,0),E,{vary:.2,m:ai(v+C*.3,.35+y+C*1.5,_,1,1,1,0,n()*3)}))}if(n()<.75){let x=(n()-.5)*a,g=(n()-.5)*a,m=.5+n()*.6;f.push(En(new Bi(m,0),ke([6289151,16740312,10513407,16770140]),{vary:.45,m:ai(x,.35+m*1.4,g,.55,1.8,.55,0,n(),(n()-.5)*.5)}))}let p=new Tt;if(p.position.set(s,o,r),Wr.add(p),p.add(nf(u,F1)),f.length&&p.add(nf(f,k1)),t%4===1){let x=Gt/2-s,g=ce/2-r,m=Math.hypot(x,g),v=Ge(a*.26);v.position.set(x/m*a*.5,-1.35-a*.42,g/m*a*.5),p.add(v),el.push(v)}yf.push({g:p,y:o,ph:n()*6,sp:.25+n()*.3})}var el=[],Qp=[],V1=new zi({color:16644351,gradientMap:qi});function W1(){for(let n=0;n<18;n++){let t=new Tt,e=4+Math.floor(Math.random()*3),i=[],s=[];for(let o=0;o<e;o++){let a=2+Math.random()*1.6,c=o*2.4-e*1.2,l=Math.random()*1.2,h=Math.random()*1.5,u=Math.random()*3;i.push(new qe(a,1).applyMatrix4(ai(c,l,h,1,.85,1,0,u))),s.push(new qe(a+.09,1).applyMatrix4(ai(c,l,h,1,.85,1,0,u)))}let r=Gc(i);if(r.computeVertexNormals(),t.add(new ge(r,V1)),t.add(new ge(Gc(s),Vr)),Math.random()<.4){let o=Ge(.5);o.position.set(-.8,.6,2.4),t.add(o);let a=Ge(.5);a.position.set(.8,.6,2.4),t.add(a),t.userData.eyes=[o,a],Kr(o,.06),Kr(a,.06)}t.position.set(Math.random()*220-60,52+Math.random()*14,Math.random()*220-60),t.userData.v=.6+Math.random()*.8,_e.add(t),Qp.push(t)}}var nl=new Tt;_e.add(nl);function X1(){nl.clear();for(let n of ta){let t=Ge(n.big?.42:.32,ke([7028640,12596858,2792847]));t.position.set(n.x+.5+n.nx*.38,n.y+.4,n.z+.5+n.nz*.38),Kr(t,.03),t.userData.src=n,t.userData.blink=Math.random()*5,nl.add(t)}}function q1(){let n=new Tt,t=J(10185727),e=J(4926074),i=J(16757721),s=J(16765286),r=[];for(let L of[-1,1]){let W=new Tt;W.position.set(L*.14,.38,0),n.add(W),F(fe(.07,.08,.36,8),e,0,-.18,0,W),F(ye(.16,.08,.26),s,0,-.34,.05,W),r.push(W)}let o=new Tt;n.add(o),F(Ot(.42,22,16),t,0,.82,0,o).scale.set(1,1.12,.92),F(Ot(.2,14,10),i,.1,.7,.29,o).scale.set(1,1,.4),Zc(o,.1,.7,.385,.32,4,.2);for(let L of[-1,1]){let W=F(tn(.12,.42,8),t,L*.3,1.2,-.02,o);W.rotation.z=-L*.85;let G=F(Ot(.035,6,4),J(16752098),0,.22,0,W);G.userData.noOutline=!0}let l=Ge(.14,2792847);l.position.set(.14,1,.31),o.add(l);let h=Qu(.09);h.position.set(-.16,1.02,.36),h.rotation.y=-.3,o.add(h);let u=F(new Vn(.075,.018,6,14,Math.PI),Ee(Nn),0,.83,.37,o);u.rotation.z=Math.PI,u.userData.noOutline=!0;let f=F(tn(.025,.07,6),J(16777215),.04,.785,.375,o);f.rotation.x=Math.PI;let d=new Tt;d.position.set(-.03,1.28,0),d.rotation.z=.16,o.add(d),F(fe(.3,.3,.05,18),J(2822983),0,0,0,d),F(fe(.19,.21,.36,16),J(2822983),0,.2,0,d),F(fe(.215,.215,.07,16),J(16736183),0,.07,0,d).userData.noOutline=!0;let p=Ge(.06,12596858);p.position.set(0,.24,.19),d.add(p),F(Ot(.05,8,6),J(8126386),.14,.32,.1,d);let x=new Tt;x.position.set(.38,.88,0),o.add(x);let g=F(fe(.055,.06,.34,8),t,0,-.15,0,x);g.rotation.z=.2;let m=new Tt;m.position.set(.04,-.32,.05),x.add(m);{let L=new Tt;L.position.set(0,.15,.1),L.rotation.x=1.2,m.add(L);let W=new ls(Array.from({length:7},(st,pt)=>new P(Math.sin(pt*1.9)*.03,-.3+pt*.1,Math.cos(pt*1.4)*.012)));F(new Os(W,12,.028,5,!1),J(13208410),0,0,0,L),F(fe(.04,.04,.08,6),J(16736183),Math.sin(1.9)*.03,-.2,0,L).userData.noOutline=!0,F(new qe(.075,0),J(10185727),0,.31,0,L).rotation.set(.4,.3,0);for(let st of[1,-1]){let pt=F(tn(.05,.24,5),J(st>0?9430015:14137599),0,.29,st*.13,L);pt.rotation.x=st*(Math.PI/2+.3)}let et=Ge(.042,12596858);et.position.set(.06,.32,0),et.rotation.y=Math.PI/2,L.add(et)}let v=F(ye(.22,.22,.22),J(16777215),0,-.05,.12,x);v.visible=!1;let _=null,y=new Tt;y.position.set(-.38,.88,0),o.add(y);let C=F(fe(.055,.06,.34,8),t,0,-.15,0,y);C.rotation.z=-.2;let E={};E.spikes=new Tt,o.add(E.spikes);for(let[L,W,G,et,st]of[[0,1.08,-.4,1.15,3461375],[.2,.9,-.42,.9,10181631],[-.19,.93,-.42,1,3461375],[.03,.7,-.46,.85,10181631],[-.24,.68,-.38,.7,6289151],[.27,.66,-.36,.6,6289151]])F(tn(.085*et,.36*et,5),J(st,{emissive:st,emissiveIntensity:.18}),L,W,G,E.spikes).rotation.set(-1.05,0,-L*2);E.pebbles=new Tt,E.pebbles.position.y=.95,n.add(E.pebbles),E.pebbleMats=[];for(let L=0;L<3;L++){let W=new zi({color:7035520,gradientMap:qi,emissive:16747069,emissiveIntensity:0});E.pebbleMats.push(W),F(new qe(.075,0),W,Math.cos(L*2.094)*.72,0,Math.sin(L*2.094)*.72,E.pebbles).rotation.set(L,L*2,0)}E.springs=[];for(let L of r){let W=Array.from({length:25},(et,st)=>new P(Math.cos(st*.9)*.1,-.3+st*.008,Math.sin(st*.9)*.1)),G=F(new Os(new ls(W),40,.016,4,!1),J(16752098),0,0,0,L);G.userData.noOutline=!0,E.springs.push(G)}E.wings=new Tt,E.wings.position.set(0,1,-.34),o.add(E.wings),E.wingL=[];let w=new Us;w.moveTo(0,.02),w.bezierCurveTo(.2,.32,.5,.42,.62,.26),w.bezierCurveTo(.68,.12,.5,.02,.36,0),w.bezierCurveTo(.5,-.08,.5,-.32,.32,-.36),w.bezierCurveTo(.16,-.36,.06,-.16,0,-.04),w.closePath();let R=new Pc(w,6),b=J(15124718,{side:rn}),M=Ee(7028623,{side:rn});for(let L of[1,-1]){let W=new Tt;W.scale.set(L*.85,.85,.85),E.wings.add(W),E.wingL.push(W);let G=F(R,M,-.012,0,0,W);G.scale.setScalar(1.07),G.userData.noOutline=!0;for(let et of[.004,-.004]){F(R,b,0,0,et,W).userData.noOutline=!0;let st=Math.sign(et);F(new ri(.1,10),Ee(7028623,{side:rn}),.38,.2,et+st*.002,W).userData.noOutline=!0,F(new ri(.075,10),Ee(16776168,{side:rn}),.38,.2,et+st*.004,W).userData.noOutline=!0,F(new ri(.045,10),Ee(12596858,{side:rn}),.385,.2,et+st*.006,W).userData.noOutline=!0,F(new ri(.022,8),Ee(1312799,{side:rn}),.39,.2,et+st*.008,W).userData.noOutline=!0,F(new ri(.055,8),Ee(11832575,{side:rn}),.27,-.2,et+st*.002,W).userData.noOutline=!0}}E.third=Ge(.075,16736183),E.third.position.set(0,1.16,.27),E.third.rotation.x=-.35,o.add(E.third),E.monocle=new Tt,o.add(E.monocle),F(new Vn(.105,.016,5,14),J(16765286),-.16,1.02,.39,E.monocle).userData.noOutline=!0;let I=F(new ri(.1,12),Ee(13629183,{transparent:!0,opacity:.35}),-.16,1.02,.392,E.monocle);I.userData.noOutline=!0;let z=new ls([new P(-.25,.97,.37),new P(-.31,.86,.33),new P(-.3,.74,.3)]);F(new Os(z,8,.008,3,!1),J(16765286),0,0,0,E.monocle).userData.noOutline=!0;let N=new Us;N.moveTo(0,-.1),N.bezierCurveTo(-.16,0,-.12,.13,0,.06),N.bezierCurveTo(.12,.13,.16,0,0,-.1);let U=new Ic(N,{depth:.04,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:5});U.center(),E.heart=F(U,J(16736183,{emissive:16736183,emissiveIntensity:.3}),0,1.95,0,o),E.heart.userData.noOutline=!0;let H=F(U,Vr,0,0,0,E.heart);return H.scale.set(1.2,1.2,1.6),H.userData.isOutline=!0,E.fang=f,E.fangWhite=f.material,E.fangGold=J(16765286,{emissive:16756736,emissiveIntensity:.4}),E.limbs=[g,C],Kr(n),n.userData={legs:r,body:o,eyeR:l,armR:x,armL:y,tool:m,held:v,hat:d,hatEye:p,heldEmoji:_,mut:E},n}function il(){if(!xs)return;let n=xs.userData,t=n.mut;t.spikes.visible=!!te("spikes"),t.pebbles.visible=!!te("tremor");for(let i of t.springs)i.visible=!!te("bouncy");t.wings.visible=!!te("wings"),t.third.visible=!!te("third"),t.monocle.visible=!!te("haggle"),t.heart.visible=!!te("charm"),t.fang.material=te("grin")?t.fangGold:t.fangWhite;let e=te("arms")?1.5:1;for(let i of t.limbs)i.scale.y=e,i.position.y=-.15*e;n.tool.position.y=-.32-.17*(e-1)*2}var gs=[{kind:"teapot",name:"Teapot Tim",h:1,lines:["I'm not angry, I'm steeping. Forever.","There's a crack in me. That's where the tea gets out.","My spout itches and I have no hands.","I see everything. With my one eye. Mostly crumpets."],want:["bun",3]},{kind:"jelly",name:"Sir Wobbles",h:1,lines:["I wobble, therefore I am.","The eyeball inside me? Roommate.","Do not eat me. I have a family. They are also jelly.","Wibble. (That means hello. Or goodbye. Or help.)"],want:["brick",4]},{kind:"moth",name:"Mustache Moth",h:.9,lines:["I have six eyes and all of them think you're lovely.","This mustache? Grew it myself. Took eleven minutes.","Lamps are a scam and I fall for it every time.","The moon winked at me once. We don't talk about it."],want:["lamp",2],fly:!0},{kind:"sock",name:"The Sock Goblin",h:1,lines:["Your laundry is missing a sock? Couldn't be me.","My eyes are buttons. I sewed them myself. Proud.","I have 4,000 socks and zero feet.","Pairs are a construct."],want:["sock",5]},{kind:"snail",name:"Gloria (Upside-Down)",h:.9,lines:["Everything looks normal from here.","I'm in no rush. I've never been in a rush. I was born slow.","The sky is a floor if you're brave.","Hello down there. Or up. Whatever."],want:["cheese",6]},{kind:"ghost",name:"Small Grumpy Ghost",h:1,lines:["Boo. That's it. That's the whole thing.","I haunt this field. Recreationally.","Hmph. Fine. You can be spooky too.","I used to be a bedsheet. Now I'm a bedsheet with feelings."],want:["glitter",2],fly:!0},{kind:"golem",name:"Pebblesworth (Very Shy)",h:1.1,lines:["Oh! You saw me. I was being a rock.","The crystals on my back are feelings. They leaked out.","I am four thousand years old and still nervous at parties.","Please don't look directly at me. Or do. No. Yes. Oh no.","I collect jellystone. It reminds me of my cousins."],want:["stone",8]},{kind:"sack",name:"Burlap Bartholomew",h:1,lines:["I'm stuffed with secrets. And three old buttons. Mostly buttons.","This button eye was a gift. From a coat. The coat doesn't know.","If you hear rustling at night, that's me. Thinking.","My other eye is a cross. It means no. On Tuesdays it means yes.","I'm a little low on stuffing. Mushroom stems would help."],want:["wood",5]},{kind:"bunny",name:"Bunbones",h:1,lines:["I'm not scary. My face just went on a long holiday.","Carrots? No. I eat Ghoul Caps. And the odd rumor.","My ears hear everything. Even your snacks.","Hop. Hop. Haunt. Hop.","I counted my bones. I have exactly enough."],want:["capb",3]},{kind:"oracle",name:"Featherwick the Oracle",h:1.2,still:!0,oracle:!0,lines:["I have seen tomorrow. It has a sock in it.","Ask me for an omen. One a day. Omens are expensive to grow.","My one eye sees all three futures. Two of them are soup.","Hoo. Hoo. (That is oracle for hello.)","Something stirs beneath the cheese."],want:["goo",6]}];function $1(n){let t=new Tt,e={};switch(n){case"teapot":{let i=new Tt;t.add(i),e.body=i,F(Ot(.38,18,14),J(6080726),0,.45,0,i).scale.set(1,.85,.9);let r=F(fe(.05,.09,.4,8),J(6080726),.42,.55,0,i);r.rotation.z=-.9;let o=F(new Vn(.14,.04,6,12,Math.PI),J(6080726),-.38,.48,0,i);o.rotation.z=Math.PI/2,F(fe(.18,.2,.08,14),J(16752591),0,.78,0,i),F(Ot(.06,8,6),J(16752591),0,.85,0,i);let a=Ge(.17,12596858);a.position.set(0,.5,.3),i.add(a),e.eye=a,Zc(i,-.12,.62,.3,.16,3,-.8);for(let c of[-1,1]){let l=F(fe(.035,.035,.2,6),J(2822983),c*.13,.1,0,t);(e.legs||(e.legs=[])).push(l)}break}case"jelly":{let i=new Tt;t.add(i),e.body=i;let s=F(ye(.8,.8,.8),new zi({color:8126386,gradientMap:qi,transparent:!0,opacity:.7}),0,.4,0,i);s.userData.noOutline=!0;let r=Ge(.16,7028640);r.position.set(0,.4,.1),i.add(r),e.eye=r;let o=new Tt;o.position.set(0,.82,0),i.add(o),F(fe(.2,.2,.08,10),J(16766011),0,0,0,o);for(let c=0;c<5;c++){let l=c/5*Math.PI*2;F(tn(.05,.14,6),J(16766011),Math.cos(l)*.16,.1,Math.sin(l)*.16,o)}let a=F(new Vn(.07,.015,6,10,Math.PI),Ee(Nn),0,.2,.41,i);a.rotation.z=Math.PI,a.userData.noOutline=!0;break}case"moth":{let i=new Tt;i.position.y=.45,t.add(i),e.body=i,F(Ot(.2,14,10),J(10185727),0,0,0,i).scale.set(1,1.5,1),e.wings=[];for(let r of[-1,1]){let o=new Tt;o.position.set(r*.12,.05,-.05),i.add(o),F(Ot(.32,14,10),J(14137599),r*.3,.05,0,o).scale.set(1,.8,.12);let c=F(Ot(.08,8,6),J(16752098),r*.34,.08,.04,o);c.userData.noOutline=!0,e.wings.push(o);for(let l=0;l<3;l++){let h=Ge(.045,2822983);h.position.set(r*(.07+l*.04),.14-l*.05,.17),i.add(h)}}for(let r of[-1,1]){let o=F(new Vn(.08,.025,6,10,Math.PI*.8),J(2822983),r*.07,-.04,.2,i);o.rotation.z=r>0?Math.PI*1.1:-.1+Math.PI*.1,o.rotation.y=0}for(let r of[-1,1]){let o=F(fe(.012,.012,.3,4),J(2822983),r*.08,.38,.05,i);o.rotation.z=-r*.4,F(Ot(.035,6,4),J(16769126),0,.16,0,o)}break}case"sock":{let i=new Tt;t.add(i),e.body=i,F(fe(.2,.2,.75,14),J(16774890),0,.5,0,i);let s=F(ye(.36,.2,.46),J(16774890),0,.12,.1,i);s.userData.foot=!0,[16740277,6080726,16766011].forEach((a,c)=>{F(fe(.205,.205,.07,14),J(a),0,.84-c*.14,0,i).userData.noOutline=!0});let r=Qu(.06);r.position.set(.08,.66,.2),i.add(r);let o=Qu(.045);o.position.set(-.09,.68,.2),i.add(o),Zc(i,0,.52,.205,.18,4);break}case"snail":{let i=new Tt;t.add(i),e.body=i;let s=new Tt;s.position.y=.95,s.rotation.z=Math.PI,i.add(s),F(Ot(.16,12,10),J(16765286),.1,.05,0,s).scale.set(2.6,.7,1);let o=F(new Vn(.22,.13,10,18),J(16747069),-.05,.35,0,s);F(Ot(.1,10,8),J(16747069),-.05,.35,0,s),o.rotation.y=Math.PI/2;for(let a of[-.06,.06]){let c=F(fe(.02,.02,.3,5),J(16765286),-.42,-.08,a,s);c.rotation.z=-.4;let l=Ge(.06,7028640);l.position.set(-.48,-.24,a),l.rotation.y=-Math.PI/2,s.add(l)}s.rotation.y=Math.PI/2;break}case"golem":{let i=new Tt;t.add(i),e.body=i;let s=J(10125222),r=J(7208878),o=F(new qe(.36,0),s,0,.52,0,i);o.scale.set(1.1,.95,.9),o.rotation.y=.4,F(new qe(.23,0),s,0,.95,.03,i).rotation.set(.3,.8,0),e.eyes=[];for(let a of[-1,1]){let c=F(new Bi(.06,0),Ee(6289151),a*.09,.98,.23,i);c.scale.set(1,.7,.5),c.userData.noOutline=!0,e.eyes.push(c)}for(let[a,c,l,h,u,f,d]of[[0,.8,-.27,.11,6289151,-.5,0],[.17,.7,-.24,.08,16740312,-.4,-.4],[-.16,.66,-.25,.075,10513407,-.6,.4]]){let p=F(new Bi(h,0),Ee(u),a,c,l,i);p.scale.y=2.3,p.rotation.set(f,0,d),p.userData.noOutline=!0}F(new qe(.07,0),r,.07,1.16,0,i),F(new qe(.05,0),r,-.04,1.15,.06,i),e.arms=[];for(let a of[-1,1]){let c=new Tt;c.position.set(a*.42,.66,0),i.add(c),F(new Uo(.12,0),s,0,-.2,0,c),e.arms.push(c)}e.legs=[];for(let a of[-1,1])e.legs.push(F(new Uo(.12,0),s,a*.16,.12,0,t));break}case"sack":{let i=new Tt;t.add(i),e.body=i;let s=J(11044446),r=J(2822983);F(Ot(.36,8,6),s,0,.44,0,i).scale.set(1.05,1.12,.95),F(fe(.13,.2,.14,7),s,0,.86,0,i),F(new Vn(.14,.03,4,8),J(16740277),0,.84,0,i).rotation.x=Math.PI/2;for(let l=0;l<6;l++){let h=l/6*Math.PI*2;F(tn(.05,.2,4),J(14730378),Math.cos(h)*.08,1,Math.sin(h)*.08,i).rotation.set(Math.sin(h)*.6,0,-Math.cos(h)*.6)}let a=new Tt;a.position.set(.12,.56,.33),a.rotation.set(-.1,.25,.2),i.add(a),e.btn=a,F(fe(.13,.13,.05,8),J(16766011),0,0,0,a).rotation.x=Math.PI/2;for(let[l,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])F(Ot(.022,5,4),r,l*.045,h*.045,.026,a).userData.noOutline=!0;for(let l of[.78,-.78]){let h=F(new Ve(.14,.014,.01),J(16740277),0,0,.032,a);h.rotation.z=l,h.userData.noOutline=!0}for(let l of[.8,-.8]){let h=F(new Ve(.16,.035,.03),r,-.15,.58,.32,i);h.rotation.set(0,-.35,l),h.userData.noOutline=!0}Zc(i,-.01,.34,.36,.3,5,.08);let c=F(new Ve(.16,.14,.02),J(16752098),.2,.28,.28,i);c.rotation.set(0,.6,.2),c.userData.noOutline=!0,e.arms=[];for(let l of[-1,1]){let h=new Tt;h.position.set(l*.36,.5,0),i.add(h);let u=F(fe(.05,.06,.22,5),s,0,-.1,0,h);u.rotation.z=l*.4,e.arms.push(h)}e.legs=[];for(let l of[-1,1])e.legs.push(F(Ot(.09,6,4),s,l*.15,.07,.04,t));break}case"bunny":{let i=new Tt;t.add(i),e.body=i;let s=J(16051964),r=J(2822983);F(Ot(.27,8,6),s,0,.34,-.04,i).scale.set(1,1.05,1.1);let a=new Tt;a.position.set(0,.66,.08),i.add(a),e.head=a,F(Ot(.22,8,6),J(16775920),0,0,0,a).scale.set(1.05,.95,1);for(let u of[-1,1]){let f=F(Ot(.065,6,4),r,u*.085,.03,.18,a);f.scale.set(1,1.15,.5),f.userData.noOutline=!0,F(Ot(.018,4,3),Ee(16740312),u*.085,.03,.215,a).userData.noOutline=!0}let l=F(tn(.03,.05,3),r,0,-.05,.205,a);l.rotation.x=Math.PI,l.userData.noOutline=!0;for(let u=-1;u<=1;u++)F(new Ve(.03,.04,.02),J(16777215),u*.034,-.12,.19,a).userData.noOutline=!0;let h=F(new Ve(.012,.09,.01),r,.13,.1,.165,a);h.rotation.z=.5,h.userData.noOutline=!0,e.ears=[],[[16757721,.2],[14137599,-.2]].forEach(([u,f],d)=>{let p=new Tt;p.position.set(d?-.08:.08,.16,-.02),p.rotation.z=f,a.add(p),F(Ot(.07,6,4),s,0,.22,0,p).scale.set(.9,3.4,.45);let g=F(Ot(.045,6,4),J(u),0,.22,.026,p);g.scale.set(.8,3.6,.3),g.userData.noOutline=!0,e.ears.push(p)}),F(new qe(.08,0),J(16777215),0,.3,-.33,i),e.legs=[];for(let u of[-1,1]){let f=F(Ot(.08,6,4),s,u*.13,.06,.08,t);f.scale.set(1,.6,1.5),e.legs.push(f)}break}case"oracle":{let i=J(9076121),s=F(fe(.2,.26,.45,6),i,0,.225,0,t);s.rotation.y=.3,F(fe(.28,.27,.07,6),J(7035520),0,.48,0,t).rotation.y=.1;for(let[u,f]of[[.17,.12],[-.1,.2],[-.2,-.1]])F(Ot(.06,5,4),J(8126386),u,.52,f,t).scale.y=.5;let r=new Tt;r.position.y=.52,t.add(r),e.body=r,F(Ot(.28,8,6),J(9067478),0,.3,0,r).scale.set(1,1.05,.95);let a=F(Ot(.17,7,5),J(14137599),0,.2,.15,r);a.scale.set(1,1.1,.5),a.userData.noOutline=!0,e.feathers=[];for(let u=0;u<9;u++){let f=u/9*Math.PI*2+.35,d=F(tn(.07,.28,4),J(u%2?16752098:11832575),Math.sin(f)*.24,.14,Math.cos(f)*.24,r);d.rotation.set(Math.cos(f)*1.9,0,-Math.sin(f)*1.9),e.feathers.push(d)}for(let[u,f,d]of[[0,0,16740312],[.08,-.5,11832575],[-.08,.5,11832575]])F(tn(.04,.22,4),J(d),u,.62,-.04,r).rotation.set(-.35,0,f);let c=Ge(.15,16765286);c.position.set(0,.36,.2),r.add(c),e.eye=c;for(let u of[-1,1]){let f=F(new Ve(.12,.025,.03),J(4926074),u*.07,.53,.22,r);f.rotation.z=u*-.35,f.userData.noOutline=!0}let l=F(tn(.05,.13,4),J(16765286),0,.18,.27,r);l.rotation.x=Math.PI/2+.5;for(let u of[-1,1])for(let f=-1;f<=1;f++){let d=F(tn(.018,.08,3),J(16747069),u*.09+f*.025,.02,.2,r);d.rotation.x=1.9,d.userData.noOutline=!0}let h=new Tt;r.add(h),e.orb=h,F(new Bi(.07,0),J(6289151,{emissive:6289151,emissiveIntensity:.6}),.5,.45,0,h);break}case"ghost":{let i=new Tt;i.position.y=.2,t.add(i),e.body=i,F(Ot(.36,18,12),J(15920383),0,.5,0,i),F(fe(.36,.42,.45,18,1),J(15920383),0,.25,0,i),e.skirt=[];for(let r=0;r<6;r++){let o=r/6*Math.PI*2;e.skirt.push(F(Ot(.12,8,6),J(15920383),Math.cos(o)*.34,.03,Math.sin(o)*.34,i))}for(let r of[-1,1]){let o=F(Ot(.06,8,6),Ee(Nn),r*.12,.58,.32,i);o.scale.set(1,1.4,.5),o.userData.noOutline=!0;let a=F(Ot(.06,8,6),Ee(16752098),r*.2,.46,.3,i);a.scale.z=.3,a.userData.noOutline=!0}let s=F(new Vn(.05,.015,6,10,Math.PI),Ee(Nn),0,.43,.34,i);s.userData.noOutline=!0;break}}return Kr(t),t.userData.parts=e,t}function Y1(){let n=L1(t=>{let e=t.createRadialGradient(128,128,10,128,128,128);e.addColorStop(0,"rgba(30,10,50,0.55)"),e.addColorStop(1,"rgba(30,10,50,0)"),t.fillStyle=e,t.fillRect(0,0,256,256)});return()=>{let t=new ge(new ki(1,1),new De({map:n,transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.renderOrder=1,_e.add(t),t}}var tm=Y1(),zu=new P,Z1=new P(0,0,1);function em(n,t,e,i,s){let r=Math.floor(e);for(let h=0;h<12&&r>0&&!df(Math.floor(t),r-1,Math.floor(i));h++)r--;let o=Xp(t,i,r),a=o?o.h:r,c=Math.max(0,e-a);n.position.set(t,a+.05,i),o?zu.set(-o.gx,1,-o.gz).normalize():zu.set(0,1,0),n.quaternion.setFromUnitVectors(Z1,zu);let l=s*de(1-c*.12,.3,1);n.scale.set(l,l,1),n.visible=c<10}function nm(n,t,e,i,s){return{x:n,y:t,z:e,w:i,h:s,vx:0,vy:0,vz:0,onGround:!1,rot:0,anim:0,stepUp:0}}function Jo(n,t,e,i,s){let r=Math.floor(n-i/2),o=Math.floor(n+i/2-1e-4),a=Math.floor(t),c=Math.floor(t+s-1e-4),l=Math.floor(e-i/2),h=Math.floor(e+i/2-1e-4);for(let u=a;u<=c;u++)for(let f=l;f<=h;f++)for(let d=r;d<=o;d++)if(df(d,u,f))return!0;return!1}function Ip(n,t,e){let i=t==="x"?n.vx:n.vz;if(!i)return;let s=t==="x"?n.x+i*e:n.x,r=t==="z"?n.z+i*e:n.z;if(!Jo(s,n.y,r,n.w,n.h)){n.x=s,n.z=r;return}if(n.onGround&&!Jo(s,n.y+1.01,r,n.w,n.h)&&!Jo(n.x,n.y+1.01,n.z,n.w,n.h)){n.x=s,n.z=r,n.y+=1.01,n.stepUp+=1.01,n.gOff=(n.gOff||0)-1.01;return}let o=t==="x"?s:r,a=i>0?Math.floor(o+n.w/2)-n.w/2-.001:Math.floor(o-n.w/2)+1+n.w/2+.001;t==="x"?(n.x=a,n.vx=0):(n.z=a,n.vz=0),n.blocked=!0}function sf(n,t,e=!0){e&&(n.vy=Math.max(n.vy-n1*t,-r1)),n.blocked=!1,Ip(n,"x",t),Ip(n,"z",t);let i=n.onGround;n.onGround=!1;let s=n.y+n.vy*t;Jo(n.x,s,n.z,n.w,n.h)?(n.vy<0?(n.y=Math.floor(s)+1+.001,n.onGround=!0,!i&&n.vy<-16&&n===Z&&fs(n.x,n.y+1.5,n.z,"bonk","#fff")):n.y=Math.floor(s+n.h)-n.h-.001,n.vy=0):n.y=s,n.stepUp=Math.max(0,n.stepUp-t*8)}function J1(n,t,e){let i=Math.floor(e);for(;i>0;i--)if(df(Math.floor(n),i-1,Math.floor(t)))return i;return 0}var xs,im;function sm(n,t,e){let i=nm(n,t,e,.6,1.55);return Object.assign(i,{swing:0,jumpLock:0,thinkT:4,say:null,sayT:0,thought:null,thoughtT:0,using:null,blink:2}),i}function K1(){for(let t of yi)_e.remove(t.model),_e.remove(t.shadow);yi=[];let n=oa(Gi+77);gs.forEach((t,e)=>{let i=e/gs.length*Math.PI*2+n(),s=t.still?5.5:7+n()*10,r=de(Oe.x+Math.cos(i)*s,3,Gt-3),o=de(Oe.z+Math.sin(i)*s,3,ce-3),a=ds[Math.floor(r)+Gt*Math.floor(o)];for(let h=a;h>0;h--)if(Zn(Math.floor(r),h,Math.floor(o))===$.GRASS&&!Un(Math.floor(r),h+1,Math.floor(o))&&!Un(Math.floor(r),h+2,Math.floor(o))){a=h;break}let c=a+1.2+(t.fly?2:0),l=nm(r,c,o,.7,t.h);Object.assign(l,{type:e,kind:t.kind,name:t.name,think:0,dir:null,say:null,sayT:0,phase:n()*10,id:"c"+e}),l.model=$1(t.kind),_e.add(l.model),l.shadow=tm(),yi.push(l)})}function j1(n,t){let e=gs[n.type];n.think-=t,n.think<=0&&(n.think=1.5+Math.random()*3,n.dir=e.still||Math.random()<.35?null:Math.random()*Math.PI*2);let i=e.kind==="snail"?.7:e.kind==="jelly"?1.4:e.kind==="golem"?1.1:e.kind==="sack"?1.2:e.kind==="bunny"?2.3:1.9;n.dir!==null?(n.vx=Math.sin(n.dir)*i,n.vz=Math.cos(n.dir)*i):n.vx=n.vz=0;let s=Z.x-n.x,r=Z.z-n.z,o=Math.hypot(s,r),a=e.kind==="golem"&&o<3.2,c=n.dir!==null?n.dir:a?Math.atan2(-s,-r):o<6?Math.atan2(s,r):n.rot;if(n.rot=rf(n.rot,c,t*5),e.fly){n.phase+=t,sf(n,t,!1);let l=J1(n.x,n.z,n.y+1);n.vy=(l+2.2+Math.sin(n.phase*1.6)*.6-n.y)*1.8}else sf(n,t),n.blocked&&n.onGround&&!e.still&&(n.vy=8),e.kind==="jelly"&&n.onGround&&Math.random()<t*.5&&(n.vy=7),e.kind==="bunny"&&n.onGround&&n.dir!==null&&Math.random()<t*2.5&&(n.vy=5.5);n.dir!==null&&n.blocked&&(n.think=0),n.anim+=t*(n.dir!==null?8:2),n.sayT>0?n.sayT-=t:n.say=null,o<6&&!n.say&&Math.random()<t*.12&&(n.say=ke(e.lines),n.sayT=4)}function rf(n,t,e){let i=(t-n+Math.PI)%(Math.PI*2)-Math.PI;return i<-Math.PI&&(i+=Math.PI*2),n+i*Math.min(1,e)}function Q1(n,t,e){let i=n.model,s=i.userData.parts;qp(n,e,!!gs[n.type].fly),i.position.set(n.x,n.y+n.gOff,n.z),i.rotation.y=n.rot;let r=n.dir!==null;switch(n.kind){case"teapot":s.body.position.y=r?Math.abs(Math.sin(n.anim))*.06:0,s.body.rotation.z=Math.sin(n.anim)*.08,s.legs&&(s.legs[0].rotation.x=Math.sin(n.anim)*.6,s.legs[1].rotation.x=-Math.sin(n.anim)*.6);break;case"jelly":{let o=1+Math.sin(t*6+n.phase)*.07+(n.onGround?0:.12);s.body.scale.set(1/Math.sqrt(o),o,1/Math.sqrt(o)),s.eye.position.x=Math.sin(t*1.3+n.phase)*.18,s.eye.position.y=.4+Math.cos(t*1.7)*.15,s.eye.rotation.y=Math.sin(t*.9)*.8;break}case"moth":s.wings[0].rotation.y=Math.sin(t*18)*.7,s.wings[1].rotation.y=-Math.sin(t*18)*.7,s.body.rotation.x=.15;break;case"sock":s.body.position.y=n.onGround?Math.abs(Math.sin(n.anim*.8))*.15:.1,s.body.rotation.z=Math.sin(n.anim)*.1;break;case"snail":s.body.position.y=Math.sin(t*2+n.phase)*.03;break;case"golem":{let o=Math.sin(n.anim*.7);s.body.position.y=r?Math.abs(o)*.05:0,s.body.rotation.z=o*.05,s.arms[0].rotation.x=o*.5,s.arms[1].rotation.x=-o*.5,s.legs[0].position.z=o*.08,s.legs[1].position.z=-o*.08;let a=Math.sin(t*.9+n.phase)>.97;s.eyes.forEach(c=>{c.scale.y=a?.1:.7});break}case"sack":{let o=Math.sin(n.anim*.8);s.body.rotation.z=r?o*.14:Math.sin(t*1.3+n.phase)*.04,s.body.position.y=r?Math.abs(o)*.06:0,s.arms[0].rotation.x=o*.6,s.arms[1].rotation.x=-o*.6,s.legs[0].position.z=.04+o*.07,s.legs[1].position.z=.04-o*.07,s.btn.rotation.z=.2+Math.sin(t*.6+n.phase)*.3;break}case"bunny":{let o=!n.onGround;s.body.scale.set(1,o?1.08:1-Math.max(0,Math.sin(t*3+n.phase))*.03,1),s.ears[0].rotation.z=.2+(o?-.25:Math.sin(t*2.1+n.phase)*.1),s.ears[1].rotation.z=-.2+(o?.25:Math.sin(t*1.7+n.phase)*.15)-.25,s.head.rotation.z=Math.sin(t*.8+n.phase)*.12;break}case"oracle":s.body.position.y=.52+Math.sin(t*1.4+n.phase)*.015,s.body.rotation.z=Math.sin(t*.7+n.phase)*.05,s.orb.rotation.y=t*1.3,s.orb.children[0].position.y=.45+Math.sin(t*2.2)*.08,s.orb.children[0].rotation.y=t*3,s.feathers.forEach((o,a)=>{o.scale.y=1+Math.sin(t*3+a)*.08});break;case"ghost":s.body.rotation.z=Math.sin(t*1.5+n.phase)*.1,s.skirt.forEach((o,a)=>{o.position.y=.03+Math.sin(t*5+a)*.04});break}if(s.eye&&!r&&Math.hypot(Z.x-n.x,Z.z-n.z)<7){let o=new P(Z.x,Z.y+1.2,Z.z);s.eye.lookAt(o)}em(n.shadow,n.x,n.y,n.z,.9)}var rm=500,xi=new yc(new Bi(.75,0),new De,rm);xi.instanceMatrix.setUsage(fp);xi.setColorAt(0,new Ut);xi.frustumCulled=!1;_e.add(xi);var Hi=[],Pp=new ae,Dp=new ii,om=new P,tM=new P,WM=new Ut,Lp=new Dn;function ra(n,t,e,i,s={}){Hi.length>=rm&&Hi.shift(),Hi.push({x:n,y:t,z:e,vx:(Math.random()-.5)*(s.spread??4),vy:Math.random()*(s.up??4)+1,vz:(Math.random()-.5)*(s.spread??4),life:.7+Math.random()*.6,max:1.3,color:new Ut(i),size:s.size??.08+Math.random()*.08,grav:s.grav??14,spin:Math.random()*10})}function _i(n,t,e,i,s=10,r){for(let o=0;o<s;o++)ra(n,t,e,Array.isArray(i)?ke(i):i,r)}function no(n){_i(Z.x,Z.y+1.4,Z.z,["#ff5fb7","#ffe066","#7bffb2","#34d0ff","#9b5bff","#ff8a3d"],n,{spread:9,up:9,size:.12,grav:10})}function eM(n){for(let t=Hi.length-1;t>=0;t--){let e=Hi[t];e.vy-=e.grav*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.life-=n,e.life<=0&&Hi.splice(t,1)}for(let t=0;t<Hi.length;t++){let e=Hi[t],i=e.size*de(e.life/(e.max*.4),0,1);Lp.set(e.spin*e.life,e.spin*e.life*.7,0),Dp.setFromEuler(Lp),Pp.compose(om.set(e.x,e.y,e.z),Dp,tM.set(i,i,i)),xi.setMatrixAt(t,Pp),xi.setColorAt(t,e.color)}xi.count=Hi.length,xi.instanceMatrix.needsUpdate=!0,xi.instanceColor&&(xi.instanceColor.needsUpdate=!0)}var _f=Rt("#labels"),Jc=[];function fs(n,t,e,i,s){let r=document.createElement("div");r.className="float",r.textContent=i,r.style.color=s,_f.appendChild(r),Jc.push({el:r,x:n,y:t,z:e,life:1.5})}var Hu={};function Up(n){if(!Hu[n]){let t=document.createElement("div");t.className="bubble",_f.appendChild(t),Hu[n]=t}return Hu[n]}var Gu={};function nM(n){if(!Gu[n]){let t=document.createElement("div");t.className="nametag",_f.appendChild(t),Gu[n]=t}return Gu[n]}var Br=new P;function iM(n,t,e){return Br.set(n,t,e).project(pn),Br.z>1||Br.z<-1?null:[(Br.x*.5+.5)*Yo,(-Br.y*.5+.5)*Zo]}function Vo(n,t,e,i,s,r=22){let o=pn.position.distanceTo(Br.set(t,e,i)),a=s&&o<r?iM(t,e,i):null;if(!a){n.style.display="none";return}n.style.display="block",n.style.transform=`translate(${a[0]}px, ${a[1]}px) translate(-50%, -100%)`}function sM(n){for(let e=Jc.length-1;e>=0;e--){let i=Jc[e];if(i.life-=n,i.y+=n*1.2,i.life<=0){i.el.remove(),Jc.splice(e,1);continue}Vo(i.el,i.x,i.y,i.z,!0,40),i.el.style.opacity=de(i.life/.6,0,1)}let t=Up("player");Z.sayT>0&&Z.say?(t.textContent=Z.say,t.classList.remove("thought"),Vo(t,Z.x,Z.y+2.1,Z.z,!0,40)):Z.thoughtT>0&&Z.thought?(t.textContent=Z.thought,t.classList.add("thought"),Vo(t,Z.x,Z.y+2.1,Z.z,!0,40)):t.style.display="none";for(let e of yi){let i=Up(e.id),s=e.y+gs[e.type].h+.5;e.say&&e.sayT>0?(i.textContent=e.say,Vo(i,e.x,s,e.z,!0)):i.style.display="none";let r=nM(e.id),o=li.find(c=>c.critter===e.type);r.textContent=(o?"\u2757 ":"")+e.name,r.classList.toggle("req",!!o);let a=Math.hypot(e.x-Z.x,e.z-Z.z)<5;Vo(r,e.x,s-.1,e.z,(a||o)&&!(e.say&&e.sayT>0),o?30:22)}}function $i(n,t=1){nn[n]=(nn[n]||0)+t,nn[n]<=0&&delete nn[n],ca=!0}function am(n){for(let t in n)if((nn[t]||0)<n[t])return!1;return!0}function rM(){let n=0;for(let t of hi)n+=ee[t.id];return n/hi.length}function vf(){return Math.max(te("grin")?1:0,.5+rM()/100)}function of(n=kn){return 40+n*35}function cm(n){for(qs+=n;qs>=of();)qs-=of(),kn++,Be(`\u{1F389} LEVEL ${kn}! Your gremlin feels taller (it isn't).`,"gold"),Be("\u{1F9EC} +1 Mutation Point. Press K to grow something new.","pink"),no(50),ze("level");Bn=!0}function ll(n,t,e,i=!1){let s=i?(te("grin")?1.25:1)*(vi("coin")?1.15:1):1,r=Math.max(1,Math.round(n*vf()*s));return ui+=r,cm(t),Be(`${e} +${r}\u{1FA99} +${t}xp`,"green"),fs(Z.x,Z.y+2,Z.z,`+${r}\u{1FA99}`,"#ffe066"),Bn=!0,r}function $r(n){let t=qr.filter(([,o])=>!$n[o]),e=t.length&&Math.random()<.8?t:qr,[i,s]=ke(e),r=!$n[s];$n[s]=($n[s]||0)+1,Be(`${i} ${r?"NEW ODDITY":"Oddity"}: ${s}${n?" \u2014 "+n:""}`,"pink"),r&&uf()%4===0&&Be("\u{1F9EC} Four new oddities! +1 Mutation Point (K).","pink"),ee.weird=de(ee.weird+15,0,100)}var Vu={};function Xr(n,t=1){let e=Math.min(255,(n>>16&255)*t)|0,i=Math.min(255,(n>>8&255)*t)|0,s=Math.min(255,(n&255)*t)|0;return`rgb(${e},${i},${s})`}function oM(n){if(Vu[n])return Vu[n];let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=On[n],s=(o,a,c=2.5)=>{e.beginPath(),e.moveTo(...o[0]);for(let l of o.slice(1))e.lineTo(...l);e.closePath(),e.fillStyle=a,e.fill(),c&&(e.lineWidth=c,e.strokeStyle="#2b1347",e.stroke())};if($s[n]){let o=n===$.LAMP?10115626:i.c,a=n===$.LAMP?16765803:i.c,c=[[33,6],[58,18],[31,31],[7,20]],l=[[7,20],[31,31],[32,59],[6,46]],h=[[31,31],[58,18],[57,46],[32,59]];s(c,Xr(o)),s(l,Xr(a,.82)),s(h,Xr(a,.68)),n===$.LAMP&&(e.fillStyle="#5a2a10",e.fillRect(12,34,5,5),e.fillRect(22,38,5,5),e.fillRect(14,46,12,3),e.fillRect(38,38,5,5),e.fillRect(48,34,5,5)),n===$.BRICK&&(e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(10,30),e.lineTo(28,50),e.moveTo(36,50),e.lineTo(54,30),e.stroke()),n===$.PLANK&&(e.strokeStyle="#8a5a3a",e.lineWidth=2,e.beginPath(),e.moveTo(9,33),e.lineTo(30,45),e.moveTo(34,45),e.lineTo(55,32),e.stroke())}else{let o=[[30,4],[52,12],[60,34],[48,57],[22,60],[5,42],[9,16]],a=[28,30],c=[];for(let u=0;u<o.length;u++){let f=o[u],d=o[(u+1)%o.length],p=(f[0]+d[0])/2-32,x=(f[1]+d[1])/2-32,g=1.08-Math.max(0,(p+x)/70)*.55;c.push([[a,f,d],g])}let l=n===$.GRASS?ol[0]:i.c;for(let[u,f]of c)s(u,Xr(l,f),0);e.lineWidth=1,e.strokeStyle="rgba(43,19,71,0.35)";for(let u of o)e.beginPath(),e.moveTo(...a),e.lineTo(...u),e.stroke();e.beginPath(),e.moveTo(...o[0]);for(let u of o.slice(1))e.lineTo(...u);e.closePath(),e.lineWidth=3,e.strokeStyle="#2b1347",e.stroke();let h=(u,f)=>{e.fillStyle=u;for(let[d,p,x]of f)e.beginPath(),e.moveTo(d,p-x),e.lineTo(d+x,p),e.lineTo(d,p+x),e.lineTo(d-x,p),e.fill()};(n===$.CAP||n===$.CAPB)&&h("#fff",[[24,18,5],[42,24,4],[17,40,4],[40,44,5]]),n===$.CHEESE&&h("#f2b630",[[30,18,5],[17,40,4],[45,38,4]]),n===$.SOCK&&h("#ff6fb5",[[22,22,5],[40,40,5]]),n===$.GLITTER&&h("#fff7a8",[[22,20,4],[40,26,3],[30,44,4],[47,44,3]])}let r=t.toDataURL();return Vu[n]=r,r}function hl(n){let t=sn[n];return t?t.kind==="block"?`<img src="${oM(t.block)}" alt="">`:t.icon||"\u2754":"\u2754"}function lm(){let n=["pick","dirt","stone","plank","brick","wood","cheese","cap","capb","goo","lamp","bun","joke","soap","nap","pickle"],t=Object.keys(Fe).map(r=>"f_"+r),e=Qe[vn];Qe=["pick"];for(let r of[...t,...n])r!=="pick"&&nn[r]>0&&Qe.push(r);Qe=Qe.slice(0,12);let i=Qe.indexOf(e);vn=i>=0?i:de(vn,0,Qe.length-1),Rt("#hotbar").innerHTML=Qe.map((r,o)=>`<div class="slot ${o===vn?"sel":""}" data-i="${o}" title="${$e(sn[r].name)}">
    ${o<9?`<span class="key">${o+1}</span>`:""}${hl(r)}${r!=="pick"?`<span class="cnt">${nn[r]}</span>`:""}</div>`).join("");let s=sn[Qe[vn]];Rt("#tooltip").textContent=s.name+(s.kind==="furn"?" \u2014 R to rotate":""),ca=!1,aM()}Rt("#hotbar").addEventListener("click",n=>{let t=n.target.closest(".slot");t&&(vn=+t.dataset.i,ca=!0)});function aM(){if(!xs)return;let n=xs.userData,t=sn[Qe[vn]];n.tool.visible=t.kind==="tool",n.held.visible=t.kind==="block",t.kind==="block"&&(n.held.material=J(On[t.block].top??On[t.block].c))}function _s(n,t){let e=Fe[n];return t%2?{w:e.d,h:e.h,d:e.w}:{w:e.w,h:e.h,d:e.d}}function hm(n){let t=_s(n.type,n.r),e=[];for(let i=n.x;i<n.x+t.w;i++)for(let s=n.y;s<n.y+t.h;s++)for(let r=n.z;r<n.z+t.d;r++)e.push([i,s,r]);return e}function um(n,t,e,i,s){let r=_s(n,s);for(let a=0;a<r.w;a++)for(let c=0;c<r.d;c++){if(!An(t+a,e,i+c)||!Un(t+a,e-1,i+c))return!1;for(let l=0;l<r.h;l++){let h=Zn(t+a,e+l,i+c);if(!An(t+a,e+l,i+c)||h!==$.AIR&&h!==$.DECO||Js.has(le(t+a,e+l,i+c)))return!1}}let o=[Z,...yi];for(let a of o)if(a.x+a.w/2>t&&a.x-a.w/2<t+r.w&&a.z+a.w/2>i&&a.z-a.w/2<i+r.d&&a.y<e+r.h&&a.y+a.h>e)return!1;return!0}function Mf(n){for(let[t,e,i]of hm(n))Zn(t,e,i)===$.DECO&&tl(t,e,i,$.AIR),Js.add(le(t,e,i));n.t=Math.random()*10,n.group=lM(n),_e.add(n.group),ps.push(n)}function cM(n){for(let[t,e,i]of hm(n))Js.delete(le(t,e,i));_e.remove(n.group),ps.splice(ps.indexOf(n),1)}function fm(n,t,e){return Js.has(le(n,t+1,e))}function lM(n){let t=Fe[n.type],{w:e,h:i,d:s}=t,r=new Tt,o=_s(n.type,n.r);r.position.set(n.x+o.w/2,n.y,n.z+o.d/2),r.rotation.y=-n.r*Math.PI/2;let a=new Tt;a.position.set(-e/2,0,-s/2),r.add(a);let c=[];switch(n.type){case"board":{for(let p of[.3,1.7])F(ye(.14,2.7,.14),J(9067066),p,1.35,.5,a);F(ye(1.9,1.3,.14),J(13208410),1,2.05,.5,a),[16777215,16769126,8126386,16752098,9430015].forEach((p,x)=>{let g=F(ye(.36,.3,.02),J(p),.45+x%3*.55,2.3-Math.floor(x/3)*.48,.58,a);g.rotation.z=(Qt(x,1,2,3)-.5)*.4,g.userData.noOutline=!0});let h=F(Ot(.08,8,6),J(16726891),1.8,2.65,.6,a);h.userData.noOutline=!0;let u=new Tt;u.position.set(1,2.78,.5),a.add(u),F(Ot(.12,10,8),J(3809376),0,.08,0,u);let f=F(tn(.12,.3,3),J(3809376),-.18,.08,0,u),d=F(tn(.12,.3,3),J(3809376),.18,.08,0,u);f.rotation.z=Math.PI/2,d.rotation.z=-Math.PI/2;for(let p of[-1,1]){let x=F(Ot(.03,6,4),Ee(16769126),p*.05,.12,.11,u);x.userData.noOutline=!0,F(tn(.03,.08,4),J(3809376),p*.07,.22,0,u)}c.push(p=>{let x=Math.sin(p*3)>.8?Math.sin(p*30)*.5:0;f.rotation.x=x,d.rotation.x=-x,h.visible=Fn.length>0,h.scale.setScalar(1+Math.sin(p*6)*.2)});break}case"desk":{F(ye(1.9,.12,.9),J(13208410),1,.95,.5,a);for(let[d,p]of[[.15,.15],[1.85,.15],[.15,.85],[1.85,.85]])F(ye(.1,.9,.1),J(9067066),d,.45,p,a);let l=new Tt;l.position.set(.6,1.01,.5),a.add(l),F(Ot(.22,14,10),J(6080726),0,.18,0,l).scale.y=.8;let h=F(fe(.03,.05,.22,6),J(6080726),.24,.24,0,l);h.rotation.z=-.9,F(fe(.1,.12,.05,10),J(16752591),0,.36,0,l);let u=Ge(.07,12596858);u.position.set(0,.2,.18),l.add(u),F(ye(.4,.04,.3),J(16774890),1.35,1.03,.5,a),F(fe(.05,.05,.2,8),J(16774890),1.7,1.11,.3,a);let f=F(Ot(.05,6,6),Ee(16762977),1.7,1.26,.3,a);f.userData.noOutline=!0,c.push(d=>{l.rotation.z=Ye?Math.sin(d*20)*.06:0,f.scale.y=1.2+Math.sin(d*13)*.3,Ye&&Math.random()<.15&&ra(n.x+(n.r%2?.5:.6),n.y+1.6,n.z+.5,"#ffffff",{spread:.4,up:1.5,grav:-1,size:.12})});break}case"bed":{F(ye(2.9,.5,1.8),J(7028640),1.5,.3,1,a),F(ye(2.95,.08,1.85),J(16752591),1.5,.56,1,a).userData.noOutline=!0,F(ye(.18,1,1.9),J(7028640),.1,.55,1,a);let l=F(ye(.04,.4,.08),J(16752591),0,.65,1,a);l.userData.noOutline=!0,F(ye(.04,.08,.26),J(16752591),0,.72,1,a).userData.noOutline=!0,F(ye(.45,.2,1.2),J(16774890),.5,.68,1,a);let h=[];for(let u=0;u<6;u++){let f=[];for(let p=0;p<=10;p++)f.push(new P(.8+p*.2,.66+Math.sin(p*1.4+u)*.05,.35+u*.26+Math.sin(p*.9+u*2)*.08));let d=F(new Os(new ls(f),30,.05,6),J(16765286),0,0,0,a);h.push(d)}c.push(u=>h.forEach((f,d)=>{f.position.y=Math.sin(u*2+d)*.02}));break}case"fridge":{F(ye(.9,1.9,.9),J(10479568),.5,.95,.5,a),F(ye(.92,.04,.02),Ee(Nn),.5,1.25,.96,a).userData.noOutline=!0,F(ye(.06,.4,.06),J(2822983),.82,1.55,.97,a);let l=Ge(.1);l.position.set(.3,.95,.94),a.add(l);let h=Ge(.13);h.position.set(.62,.98,.94),a.add(h);let u=new Tt;u.position.set(.48,.6,.95),a.add(u),F(ye(.5,.16,.02),Ee(5902384),0,0,0,u).userData.noOutline=!0;for(let p=0;p<5;p++)F(tn(.04,.08,4),J(16777215),-.2+p*.1,.05,.02,u).rotation.x=Math.PI;let f=F(ye(.22,.26,.08),J(15245392),.35,1.95,.5,a),d=F(ye(.22,.26,.08),J(15245392),.65,1.95,.5,a);c.push(p=>{f.position.y=1.95+Math.max(0,Math.sin(p*1.5))*.35,d.position.y=1.95+Math.max(0,Math.sin(p*1.5+1))*.3,u.scale.y=1+Math.max(0,Math.sin(p*3))*.8});break}case"tv":{F(ye(1.8,1.3,.85),J(16751194),1,.85,.5,a);let l=F(new ki(1.2,.9),new De({color:16777215}),.85,.88,.93,a);l.userData.noOutline=!0;let h=new Tt;h.position.set(.85,.88,.94),a.add(h);for(let f of[-1,1])F(ye(.12,.16,.01),Ee(Nn),f*.22,.12,0,h).userData.noOutline=!0;let u=F(new ri(.16,16,Math.PI,Math.PI),Ee(Nn),0,-.05,0,h);u.userData.noOutline=!0;for(let f of[1.1,.75])F(fe(.06,.06,.05,10),J(2822983),1.65,f,.93,a).rotation.x=Math.PI/2;for(let f of[-1,1]){let d=F(fe(.02,.02,.7,5),J(2822983),1+f*.25,1.75,.5,a);d.rotation.z=-f*.5,F(Ot(.06,6,4),J(16736183),0,.35,0,d)}for(let f of[.3,1.7])F(ye(.12,.2,.12),J(2822983),f,.1,.5,a);c.push(f=>{l.material.color.setHSL(f*.2%1,.8,.75),u.scale.y=1+Math.abs(Math.sin(f*10))*.6,h.rotation.z=Math.sin(f*5)*.1});break}case"tub":{F(ye(2.7,.75,1.7),J(16777215),1.5,.5,1,a);let l=F(new ki(2.5,1.5),new De({color:10478591}),1.5,.84,1,a);l.rotation.x=-Math.PI/2,l.userData.noOutline=!0;for(let[d,p]of[[.3,.3],[2.7,.3],[.3,1.7],[2.7,1.7]])F(Ot(.12,8,6),J(16766011),d,.1,p,a);let h=[];for(let d=0;d<9;d++){let p=F(Ot(.12+d%3*.05,10,8),new zi({color:new Ut().setHSL(.5+d*.05,.8,.85),gradientMap:qi,transparent:!0,opacity:.8}),.5+d%5*.5,.95,.5+Math.floor(d/5)*.7,a);p.userData.noOutline=!0,h.push(p)}let u=new Tt;u.position.set(2.2,.9,1.2),a.add(u),F(Ot(.16,10,8),J(16766011),0,0,0,u).scale.set(1.2,.8,1),F(Ot(.1,10,8),J(16766011),0,.17,.08,u),F(tn(.04,.1,6),J(16747069),0,.15,.2,u).rotation.x=Math.PI/2;let f=Ge(.045,12596858);f.position.set(.05,.21,.15),u.add(f),c.push(d=>{h.forEach((p,x)=>{p.position.y=.95+Math.abs(Math.sin(d*1.5+x))*.25}),u.rotation.y=Math.sin(d*.7)*.6,u.position.y=.9+Math.sin(d*2)*.03,f.lookAt(Z.x,Z.y+1.2,Z.z)});break}case"weirdo":{F(ye(1.8,1.1,.85),J(10185727),1,.55,.5,a),F(new hs(.7,20,12,0,Math.PI*2,0,Math.PI/2),new zi({color:12582888,gradientMap:qi,transparent:!0,opacity:.45}),1,1.1,.5,a).userData.noOutline=!0;let l=F(new Dc(.3,.08,64,8,2,3),J(16736183),1,1.6,.5,a),h=[];for(let f=0;f<4;f++){let d=F(Ot(.07,8,6),Ee(16769126),.35+f*.43,.8,.94,a);d.userData.noOutline=!0,h.push(d)}let u=Ge(.16,2792847);u.position.set(1,.4,.93),a.add(u),c.push(f=>{l.rotation.x=f*1.3,l.rotation.y=f*.9,h.forEach((d,p)=>d.material=Ee(Math.sin(f*6+p)>0?16769126:16736183)),u.lookAt(Z.x,Z.y+1.2,Z.z)});break}case"disco":{F(fe(.12,.16,1.1,10),J(16050902),.5,.55,.5,a);let l=new De({color:16736183}),h=F(new hs(.48,18,10,0,Math.PI*2,0,Math.PI/2),l,.5,1.05,.5,a);h.scale.y=.75;for(let f=0;f<5;f++){let d=f/5*Math.PI*2;F(Ot(.07,6,4),J(16777215),.5+Math.cos(d)*.3,1.25,.5+Math.sin(d)*.3,a).userData.noOutline=!0}let u=Ge(.09);u.position.set(.5,.75,.62),a.add(u),c.push(f=>{l.color.setHSL(f*.3%1,.9,.65),h.rotation.y=f*2,u.scale.y=Math.sin(f*1.7)>.95?.1:1});break}}return Kr(a),r.userData.anim=c,r.userData.furn=n,r.traverse(l=>{l.userData.furnRef=n}),r}var Ae={},se={x:0,y:0,l:!1,orbit:!1,lastX:0,lastY:0,inside:!1},Rn=null,Tn=.6,wn=.42,ys=9,Xc=9,qo=new P;window.addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||n.target.tagName==="SELECT"){n.key==="Escape"&&(n.target.blur(),Qr());return}let t=n.key.toLowerCase();if(Ae[t]=!0,!!Zs){if(t==="escape")Qr();else if(t==="t")zs("tasks");else if(t==="f")zs("focus");else if(t==="b")zs("shop");else if(t==="o"||t==="i")zs("odd");else if(t==="h"||t==="?")zs("help");else if(t==="k")zs("mut");else if(t==="e")wf();else if(t==="r")ea=(ea+1)%4;else if(/^[1-9]$/.test(t)){let e=+t-1;e<Qe.length&&(vn=e,ca=!0)}[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(t)&&n.preventDefault()}});window.addEventListener("keyup",n=>{Ae[n.key.toLowerCase()]=!1});window.addEventListener("blur",()=>{for(let n in Ae)Ae[n]=!1;se.l=se.orbit=!1});var on=null;ms.addEventListener("pointermove",n=>{let t=n.clientX-se.lastX,e=n.clientY-se.lastY;se.x=n.clientX,se.y=n.clientY,se.inside=!0,on&&n.pointerType!=="mouse"?(Math.hypot(n.clientX-on.sx,n.clientY-on.sy)>10&&(on.drag=!0,clearTimeout(on.timer),se.l=!1),on.drag&&(Tn-=t*.008,wn=de(wn+e*.006,.05,1.45))):se.orbit&&(Tn-=t*.006,wn=de(wn+e*.005,.05,1.45)),se.lastX=n.clientX,se.lastY=n.clientY});ms.addEventListener("pointerdown",n=>{if(fl(),se.x=se.lastX=n.clientX,se.y=se.lastY=n.clientY,ms.setPointerCapture(n.pointerId),n.pointerType!=="mouse"){on={sx:n.clientX,sy:n.clientY,drag:!1,held:!1},on.timer=setTimeout(()=>{on&&!on.drag&&(on.held=!0,se.l=!0)},220);return}if(n.button===2||n.button===1){se.orbit=!0;return}se.l=!0,se.shift=n.shiftKey,bf(),pm(),!n.shiftKey&&sn[Qe[vn]].kind!=="tool"&&(Sf(!0),Yr=.3)});ms.addEventListener("pointerup",n=>{if(n.pointerType!=="mouse"&&on){clearTimeout(on.timer),!on.drag&&!on.held&&(bf(),pm(),hM()),on=null,se.l=!1,ie=null;return}n.button===2||n.button===1?se.orbit=!1:(se.l=!1,ie=null)});ms.addEventListener("pointercancel",()=>{se.l=se.orbit=!1,ie=null,on=null});ms.addEventListener("contextmenu",n=>n.preventDefault());ms.addEventListener("wheel",n=>{ys=de(ys*(n.deltaY>0?1.12:.89),3.5,22),n.preventDefault()},{passive:!1});var ha=(n,t)=>{let e=Rt(n),i=r=>{r.preventDefault(),Ae[t]=!0,fl()},s=r=>{r.preventDefault(),Ae[t]=!1};e.addEventListener("pointerdown",i),e.addEventListener("pointerup",s),e.addEventListener("pointerleave",s),e.addEventListener("pointercancel",s)};ha("#tL","a");ha("#tR","d");ha("#tU","w");ha("#tD","s");ha("#tJ"," ");Rt("#tE").addEventListener("pointerdown",n=>{n.preventDefault(),wf()});var qc=new Fc,Np=new ot,wt=null;function dm(){return new P(Z.x,Z.y+.9,Z.z)}function ul(n,t,e){return dm().distanceTo(om.set(n+.5,t+.5,e+.5))<=zp()}function bf(){if(wt=null,Rn||!se.inside)return;Np.set(se.x/Yo*2-1,-(se.y/Zo)*2+1),qc.setFromCamera(Np,pn);let n=qc.ray.origin,t=qc.ray.direction,e=Zp(n,t,60),s=qc.intersectObjects(ps.map(r=>r.group),!0).filter(r=>!r.object.userData.isOutline)[0];s&&(!e||s.distance<e.t)?wt={kind:"furn",f:s.object.userData.furnRef,dist:s.distance}:e&&(wt={kind:"block",...e})}var Yr=0;function pm(){if(Rn)return;let n=sn[Qe[vn]];if(n&&n.kind==="food"){if(ee[n.need]>=99){Be(`Your gremlin is already full of ${hi.find(t=>t.id===n.need).name.toLowerCase()}.`);return}ee[n.need]=de(ee[n.need]+n.amt,0,100),$i(Qe[vn],-1),ze("chomp"),fs(Z.x,Z.y+1.9,Z.z,ke(["nom","yum!","ooh","mmm","snrk"]),"#fff"),_i(Z.x,Z.y+1.2,Z.z,hi.find(t=>t.id===n.need).color,10),Bn=!0}}function hM(){Yr=0,Sf(!0)}function Sf(n){if(!wt||Yr>0&&!n)return;let t=Qe[vn],e=sn[t];if(e.kind==="block"&&wt.kind==="block"){let i=wt.b===$.DECO?[wt.x,wt.y,wt.z]:[wt.x+wt.n[0],wt.y+wt.n[1],wt.z+wt.n[2]],[s,r,o]=i;if(!An(s,r,o)||!ul(s,r,o))return;let a=Zn(s,r,o);if(a!==$.AIR&&a!==$.DECO||Js.has(le(s,r,o)))return;for(let c of[Z,...yi])if(c.x+c.w/2>s&&c.x-c.w/2<s+1&&c.z+c.w/2>o&&c.z-c.w/2<o+1&&c.y<r+1&&c.y+c.h>r)return;tl(s,r,o,e.block),$i(t,-1),ze("place"),Yr=.22,_i(s+.5,r+.5,o+.5,"#ffffff",5,{size:.06})}else if(e.kind==="furn"){let i=mm();if(!i||!i.ok)return;Mf({type:e.furn,x:i.x,y:i.y,z:i.z,r:ea}),$i(t,-1),ze("place"),Yr=.4;let s=Fe[e.furn];Be(`Placed ${s.name}! ${s.action!=="decor"?"Walk up to it and press E.":""}`),_i(i.x+1,i.y+.5,i.z+.5,["#ff9de2","#ffe066","#7bffb2"],18,{spread:5})}}function mm(){let n=sn[Qe[vn]];if(!n||n.kind!=="furn"||!wt||wt.kind!=="block")return null;let t=wt.x+wt.n[0],e=wt.y+wt.n[1],i=wt.z+wt.n[2];wt.b===$.DECO&&(t=wt.x,e=wt.y,i=wt.z);let s=_s(n.furn,ea),r=t-Math.floor((s.w-1)/2),o=i-Math.floor((s.d-1)/2),a=ul(t,e,i)&&um(n.furn,r,e,o,ea);return{x:r,y:e,z:o,D:s,ok:a}}function uM(n){if(Yr-=n,Rn||!se.l){ie=null;return}let t=sn[Qe[vn]];if(!(t.kind==="tool"||se.shift||Ae.shift)){t.kind==="block"&&Sf(!1),ie=null;return}if(!wt){ie=null;return}if(wt.kind==="furn"){let c=wt.f;if(dm().distanceTo(c.group.position)>zp()+1)return;(!ie||ie.f!==c)&&(ie={f:c,prog:0}),ie.prog+=n/.8,Z.swing+=n*14,Math.random()<n*10&&_i(c.group.position.x,c.y+.6,c.group.position.z,"#ffffff",1),ie.prog>=1&&(cM(c),$i("f_"+c.type,1),ze("pop"),Be(`Picked up ${Fe[c.type].name}`),ie=null);return}let{x:i,y:s,z:r,b:o}=wt;if(!ul(i,s,r)||o===$.BEDROCK){ie=null;return}if(fm(i,s,r)){ie||Be("Something is standing on that!"),ie={tx:-1};return}(!ie||ie.tx!==i||ie.ty!==s||ie.tz!==r)&&(ie={tx:i,ty:s,tz:r,prog:0}),ie.prog+=n/On[o].hard*c1(),Z.swing+=n*14;let a=Xr(o===$.GRASS?On[o].top:On[o].c);Math.random()<n*12&&ra(i+.5+wt.n[0]*.5,s+.5+wt.n[1]*.5,r+.5+wt.n[2]*.5,a,{size:.07}),ie.prog>=1&&Ef(i,s,r,o)}function Ef(n,t,e,i,s=!1){tl(n,t,e,$.AIR),Zn(n,t+1,e)===$.DECO&&tl(n,t+1,e,$.AIR);let r=On[i].drop;if(r){let o=1;(i===$.SOCK||i===$.GLITTER)&&te("spikes")&&o++,Math.random()<l1()&&(o++,fs(n+.5,t+1.3,e+.5,"lucky!","#7bffb2")),$i(r,o)}_i(n+.5,t+.5,e+.5,Xr(i===$.GRASS?On[i].top:On[i].c),14,{size:.12}),ze("pop"),i===$.DECO&&(fs(n+.5,t+1,e+.5,ke(["eep!","squish","rude","*squeak*"]),"#ff9de2"),ee.weird=de(ee.weird+2,0,100)),i===$.GLITTER&&(fs(n+.5,t+1,e+.5,"\u2728","#fff"),Math.random()<(te("spikes")?.24:.08)&&$r("found deep in a glitter vein")),i===$.SOCK&&Math.random()<.04&&$r("tucked inside a fossil sock"),Math.random()<.003&&$r("the ground just... gave it to you"),ie=null,!s&&te("tremor")&&++hf%4===0&&fM(n,t,e)}function fM(n,t,e){let i=[];for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)for(let h=-1;h<=1;h++)(c||l||h)&&i.push([n+c,t+l,e+h,Math.abs(c)+Math.abs(l)+Math.abs(h)+Math.random()*.5]);i.sort((c,l)=>c[3]-l[3]);let s=Math.floor(Z.x),r=Math.round(Z.y)-1,o=Math.floor(Z.z),a=0;for(let[c,l,h]of i){if(a>=6)break;if(!An(c,l,h))continue;let u=Se[le(c,l,h)];!gf[u]||u===$.BEDROCK||fm(c,l,h)||c===s&&l===r&&h===o||(Ef(c,l,h,u,!0),a++)}kr=.35,_i(n+.5,t+.5,e+.5,["#5ff6ff","#ff6fd8","#ffe066","#a06bff"],34,{spread:11,up:7,size:.15}),fs(n+.5,t+1.7,e+.5,"HIC!","#ffe066"),ze("level")}function dM(n,t,e,i){let s=_s(n.type,n.r),r=de(t,n.x,n.x+s.w),o=de(e,n.y,n.y+s.h),a=de(i,n.z,n.z+s.d);return Math.hypot(r-t,o-e,a-i)}function gm(){let n=Z.x,t=Z.y+.8,e=Z.z,i=null,s=1.9;for(let r of yi){let o=Math.hypot(r.x-n,r.y+.5-t,r.z-e);o<s+.6&&o<s+.6&&(!i||o<s)&&(s=o,i={kind:"critter",c:r})}for(let r of ps){if(Fe[r.type].action==="decor")continue;let o=dM(r,n,t,e);o<s&&(s=o,i={kind:"furn",f:r})}return i}function wf(){if(Rn)return;if(Z.using){xm();return}let n=gm();if(n)if(n.kind==="critter")ym(n.c);else{let t=Fe[n.f.type];if(t.action==="tasks")sl("tasks");else if(t.action==="focus")sl("focus");else if(t.need){if(ee[t.need]>=99){Z.say=`My ${hi.find(e=>e.id===t.need).name.toLowerCase()} is full!`,Z.sayT=2;return}Z.using=n.f,Z.vx=Z.vz=0,ze("chime")}}}function xm(){let n=Z.using;if(Z.using=null,!n)return;let t=_s(n.type,n.r),e=[[0,1],[-1,0],[0,-1],[1,0]][n.r],i=n.x+t.w/2,s=n.z+t.d/2,r=[[i+e[0]*(t.w/2+.6),s+e[1]*(t.d/2+.6)],[i-e[0]*(t.w/2+.6),s-e[1]*(t.d/2+.6)],[i+(t.w/2+.6),s],[i-(t.w/2+.6),s]];for(let[o,a]of r)if(!Jo(o,n.y,a,Z.w,Z.h)){Z.x=o,Z.z=a,Z.y=n.y+.01;return}Z.x=i,Z.z=s,Z.y=n.y+t.h+.01}function ym(n){let t=gs[n.type];if(t.oracle){if(vi(mn?.id)){let r=jc.find(o=>o.id===mn.id);n.say=`${r.ic} ${r.text} Now go. Featherwick must stare at things.`}else{let r=ke(jc);mn={day:Wi(),id:r.id},n.say=`Hoo... I see it... ${r.ic} ${r.text}`,Be(`\u{1F52E} Today's omen: ${r.fx}`,"pink"),ze("chime"),_i(n.x,n.y+1.3,n.z,["#ff9de2","#b48cff","#5ff6ff"],22,{spread:3,up:3,size:.09}),ee.weird=de(ee.weird+15,0,100),gn()}n.sayT=5,Bn=!0;return}let e=li.find(r=>r.critter===n.type);if(e){(nn[e.item]||0)>=e.n?($i(e.item,-e.n),li.splice(li.indexOf(e),1),n.say=ke(["THANK you. I will tell my grandchildren. And their ghosts.","Ooh, perfect. Here, take this weird thing.","You absolute legend.","Exactly what I didn't know I needed. Creepy how you knew."]),n.sayT=4,ll(Math.round(e.reward*(te("charm")?1.5:1)),30,`\u{1F40C} Helped ${t.name}!`),$r(`a gift from ${t.name}`),ee.giggle=de(ee.giggle+20,0,100),no(30),ze("level"),Yi()):(n.say=`Still need ${e.n} \xD7 ${sn[e.item].name}. You have ${nn[e.item]||0}. No pressure. (Pressure.)`,n.sayT=4);return}let[i,s]=t.want;Math.random()<(te("charm")?.3:.6)||li.length>=3?(n.say=ke(t.lines),n.sayT=4,ee.giggle=de(ee.giggle+4,0,100),ee.weird=de(ee.weird+3,0,100)):(li.push({critter:n.type,item:i,n:s,reward:15+s*5}),n.say=`Psst. Bring me ${s} \xD7 ${sn[i].name}? I'll make it weird for you.`,n.sayT=5,Be(`New critter request from ${t.name} (see Quest Scroll)`),Yi()),Bn=!0}var ci=null;function fl(){if(!ci)try{ci=new(window.AudioContext||window.webkitAudioContext)}catch{ci=null}ci&&ci.state==="suspended"&&ci.resume()}function Wn(n,t,e,i="sine",s=.08,r=0){if(!ci||$c)return;let o=ci.currentTime+r,a=ci.createOscillator(),c=ci.createGain();a.type=i,a.frequency.setValueAtTime(n,o),a.frequency.exponentialRampToValueAtTime(Math.max(20,t),o+e),c.gain.setValueAtTime(s,o),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c),c.connect(ci.destination),a.start(o),a.stop(o+e+.02)}function ze(n){switch(n){case"pop":Wn(420,160,.09,"square",.035);break;case"place":Wn(200,320,.07,"triangle",.06);break;case"jump":Wn(260,520,.12,"sine",.035);break;case"chomp":Wn(300,120,.08,"sawtooth",.035),Wn(280,110,.08,"sawtooth",.035,.1);break;case"chime":Wn(660,660,.15,"sine",.06),Wn(990,990,.2,"sine",.05,.1);break;case"coin":Wn(880,880,.08,"square",.035),Wn(1320,1320,.15,"square",.035,.07);break;case"level":[523,659,784,1046].forEach((t,e)=>Wn(t,t,.18,"triangle",.06,e*.09));break;case"boing":Wn(150,600,.25,"sine",.06),Wn(600,300,.3,"triangle",.03,.2);break}}Rt("#mute").addEventListener("click",()=>{$c=!$c,Rt("#mute").textContent=$c?"\u{1F507}":"\u{1F50A}"});function Be(n,t=""){let e=document.createElement("div");for(e.className="toast "+t,e.textContent=n,Rt("#toasts").appendChild(e),setTimeout(()=>e.remove(),3800);Rt("#toasts").children.length>4;)Rt("#toasts").firstChild.remove()}function sl(n){if(Qr(),Rn=n,Rt("#panel-"+n).classList.add("open"),n==="tasks"&&Yi(),n==="shop"&&vm(),n==="odd"&&gM(),n==="focus"&&dl(),n==="mut"){let t=Qo.find(ia);t&&!ia($o[to])&&(to=t.id),Zr=!1,Xs()}for(let t in Ae)Ae[t]=!1;se.l=!1}function Qr(){document.querySelectorAll(".panel").forEach(n=>n.classList.remove("open")),Rn=null}function zs(n){Rn===n?Qr():sl(n)}document.querySelectorAll(".panel .close").forEach(n=>n.addEventListener("click",Qr));document.querySelectorAll("#menubar button[data-panel]").forEach(n=>n.addEventListener("click",()=>{fl(),zs(n.dataset.panel)}));var af={tiny:{c:8,xp:10,label:"\u{1F41C} Tiny"},normal:{c:20,xp:25,label:"\u{1F438} Normal"},huge:{c:50,xp:60,label:"\u{1F409} Huge"}};Rt("#taskform").addEventListener("submit",n=>{n.preventDefault();let t=Rt("#taskinput").value.trim();t&&(Fn.push({id:Date.now()+Math.random(),text:t,diff:Rt("#taskdiff").value}),Rt("#taskinput").value="",Yi(),gn())});Rt("#habitform").addEventListener("submit",n=>{n.preventDefault();let t=Rt("#habitinput").value.trim();t&&(Xi.push({id:Date.now()+Math.random(),text:t,last:null,streak:0}),Rt("#habitinput").value="",Yi(),gn())});function _m(n){let t=Fn.find(i=>i.id===n);if(!t)return;Fn.splice(Fn.indexOf(t),1);let e=af[t.diff];ll(e.c,e.xp,`\u2705 "${t.text}"`,!0),en.tasksDone++,Tf(),ee.giggle=de(ee.giggle+8,0,100),no(t.diff==="huge"?80:35),ze("coin"),t.diff==="huge"&&Math.random()<.5&&$r("for slaying a huge task"),Yi(),gn()}function pM(n){let t=Xi.find(s=>s.id===n);if(!t)return;let e=Wi();if(t.last===e)return;t.streak=t.last===kp()?t.streak+1:1,t.last=e;let i=Math.min(20,(t.streak-1)*2);ll(15+i,15+i,`\u{1F501} "${t.text}" (streak ${t.streak}\u{1F525})`,!0),Tf(),no(25),ze("coin"),Yi(),gn()}function Tf(){en.today!==Wi()&&(en.today=Wi(),en.doneToday=0),en.doneToday++}function Yi(){Rt("#tasklist").innerHTML=Fn.length?Fn.map(t=>`<li><button class="chk" data-done="${t.id}" title="Complete">\u2713</button><span class="txt">${$e(t.text)}</span><span class="tag">${af[t.diff].label} \xB7 ${af[t.diff].c}\u{1FA99}</span><button class="del" data-deltask="${t.id}" title="Delete">\u{1F5D1}\uFE0F</button></li>`).join(""):'<li class="empty">No quests. Suspiciously quiet. Add a real-life task above!</li>';let n=Wi();Rt("#habitlist").innerHTML=Xi.length?Xi.map(t=>{let e=t.last===n,i=e||t.last===kp();return`<li class="${e?"done":""}"><button class="chk" data-habit="${t.id}" ${e?"disabled":""}>${e?"\u2605":"\u2713"}</button><span class="txt">${$e(t.text)}</span><span class="tag">${i&&t.streak?t.streak+"\u{1F525}":"no streak"}</span><button class="del" data-delhabit="${t.id}" title="Delete">\u{1F5D1}\uFE0F</button></li>`}).join(""):'<li class="empty">No rituals yet. Gremlins thrive on routine (and chaos).</li>',Rt("#reqlist").innerHTML=li.length?li.map(t=>`<li><span class="txt"><b>${$e(gs[t.critter].name)}</b> wants ${t.n} \xD7 ${$e(sn[t.item].name)} ${hl(t.item)}</span><span class="tag">${nn[t.item]||0}/${t.n} \xB7 ${t.reward}\u{1FA99} + oddity</span></li>`).join(""):'<li class="empty">Talk to critters (E). Some have weird favors to ask.</li>',en.today!==n&&(en.today=n,en.doneToday=0),Rt("#donecount").textContent=`Today: ${en.doneToday} things done. All-time quests: ${en.tasksDone}. Current mood multiplier: \xD7${vf().toFixed(2)}`}Rt("#panel-tasks").addEventListener("click",n=>{let t=n.target.closest("button");t&&(t.dataset.done?_m(+t.dataset.done):t.dataset.habit?pM(+t.dataset.habit):t.dataset.deltask?(Fn=Fn.filter(e=>e.id!==+t.dataset.deltask),Yi(),gn()):t.dataset.delhabit&&confirm("Delete this ritual and its streak?")&&(Xi=Xi.filter(e=>e.id!==+t.dataset.delhabit),Yi(),gn()))});document.querySelectorAll("#focusbtns button").forEach(n=>n.addEventListener("click",()=>{if(Ye)return;let t=+n.dataset.min;Ye={start:Date.now(),end:Date.now()+t*6e4,minutes:t},Be(`\u23F3 Kettle on! ${t} minutes of focus. Go do the thing.`,"gold"),ze("chime"),dl(),gn()}));Rt("#focuscancel").addEventListener("click",()=>{Ye&&(Ye=null,Be("The kettle sighs and cools. That's okay. Try a shorter one?"),dl(),gn())});function mM(){let n=Ye.minutes;if(Ye=null,en.focusDone++,en.focusMinutes+=n,Tf(),ll(Math.round(n*1.8),Math.round(n*2),`\u23F3 Focus session (${n} min) complete!`,!0),$r("the kettle whistled it out"),no(60),ze("level"),window.Notification&&Notification.permission==="granted")try{new Notification("MISCHIEF: Focus done! \u{1FAD6}",{body:"The Brain Kettle has boiled. Collect your oddity."})}catch{}dl(),gn()}function Af(n){let t=Math.max(0,Math.ceil(n/1e3));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function dl(){let n=Rt("#kettle");Ye?(n.classList.add("boil"),Rt("#focustime").textContent=Af(Ye.end-Date.now()),Rt("#focuslabel").textContent=ke(["Boiling... (go do the real thing!)","The kettle believes in you.","Shhh. Focus is brewing.","Something weird is forming in there."]),document.querySelectorAll("#focusbtns button").forEach(t=>t.disabled=!0),Rt("#focuscancel").style.display=""):(n.classList.remove("boil"),Rt("#focustime").textContent="--:--",Rt("#focuslabel").textContent="Pick a session length:",document.querySelectorAll("#focusbtns button").forEach(t=>t.disabled=!1),Rt("#focuscancel").style.display="none",window.Notification&&Notification.permission==="default"&&Notification.requestPermission().catch(()=>{})),Rt("#focusstats").textContent=`Sessions finished: ${en.focusDone} \xB7 Minutes focused: ${en.focusMinutes}`}function vm(){Rt("#shoplist").innerHTML=Bp.map((n,t)=>{let e=kn<n.lvl,i=Ku(n),s=[...n.coins?[i<n.coins?`<s>${n.coins}</s> ${i}\u{1FA99}`:`${n.coins}\u{1FA99}`]:[],...Object.entries(n.cost).map(([o,a])=>`${a}\xD7 ${sn[o].name} (${nn[o]||0})`)].join(" + ")||"free",r=!e&&ui>=i&&am(n.cost);return`<div class="shopitem ${e?"locked":""}"><div class="ico">${hl(n.out)}</div>
      <div class="info"><b>${$e(sn[n.out].name)}${n.n>1?" \xD7"+n.n:""}</b><small>${$e(n.desc)}</small><div class="cost">${e?"\u{1F512} Level "+n.lvl:s}</div></div>
      <button class="buy" data-r="${t}" ${r?"":"disabled"}>${n.coins?"Buy":"Craft"}</button></div>`}).join("")}Rt("#shoplist").addEventListener("click",n=>{let t=n.target.closest(".buy");if(!t)return;let e=Bp[+t.dataset.r];if(!(kn<e.lvl||ui<Ku(e)||!am(e.cost))){ui-=Ku(e);for(let i in e.cost)$i(i,-e.cost[i]);$i(e.out,e.n),ze("coin"),Be(`Got ${sn[e.out].name}${e.n>1?" \xD7"+e.n:""}!`),Bn=!0,vm(),gn()}});function gM(){let n=Object.keys(nn).filter(e=>nn[e]>0);Rt("#invgrid").innerHTML=n.length?n.map(e=>`<div class="inv"><span class="e">${hl(e)}</span>${$e(sn[e].name)}<br><b>\xD7${nn[e]}</b></div>`).join(""):'<p class="sub">Empty pockets. Go dig!</p>';let t=qr.filter(([,e])=>$n[e]).length;Rt("#oddcount").textContent=`(${t}/${qr.length})`,Rt("#oddgrid").innerHTML=qr.map(([e,i])=>$n[i]?`<div class="inv"><span class="e">${e}</span>${$e(i)}${$n[i]>1?` \xD7${$n[i]}`:""}</div>`:'<div class="inv unknown"><span class="e">\u2753</span>???</div>').join("")}var Kc=[130,360,590],Mm=[372,280,188,96],xM=["#12889a","#c0367a","#1f8a52"],Wu=n=>[Kc[n.br]+n.col*72,Mm[n.tier]],to="sharp",Zr=!1;function bm(n){let t=2166136261;for(let e of n)t^=e.charCodeAt(0),t=Math.imul(t,16777619);return t>>>0}function yM(n,t){let e=bm(n),i=oa(e),s=6+e%3,r=i()*Math.PI,o=[];for(let a=0;a<s;a++){let c=r+a/s*Math.PI*2+(i()-.5)*.45,l=t*(.84+i()*.28);o.push([Math.cos(c)*l,Math.sin(c)*l])}return o}var _M=(n,t,e,i)=>`M${n} ${t} C${n+(e-n)*.15} ${t-55} ${e-(e-n)*.15} ${i+55} ${e} ${i}`;function Xs(){let n=rl(),t=uf(),e=4-t%4,i=vi(mn?.id)?jc.find(l=>l.id===mn.id):null;Rt("#mutpts").innerHTML=`<span class="pts ${n?"":"zero"}">\u{1F9EC} ${n} point${n===1?"":"s"}</span>
    <small>${Zu()} spent \xB7 next point at Lv ${kn+1} or after ${e} more odd${e===1?"ity":"ities"}</small>
    ${i?`<small>\xB7 \u{1F52E} today's omen: ${i.ic} ${$e(i.fx)}</small>`:""}`;let s='<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter></defs>';for(let[l,h,u]of[[244,140,0],[476,140,1.7],[244,330,3.1],[476,330,.8],[700,236,2.4],[20,236,4]])s+=`<g class="peek" style="animation-delay:${u}s">${[-6,6].map(f=>`<ellipse cx="${l+f}" cy="${h}" rx="4.5" ry="3.2" fill="#fffbe8" opacity=".75"/><circle cx="${l+f+1}" cy="${h}" r="1.8" fill="#12061f"/>`).join("")}</g>`;for(let l=0;l<3;l++){let[h,u]=[Kc[l],Mm[0]],f=l===1?`M360 440 L360 ${u+44}`:`M360 444 C${(360+h)/2} 452 ${h} 456 ${h} ${u+46}`;s+=`<path d="${f}" stroke="#12061f" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${f}" stroke="#6b3f8f" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${f}" stroke="#fffbe8" stroke-width="2" stroke-dasharray="2 9" fill="none" opacity=".45"/>`}s+='<path d="M360 456 C334 443 331 423 346 420 C353 419 358 424 360 429 C362 424 367 419 374 420 C389 423 386 443 360 456 Z" fill="#c0367a" stroke="#12061f" stroke-width="4"/><ellipse cx="360" cy="439" rx="8" ry="5.5" fill="#fffbe8"/><circle cx="361" cy="440" r="3.2" fill="#12061f"/><path d="M351 435 Q360 429 369 435" stroke="#12061f" stroke-width="2.5" fill="none"/>';for(let l of Qo)for(let h of l.req){let[u,f]=Wu($o[h]),[d,p]=Wu(l),x=te(h)>0,g=Xo[l.br].color,m=_M(u,f-20,d,p+20);s+=`<path d="${m}" stroke="#12061f" stroke-width="${x?10:8}" fill="none" stroke-linecap="round"/><path d="${m}" stroke="${x?g:"#4d3a66"}" stroke-width="${x?5:4}" fill="none" stroke-linecap="round"/>`,x&&(s+=`<path d="${m}" stroke="#fffbe8" stroke-width="2" stroke-dasharray="1 8" stroke-linecap="round" fill="none" opacity=".8"/>`)}Xo.forEach((l,h)=>{s+=`<text x="${Kc[h]}" y="34" text-anchor="middle" font-size="18" font-weight="700" fill="${l.color}">${$e(l.name)}</text><text x="${Kc[h]}" y="52" text-anchor="middle" font-size="12" fill="#b8a5d6">${$e(l.blurb)}</text>`});for(let l of Qo){let[h,u]=Wu(l),f=te(l.id),d=Xo[l.br].color,p=Ju(l),x=ia(l),g=yM(l.id,l.tier===3?28:24),m=g.map(([E,w])=>`${(h+E).toFixed(1)},${(u+w).toFixed(1)}`).join(" "),v=h+bm(l.id+"c")%7-3,_=u-3,y=f?d:p?"#4a3070":"#2e2340",C=f||p?d:"#5a4a70";s+=`<g class="node ${f?"owned":""} ${x?"avail":""}" data-id="${l.id}">`,f&&(s+=`<polygon points="${m}" fill="${d}" filter="url(#glow)" opacity=".55"/>`),s+=`<g class="gem"><polygon points="${m}" fill="${y}" stroke="#12061f" stroke-width="5" stroke-linejoin="round"/>`,s+=`<polygon points="${v},${_} ${h+g[0][0]},${u+g[0][1]} ${h+g[1][0]},${u+g[1][1]}" fill="#fff" opacity="${f?.35:.08}"/>`,s+=g.map(([E,w])=>`<line x1="${v}" y1="${_}" x2="${h+E}" y2="${u+w}" stroke="#fff" stroke-width="1" opacity="${f?.4:.12}"/>`).join(""),s+=`<polygon points="${m}" fill="none" stroke="${C}" stroke-width="2" stroke-linejoin="round" opacity="${f?0:.9}"/></g>`,s+=`<text x="${h}" y="${u+7}" text-anchor="middle" font-size="${l.tier===3?24:20}" opacity="${p||f?1:.35}">${l.ic}</text>`;for(let E=0;E<l.max;E++){let w=h+(E-(l.max-1)/2)*11;s+=`<circle cx="${w}" cy="${u+36}" r="4" fill="${E<f?d:"#2e2340"}" stroke="#12061f" stroke-width="1.5"/>`}l.cost>1&&(s+=`<circle cx="${h+24}" cy="${u-22}" r="9" fill="#ffe066" stroke="#12061f" stroke-width="2"/><text x="${h+24}" y="${u-18}" text-anchor="middle" font-size="11" font-weight="700" fill="#2b1347">${l.cost}</text>`),l.id===to&&(s+=`<circle class="sel" cx="${h}" cy="${u}" r="${l.tier===3?38:33}"/>`),s+="</g>"}Rt("#muttree").innerHTML=s;let r=$o[to],o=Xo[r.br],a=te(r.id),c="";a>=r.max?c="":Ju(r)?n<r.cost&&(c=`Needs ${r.cost} point${r.cost>1?"s":""}. You have ${n}.`):c=`Grow ${r.req.map(l=>$o[l].name).join(" and ")} first.`,Rt("#mutinfo").innerHTML=`<div class="big">${r.ic}</div><span class="br" style="color:${xM[r.br]}">${$e(o.name)} \xB7 tier ${r.tier+1}</span>
    <h3>${$e(r.name)}</h3><div class="rank">Rank ${a}/${r.max} \xB7 ${r.cost} \u{1F9EC} per rank</div>
    <div>${a?`<b>Now:</b> ${$e(r.desc(a))}`:$e(r.desc(1))}</div>
    ${a&&a<r.max?`<div><b>Next:</b> ${$e(r.desc(a+1))}</div>`:""}
    <div class="look">${$e(r.look)}</div>
    ${c?`<div class="why">${$e(c)}</div>`:""}
    <button class="grow" ${ia(r)?"":"disabled"}>${a>=r.max?"Fully grown \u2728":a?"Grow more! \u{1F9EC}":"Mutate! \u{1F9EC}"}</button>
    ${Zu()?`<button class="small danger respec">${Zr?"Really? Click again (40\u{1FA99})":"Unmutate everything (40\u{1FA99})"}</button>`:""}`}Rt("#muttree").addEventListener("click",n=>{let t=n.target.closest(".node");t&&(to=t.dataset.id,Zr=!1,ze("pop"),Xs())});Rt("#mutinfo").addEventListener("click",n=>{if(n.target.closest(".grow")){let t=$o[to];if(!ia(t))return;Vi[t.id]=te(t.id)+1,ze("level"),no(26),_i(Z.x,Z.y+1,Z.z,Xo[t.br].color,24,{spread:4,up:4,size:.1}),Be(`\u{1F9EC} ${t.name}${t.max>1?` (rank ${Vi[t.id]})`:""}! ${t.look}`,"green"),Z.say=ke(["Ooh. Ooh no. Ooh YES.","Something is growing. Something GOOD.","I feel... wigglier.","Mum would not approve. Mum is a sock."]),Z.sayT=3,il(),Bn=!0,gn(),Xs()}else if(n.target.closest(".respec")){if(!Zr){Zr=!0,Xs();return}if(Zr=!1,ui<40){Be("Unmutating costs 40\u{1FA99}. Do a task first!","pink"),Xs();return}ui-=40,Vi={},ze("boing"),Be("\u{1F9EC} You shrink back to a plain little gremlin. All points refunded.","gold"),il(),Bn=!0,gn(),Xs()}});Rt("#needs").innerHTML=hi.map(n=>`<div class="need" id="need-${n.id}"><span class="ic">${n.icon}</span><div class="bar"><div class="fill" style="background:${n.color}"></div></div></div>`).join("");function Sm(){for(let i of hi){let s=Rt("#need-"+i.id);s.querySelector(".fill").style.width=ee[i.id]+"%",s.classList.toggle("low",ee[i.id]<25),s.title=`${i.name}: ${Math.round(ee[i.id])}%`}Rt("#coins").textContent=`\u{1FA99} ${ui}`,Rt("#level").textContent=`Lv ${kn}`,Rt("#xpfill").style.width=qs/of()*100+"%";let n=vf();Rt("#mood").textContent=`${n>=1.2?"\u{1F604}":n>=.9?"\u{1F642}":n>=.7?"\u{1F615}":"\u{1F62B}"} Mood \xD7${n.toFixed(2)}`,Rt("#clock").textContent=`${Em()?"\u{1F319}":"\u2600\uFE0F"} Day ${Jr}`;let t=rl();Rt("#mutbadge").textContent=t,Rt("#mutbadge").classList.toggle("on",t>0);let e=vi(mn?.id)&&jc.find(i=>i.id===mn.id);Rt("#omenmini").textContent=e?`\u{1F52E} ${e.ic} ${e.fx}`:"",Rt("#focusmini").textContent=Ye?`\u{1FAD6} Focus ${Af(Ye.end-Date.now())}`:"",Bn=!1}var Em=()=>Yn>.78||Yn<.22;function vM(n){let t=Z;if(t.using){let l=t.using,h=Fe[l.type],u=_s(l.type,l.r);if(t.x=l.x+u.w/2,t.z=l.z+u.d/2,t.y=l.y+(h.h===1?.55:0),h.h>1){let f=[[0,1],[-1,0],[0,-1],[1,0]][l.r];t.x+=f[0]*(u.w/2+.45),t.z+=f[1]*(u.d/2+.45),t.rot=Math.atan2(-f[0],-f[1])}else t.rot=-l.r*Math.PI/2+Math.PI/2;if(ee[h.need]=de(ee[h.need]+22*n*f1(),0,100),Math.random()<n*6){let f={snooze:"z",snack:ke(["\u{1F35E}","crunch"]),giggle:ke(["ha","hee","HA!","hehe"]),bubbles:"\u25CB",weird:ke(["@","?","\u221E","\u{1F441}"])}[h.need];fs(t.x+(Math.random()-.5),t.y+1.8,t.z,f,hi.find(d=>d.id===h.need).color)}Math.random()<n*8&&ra(t.x,t.y+1,t.z,hi.find(f=>f.id===h.need).color,{spread:1.5,up:2,grav:-1}),Bn=!0,(ee[h.need]>=100||Ae.w||Ae.a||Ae.s||Ae.d||Ae[" "])&&(xm(),t.say=ke(["Ahh. Much better.","Refreshed and slightly unhinged.","I feel like a new gremlin.","Peak gremlin achieved."]),t.sayT=2.5);return}let e=0,i=0;if(!Rn){let l=(Ae.w?1:0)-(Ae.s?1:0),h=(Ae.d?1:0)-(Ae.a?1:0);if(l||h){let u=Math.sin(Tn),f=Math.cos(Tn);e=-u*l+f*h,i=-f*l-u*h;let d=Math.hypot(e,i);e/=d,i/=d}}let s=ee.snooze<15?.65:1;t.scurry=!!(te("scurry")&&Ae.shift&&(e||i)&&!se.l&&!Rn);let r=i1*s*h1()*(t.scurry?1.6:1)*(t.gliding?1.25:1);t.scurry&&t.onGround&&Math.random()<n*14&&ra(t.x,t.y+.1,t.z,"#e9dcff",{spread:1.2,up:1,size:.1,grav:2});let o=Math.min(1,n*(t.onGround?14:5));t.vx=Sn(t.vx,e*r,o),t.vz=Sn(t.vz,i*r,o),Math.abs(t.vx)<.03&&(t.vx=0),Math.abs(t.vz)<.03&&(t.vz=0),e||i?t.rot=rf(t.rot,Math.atan2(e,i),n*12):se.l&&wt&&wt.kind==="block"&&(t.rot=rf(t.rot,Math.atan2(wt.x+.5-t.x,wt.z+.5-t.z),n*10));let a=!Rn&&Ae[" "],c=a&&!t.jumpWas;if(t.jumpWas=a,t.onGround&&(t.airJumps=te("double")),a&&t.onGround&&t.jumpLock<=0?(t.vy=Tp*Ap(),t.onGround=!1,ze("jump"),t.jumpLock=.2):c&&!t.onGround&&t.airJumps>0&&(t.airJumps--,t.vy=Tp*Ap()*.92,ze("jump"),_i(t.x,t.y+.1,t.z,["#ff9de2","#ffffff","#ffe066"],12,{spread:3,up:.5,size:.09,grav:3})),t.gliding=!!(te("wings")&&a&&!t.onGround&&t.vy<0&&t.jumpLock<=0),t.gliding&&(t.vy=Math.max(t.vy,-2.4)),t.jumpLock-=n,sf(t,n),t.gliding&&(t.vy=Math.max(t.vy,-2.4)),t.anim+=n*Math.hypot(t.vx,t.vz)*2.2,se.l||(t.swing=0),t.y<-5&&(t.y=ds[Math.floor(t.x)+Gt*Math.floor(t.z)]+2,t.vy=0),t.thinkT-=n,t.thinkT<=0){t.thinkT=7+Math.random()*6;let l=hi.filter(h=>ee[h.id]<30).sort((h,u)=>ee[h.id]-ee[u.id])[0];l?(t.thought=l.icon,t.thoughtT=3):Math.random()<.3&&(t.say=ke(["What if clouds are just sky sheep?","I should do a task. For coins. And glory.","Hmm. Hmmmm. Hm.","I am a delight.","The mushrooms are looking at me again. Rude. Cute, but rude.","Is a hat a tiny roof?","My button eye itches."]),t.sayT=3)}t.sayT>0&&(t.sayT-=n),t.thoughtT>0&&(t.thoughtT-=n)}function MM(n,t){let e=Z,i=xs,s=i.userData;qp(e,t),i.position.set(e.x,e.y+e.gOff,e.z),i.rotation.set(0,e.rot,0);let o=Math.hypot(e.vx,e.vz)>.3&&e.onGround;s.legs[0].rotation.x=o?Math.sin(e.anim)*.7:0,s.legs[1].rotation.x=o?-Math.sin(e.anim)*.7:0,s.body.position.y=o?Math.abs(Math.sin(e.anim))*.05:Math.sin(n*2)*.01;let a=e.onGround?1:e.vy>0?1.08:.94;s.body.scale.set(1/Math.sqrt(a),a,1/Math.sqrt(a)),s.armL.rotation.x=o?-Math.sin(e.anim)*.6:0;let c=se.l&&ie?Math.sin(e.swing)*1.1-.6:o?Math.sin(e.anim)*.6:0;if(s.armR.rotation.x=c,e.blink-=t,e.blink<0&&(e.blink=2+Math.random()*4),s.eyeR.scale.y=e.blink<.12?.1:1,s.hat.rotation.z=.16+Math.sin(n*2)*.04,e.using){let h=Fe[e.using.type];h.need==="snooze"?(i.rotation.set(-Math.PI/2,e.rot,0,"YXZ"),i.position.y+=.3,s.eyeR.scale.y=.1):h.need==="bubbles"?(i.position.y-=.35,s.body.rotation.z=Math.sin(n*2)*.1):s.body.rotation.z=Math.sin(n*6)*.08}else s.body.rotation.z=0;let l=s.mut;if(l.pebbles.visible&&(l.pebbles.rotation.y+=t*2.2,l.pebbles.children.forEach((h,u)=>{h.position.y=Math.sin(n*3+u*2)*.08,h.rotation.x+=t*2}),l.pebbleMats.forEach((h,u)=>{h.emissiveIntensity=u<hf%4?.9:0})),l.wings.visible){let h=e.gliding?-.05+Math.sin(n*22)*.3:.5+Math.sin(n*1.6)*.08;l.wingL.forEach(u=>{u.rotation.y+=((u.scale.x>0?h:-h)-u.rotation.y)*Math.min(1,t*12),u.rotation.z=u.scale.x>0?-.15:.15})}if(l.heart.visible){l.heart.position.y=1.95+Math.sin(n*2.4)*.06,l.heart.rotation.y=n*1.5;let h=1+Math.max(0,Math.sin(n*6))*.15;l.heart.scale.setScalar(h)}l.third.visible&&(l.third.scale.y=e.blink<.12?.1:1,l.third.lookAt(pn.position)),em(im,e.x,e.y,e.z,1),s.hatEye.lookAt(pn.position)}var Wo=[[0,1313340,3806836],[.2,2494828,9056154],[.25,6963152,16746180],[.32,11111679,16764392],[.5,8566527,14483442],[.66,11111679,16766644],[.75,8007632,16741542],[.81,2757224,8007578],[1,1313340,3806836]],bM=new Ut,SM=new Ut;function EM(n){for(let t=0;t<Wo.length-1;t++){let[e,i,s]=Wo[t],[r,o,a]=Wo[t+1];if(n>=e&&n<=r){let c=(n-e)/(r-e);return[bM.set(i).lerp(new Ut(o),c).clone(),SM.set(s).lerp(new Ut(a),c).clone()]}}return[new Ut(Wo[0][1]),new Ut(Wo[0][2])]}function wM(){let n=Yn;return n>.3&&n<.72?0:n>=.72&&n<.82?(n-.72)/.1:n>=.82||n<.2?1:1-(n-.2)/.1}function TM(n){let[t,e]=EM(Yn);ef.uniforms.top.value.copy(t),ef.uniforms.bot.value.copy(e),_e.fog.color.copy(e).lerp(t,.15),eo.position.copy(pn.position);let i=wM();jp.opacity=i;let s=(Yn-.25)*Math.PI*2,r=new P(Math.cos(s),Math.sin(s),.35).normalize();Xn.position.copy(r).multiplyScalar(380),Xn.lookAt(pn.position),Xn.userData.rays.rotation.z=n*.05,Xn.userData.eyes[1].scale.y=Math.sin(n*.7)>.97?.15:1.25,Xn.visible=r.y>-.15;let o=r.clone().multiplyScalar(-1);us.position.copy(o).multiplyScalar(370),us.visible=o.y>-.15,us.lookAt(pn.position),Ys.userData.iris.position.x=Math.sin(n*.4)*2.5,Ys.scale.y=Math.sin(n*.5)>.985?.1:1;let a=1-i;Yc.color.copy(t).lerp(new Ut(16777215),.35),Yc.groundColor.set(6966412),Yc.intensity=.7+a*1.3+(te("third")?.25+(1-a)*.8:0);let c=r.y>0?r:o;Gr.position.set(Z.x+c.x*50,Z.y+Math.abs(c.y)*50+5,Z.z+c.z*50),Gr.target.position.set(Z.x,Z.y,Z.z),Gr.color.set(r.y>0?16773856:12101887),Gr.intensity=r.y>0?.6+a*1.4:.5;let l=Math.floor(Z.x)+Gt*Math.floor(Z.z),h=de((ds[l]-Z.y-1)/4,0,1);ju.intensity=Math.max(i*.8,h)*4.5,ju.position.set(Z.x,Z.y+1.6,Z.z);let u=[];for(let f of na){let d=f%Gt,p=Math.floor(f/Gt)%ce,x=Math.floor(f/(Gt*ce)),g=(d-Z.x)**2+(x-Z.y)**2+(p-Z.z)**2;g<400&&u.push([g,d,x,p])}u.sort((f,d)=>f[0]-d[0]),d1.forEach((f,d)=>{let p=u[d];p?(f.position.set(p[1]+.5,p[2]+.5,p[3]+.5),f.intensity=5+Math.sin(n*3+d)*.6):f.intensity=0})}var Xu=0,qu=0,Hs=new Ir(new Pr(new Ve(1.01,1.01,1.01)),new Ls({color:16777215}));_e.add(Hs);var Gs=new ge(new Ve(1.02,1.02,1.02),new De({color:Nn,transparent:!0,opacity:.4,depthWrite:!1}));_e.add(Gs);var zr=new Ir(new Pr(new qe(.66,0)),new Ls({color:16777215}));_e.add(zr);var cf=new ge(new qe(.62,0),new De({color:Nn,transparent:!0,opacity:.4,depthWrite:!1}));_e.add(cf);var Ws=new ge(new Ve(1,1,1),new De({color:8126386,transparent:!0,opacity:.35,depthWrite:!1})),AM=new Ir(new Pr(new Ve(1,1,1)),new Ls({color:16777215}));Ws.add(AM);_e.add(Ws);function wm(n){Rn||(Ae.arrowleft&&(Tn+=n*2),Ae.arrowright&&(Tn-=n*2),Ae.arrowup&&(wn=de(wn+n*1.2,.05,1.45)),Ae.arrowdown&&(wn=de(wn-n*1.2,.05,1.45)),Ae.q&&(Tn+=n*2),Ae.z&&(Tn-=n*2));let t=new P(Z.x,Z.y+1.2+(Z.gOff||0),Z.z);qo.lerp(t,Math.min(1,n*10));let e=new P(Math.sin(Tn)*Math.cos(wn),Math.sin(wn),Math.cos(Tn)*Math.cos(wn)),i=Zp(qo,e,ys,!0),s=i?Math.max(1.2,i.t-.35):ys;Xc=s<Xc?s:Sn(Xc,s,Math.min(1,n*4)),pn.position.copy(qo).addScaledVector(e,Xc),pn.lookAt(qo),kr>0&&(pn.position.x+=(Math.random()-.5)*kr,pn.position.y+=(Math.random()-.5)*kr,kr=Math.max(0,kr-n*1.4))}var $u=[],Yu=0;function Op(n){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,2,32,32,30);i.addColorStop(0,n),i.addColorStop(.45,n+"88"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,64,64),e.fillStyle="#fffbe8",e.beginPath(),e.ellipse(32,32,13,9,0,0,Math.PI*2),e.fill(),e.fillStyle="#14081f",e.beginPath(),e.arc(33,32,5,0,Math.PI*2),e.fill();let s=new Io(t);return s.colorSpace=hn,s}var RM={[$.SOCK]:Op("#ff9de2"),[$.GLITTER]:Op("#c79bff")};function CM(n,t){let e=!!te("third");if(Yu-=n,e&&Yu<=0){Yu=.5;let i=Math.floor(Z.x),s=Math.floor(Z.y),r=Math.floor(Z.z),o=6,a=[];for(let c=i-o;c<=i+o;c++)for(let l=s-o;l<=s+o;l++)for(let h=r-o;h<=r+o;h++){let u=Zn(c,l,h);(u===$.SOCK||u===$.GLITTER)&&a.push([(c-i)**2+(l-s)**2+(h-r)**2,c,l,h,u])}a.sort((c,l)=>c[0]-l[0]);for(let c=0;c<28;c++){let l=$u[c],h=a[c];if(!h){l&&(l.visible=!1);continue}l||(l=new xc(new To({depthTest:!1,depthWrite:!1,transparent:!0})),l.renderOrder=999,l.scale.setScalar(.75),_e.add(l),$u.push(l)),l.material.map=RM[h[4]],l.material.needsUpdate=!0,l.position.set(h[1]+.5,h[2]+.5,h[3]+.5),l.visible=!0,l.userData.ph=(h[1]*7+h[3]*3+h[2])%6}}for(let i of $u){if(!e){i.visible=!1;continue}if(i.visible){let s=Math.hypot(i.position.x-Z.x,i.position.y-Z.y,i.position.z-Z.z);i.material.opacity=de(1.25-s/8,0,1)*(.8+Math.sin(t*3+i.userData.ph)*.2)}}}function IM(n,t){Yn+=n/o1,Yn>=1&&(Yn-=1,Jr++,Be(`\u{1F305} Day ${Jr} in the Wobbleverse. The sun winks at you. The moon pretends it didn't see.`));for(let s of hi)Z.using&&Fe[Z.using.type].need===s.id||(ee[s.id]=de(ee[s.id]-s.decay*n*(s.id==="snooze"&&Em()?1.4:1)*u1(),0,100));vM(n),wm(n),bf(),uM(n);for(let s of yi)j1(s,n);CM(n,t),Ye&&Date.now()>=Ye.end&&mM(),Rn==="focus"&&Ye&&(Rt("#focustime").textContent=Af(Ye.end-Date.now()));let e=!Rn&&!Z.using&&gm(),i=Rt("#interact");e?(i.style.display="block",i.textContent=e.kind==="critter"?gs[e.c.type].oracle&&!vi(mn?.id)?`E \u2014 ask ${e.c.name} for today's omen`:`E \u2014 talk to ${e.c.name}`:`E \u2014 use ${Fe[e.f.type].name}`):Z.using?(i.style.display="block",i.textContent="Move or E to get up"):i.style.display="none",qu-=n,(qu<=0||Bn)&&(Sm(),qu=.25),ca&&lm(),Xu-=n,Xu<=0&&(gn(),Xu=10)}function PM(){let n=sn[Qe[vn]];if(Hs.visible=!1,Gs.visible=!1,Ws.visible=!1,zr.visible=!1,cf.visible=!1,Rn||!Zs||!wt)return;if(n.kind==="furn"){let r=mm();r&&(Ws.visible=!0,Ws.scale.set(r.D.w,r.D.h,r.D.d),Ws.position.set(r.x+r.D.w/2,r.y+r.D.h/2,r.z+r.D.d/2),Ws.material.color.set(r.ok?8126386:16731501));return}if(wt.kind==="furn"){let r=wt.f,o=_s(r.type,r.r);Hs.visible=!0,Hs.scale.set(o.w,o.h,o.d),Hs.position.set(r.x+o.w/2,r.y+o.h/2,r.z+o.d/2),Hs.material.color.set(16769126),ie&&ie.f===r&&(Gs.visible=!0,Gs.scale.set(o.w,o.h*ie.prog,o.d),Gs.position.set(r.x+o.w/2,r.y+o.h*ie.prog/2,r.z+o.d/2));return}let t=ul(wt.x,wt.y,wt.z),e=n.kind==="block"&&wt.b!==$.DECO,s=(e?$s[n.block]:$s[wt.b])?Hs:zr;if(s.visible=!0,s.scale.setScalar(1),e?s.position.set(wt.x+wt.n[0]+.5,wt.y+wt.n[1]+.5,wt.z+wt.n[2]+.5):s.position.set(wt.x+.5,wt.y+.5,wt.z+.5),s.material.color.set(t?16777215:16731501),zr.rotation.y+=.015,zr.rotation.x=.3,ie&&ie.tx===wt.x&&ie.ty===wt.y&&ie.tz===wt.z){let r=$s[wt.b]?Gs:cf;r.visible=!0,r.position.set(wt.x+.5,wt.y+.5,wt.z+.5),r.material.opacity=.15+ie.prog*.5,r===Gs?r.scale.setScalar(1):(r.scale.setScalar(.5+ie.prog*.6),r.rotation.copy(zr.rotation))}}function DM(n,t){for(let i of ps)for(let s of i.group.userData.anim)s(n+i.t);let e=new P(Z.x,Z.y+1.2,Z.z);for(let i of nl.children){let s=i.userData.src;if(Zn(s.x,s.y,s.z)!==$.CAP&&Zn(s.x,s.y,s.z)!==$.CAPB){i.visible=!1;continue}i.lookAt(e),i.userData.blink-=t,i.userData.blink<0&&(i.userData.blink=2+Math.random()*6),i.scale.y=i.userData.blink<.12?.1:1}for(let i of yf)i.g.position.y=i.y+Math.sin(n*i.sp+i.ph)*.7;for(let i of el)i.lookAt(e);for(let i of Qp)i.position.x+=i.userData.v*t,i.position.x>170&&(i.position.x=-80),i.userData.eyes&&i.userData.eyes.forEach(s=>{s.lookAt(e),s.scale.y=Math.sin(n*.8+i.position.z)>.97?.1:1})}function LM(n){let t=[],e=0;for(;e<n.length;){let r=n[e],o=1;for(;e+o<n.length&&n[e+o]===r&&o<255;)o++;t.push(r,o),e+=o}let i="",s=new Uint8Array(t);for(let r=0;r<s.length;r+=8192)i+=String.fromCharCode.apply(null,s.subarray(r,r+8192));return btoa(i)}function UM(n,t){let e=atob(n),i=new Uint8Array(t),s=0;for(let r=0;r<e.length;r+=2){let o=e.charCodeAt(r),a=e.charCodeAt(r+1);i.fill(o,s,s+a),s+=a}return i}function gn(){if(!(!Z||!Se))try{localStorage.setItem(lf,JSON.stringify({v:2,seed:Gi,world:LM(Se),player:{x:Z.x,y:Z.y,z:Z.z},cam:[Tn,wn,ys],inv:nn,coins:ui,xp:qs,level:kn,needs:ee,oddities:$n,tasks:Fn,habits:Xi,requests:li,stats:en,focus:Ye,gtime:Yn,dayCount:Jr,eyes:ta,muts:Vi,omen:mn,furniture:ps.map(({type:n,x:t,y:e,z:i,r:s})=>({type:n,x:t,y:e,z:i,r:s}))}))}catch{}}var Tm=()=>({snack:80,snooze:85,giggle:70,bubbles:75,weird:60});function NM(){try{let n=localStorage.getItem(lf);if(!n)return!1;let t=JSON.parse(n);Gi=t.seed,Se=UM(t.world,Gt*Jn*ce),ds=new Int8Array(Gt*ce),aa=new Uint8Array(Gt*Jn*ce);for(let e=0;e<Gt;e++)for(let i=0;i<ce;i++)pf(e,i);Z=sm(t.player.x,t.player.y+.05,t.player.z),t.cam&&([Tn,wn,ys]=t.cam),nn=t.inv||{},ui=t.coins||0,qs=t.xp||0,kn=t.level||1,ee=Object.assign(Tm(),t.needs),$n=t.oddities||{},Fn=t.tasks||[],Xi=t.habits||[],li=t.requests||[],en=Object.assign(en,t.stats),Ye=t.focus||null,Yn=t.gtime??.32,Jr=t.dayCount||1,ta=t.eyes||[],Vi=t.muts||{},mn=t.omen||null;for(let e of t.furniture||[])Mf({...e,r:e.r||0});return!0}catch(n){return console.warn("load failed",n),!1}}function OM(){g1(Math.floor(Math.random()*1e6));let n=Oe.h+1;Z=sm(Oe.x+.5,n+.05,Oe.z+.5),nn={wood:6,plank:8,dirt:12,lamp:2,bun:2,joke:1},ui=30,qs=0,kn=1,ee=Tm(),$n={},Vi={},mn=null,Fn=[{id:1,text:"Drink a glass of water (hydrate the gremlin)",diff:"tiny"},{id:2,text:"Add your own real-life task here",diff:"normal"}],Xi=[],li=[],Ye=null,Yn=.32,Jr=1,en={tasksDone:0,focusDone:0,focusMinutes:0,today:Wi(),doneToday:0};let t=[{type:"board",x:Oe.x+2,z:Oe.z-3,r:0},{type:"bed",x:Oe.x-5,z:Oe.z-2,r:1},{type:"desk",x:Oe.x-1,z:Oe.z-4,r:0}];for(let e of t)um(e.type,e.x,n,e.z,e.r)&&Mf({...e,y:n})}Rt("#resetbtn").addEventListener("click",()=>{confirm("Reset the whole Wobbleverse? Tasks, world, oddities \u2014 all gone.")&&(localStorage.removeItem(lf),Zs=!1,location.reload())});window.addEventListener("beforeunload",()=>{Zs&&gn()});document.addEventListener("visibilitychange",()=>{document.hidden&&Zs&&gn()});var Am=NM();Am||OM();D1();for(let n=0;n<Ko;n++)for(let t=0;t<jo;t++)$p(n,t);H1();W1();X1();K1();xs=q1();_e.add(xs);il();im=tm();qo.set(Z.x,Z.y+1.2,Z.z);lm();Sm();var Fp=performance.now(),Fr=0;function Rm(n){let t=Math.min(.05,(n-Fp)/1e3);Fp=n,Fr+=t,Zs?IM(t,Fr):(Tn+=t*.08,wm(t)),P1(3),TM(Fr),DM(Fr,t);for(let e of yi)Q1(e,Fr,t);MM(Fr,t),eM(t),PM(),la.render(_e,pn),sM(t),requestAnimationFrame(Rm)}requestAnimationFrame(Rm);Rt("#startbtn").addEventListener("click",()=>{fl(),ze("boing"),Rt("#title").style.display="none",Zs=!0,Am?(Be(`Welcome back! ${Fn.length} quests await.`,"gold"),vi(mn?.id)||setTimeout(()=>Be("\u{1F52E} Featherwick the Oracle has a fresh omen for you today."),2200)):(setTimeout(()=>Be("\u{1F44B} Welcome, gremlin! Press H for help, T for your Quest Scroll.","gold"),300),setTimeout(()=>Be("Finish real tasks \u2192 earn coins \u2192 build a cute, creepy little home."),2400))});window.__mischief={findCave:()=>{let n=null;for(let t=4;t<Gt-4;t++)for(let e=4;e<ce-4;e++)for(let i=2;i<18;i++){if(!Un(t,i-1,e)||Un(t,i,e)||Un(t,i+1,e)||Un(t,i+2,e)||aa[le(t,i,e)]<6)continue;let s=0;for(let r=-3;r<=3;r++)for(let o=-3;o<=3;o++)Un(t+r,i+1,e+o)||s++;(!n||s>n[3])&&(n=[t,i,e,s])}return n&&(Z.x=n[0]+.5,Z.y=n[1]+.01,Z.z=n[2]+.5,Z.vy=0,ys=5),n},findDeco:n=>{let t=[];for(let e=2;e<Gt-2;e++)for(let i=2;i<ce-2;i++)for(let s=ds[e+Gt*i];s<=ds[e+Gt*i]+1;s++)An(e,s,i)&&Se[le(e,s,i)]===$.DECO&&Yp(e,s,i)===n&&t.push([e,s,i,Math.hypot(e-Oe.x,i-Oe.z)]);return t.sort((e,i)=>e[3]-i[3]).slice(0,5)},addItem:$i,interact:wf,renderer:la,get player(){return Z},get coins(){return ui},get inv(){return nn},get furniture(){return ps},get critters(){return yi},get target(){return wt},camera:pn,completeTask:_m,openPanel:sl,closePanels:Qr,setTime:n=>{Yn=n},setCam:(n,t,e)=>{Tn=n,wn=t,ys=e},showPlayer:n=>{xs.visible=n},get muts(){return Vi},get omen(){return mn},get needs(){return ee},get level(){return kn},mutPoints:rl,gainXP:cm,breakBlock:Ef,talkTo:ym,renderMut:Xs,setMut:(n,t)=>{Vi[n]=t,il(),Bn=!0},setLevel:n=>{kn=n,Bn=!0},get tremorN(){return hf}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
