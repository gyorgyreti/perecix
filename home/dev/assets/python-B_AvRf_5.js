import{g as Me,a as Fe,r as f,b as He,ad as ca,ae as da,W as jn,af as ua,ag as pa,j as n,d as Se,f as Ve,s as le,m as We,ah as Gt,i as z,c as _n,ai as yt,aj as ma,e as Ae,ak as Ss,al as ha,am as Q,h as qt,T as h,an as _t,ao as Ts,ap as fa,aq as ze,k as j,ar as Fn,a0 as he,B as b,y as ln,o as v,Z as ga,$ as va,A as ee,v as U,J as En,as as we,at as ya,au as Hn,U as An,av as _a,aw as Ue,I as ve,ax as ba,ay as ka,M as De,az as Qe,aA as zs,aB as xa,aC as wa,aD as ja,aE as Ea,t as Sa,q as be,aF as Ns,w as ke,aG as Yt,aH as Ta,aI as ye,p as ne,aJ as As,aK as Cn,aL as za,P as Na,a2 as Vn,a3 as bt,a5 as kt,aM as xt,aN as Cs,aO as Aa,aP as Ca,aQ as Oa,aR as Ia,aS as Da,aT as Jt,x as Wn,C as Ra,aU as oe,aV as Os,aW as je,aX as Pa,aY as La,aZ as Ma,a6 as Is,a7 as Ds,a_ as bn,a$ as Oe,b0 as Un,b1 as Fa,b2 as _e,b3 as sn,b4 as wt,b5 as Ha,b6 as jt,b7 as Rs,b8 as Va,b9 as Et,ba as Wa,bb as Ps,bc as Ls,bd as Ua,be as Ba,bf as Ms,bg as $a,bh as Ka,bi as Ga,bj as qa,bk as Fs,bl as Ya,bm as Ja,bn as Xa,bo as Hs,bp as Qa,bq as me,br as Vs,S as rn,l as cn,bs as Za,ac as Ws,bt as eo,bu as no,bv as to,bw as Xt,bx as so,by as ro,bz as ao,bA as oo,_ as Ee}from"./index-Dd-qiNFa.js";function io(e){return Me("MuiCollapse",e)}Fe("MuiCollapse",["root","horizontal","vertical","entered","hidden","wrapper","wrapperInner"]);const lo=e=>{const{orientation:t,classes:s}=e,r={root:["root",`${t}`],entered:["entered"],hidden:["hidden"],wrapper:["wrapper",`${t}`],wrapperInner:["wrapperInner",`${t}`]};return Ve(r,io,s)},co=le("div",{name:"MuiCollapse",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:s}=e;return[t.root,t[s.orientation],s.state==="entered"&&t.entered,s.state==="exited"&&!s.in&&s.collapsedSize==="0px"&&t.hidden]}})(We(({theme:e})=>({height:0,overflow:"hidden",transition:e.transitions.create("height"),variants:[{props:{orientation:"horizontal"},style:{height:"auto",width:0,transition:e.transitions.create("width")}},{props:{state:"entered"},style:{height:"auto",overflow:"visible"}},{props:{state:"entered",orientation:"horizontal"},style:{width:"auto"}},{props:({ownerState:t})=>t.state==="exited"&&!t.in&&t.collapsedSize==="0px",style:{visibility:"hidden"}}]}))),uo=le("div",{name:"MuiCollapse",slot:"Wrapper",overridesResolver:(e,t)=>t.wrapper})({display:"flex",width:"100%",variants:[{props:{orientation:"horizontal"},style:{width:"auto",height:"100%"}}]}),po=le("div",{name:"MuiCollapse",slot:"WrapperInner",overridesResolver:(e,t)=>t.wrapperInner})({width:"100%",variants:[{props:{orientation:"horizontal"},style:{width:"auto",height:"100%"}}]}),On=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiCollapse"}),{addEndListener:a,children:i,className:o,collapsedSize:l="0px",component:c,easing:d,in:u,onEnter:p,onEntered:y,onEntering:m,onExit:g,onExited:_,onExiting:x,orientation:E="vertical",style:O,timeout:S=ca.standard,TransitionComponent:k=da,...A}=r,P={...r,orientation:E,collapsedSize:l},I=lo(P),M=jn(),H=ua(),N=f.useRef(null),R=f.useRef(),B=typeof l=="number"?`${l}px`:l,q=E==="horizontal",Y=q?"width":"height",W=f.useRef(null),K=pa(s,W),ce=D=>te=>{if(D){const J=W.current;te===void 0?D(J):D(J,te)}},Z=()=>N.current?N.current[q?"clientWidth":"clientHeight"]:0,re=ce((D,te)=>{N.current&&q&&(N.current.style.position="absolute"),D.style[Y]=B,p&&p(D,te)}),L=ce((D,te)=>{const J=Z();N.current&&q&&(N.current.style.position="");const{duration:F,easing:se}=Gt({style:O,timeout:S,easing:d},{mode:"enter"});if(S==="auto"){const un=M.transitions.getAutoHeightDuration(J);D.style.transitionDuration=`${un}ms`,R.current=un}else D.style.transitionDuration=typeof F=="string"?F:`${F}ms`;D.style[Y]=`${J}px`,D.style.transitionTimingFunction=se,m&&m(D,te)}),ae=ce((D,te)=>{D.style[Y]="auto",y&&y(D,te)}),Xe=ce(D=>{D.style[Y]=`${Z()}px`,g&&g(D)}),Ie=ce(_),C=ce(D=>{const te=Z(),{duration:J,easing:F}=Gt({style:O,timeout:S,easing:d},{mode:"exit"});if(S==="auto"){const se=M.transitions.getAutoHeightDuration(te);D.style.transitionDuration=`${se}ms`,R.current=se}else D.style.transitionDuration=typeof J=="string"?J:`${J}ms`;D.style[Y]=B,D.style.transitionTimingFunction=F,x&&x(D)}),G=D=>{S==="auto"&&H.start(R.current||0,D),a&&a(W.current,D)};return n.jsx(k,{in:u,onEnter:re,onEntered:ae,onEntering:L,onExit:Xe,onExited:Ie,onExiting:C,addEndListener:G,nodeRef:W,timeout:S==="auto"?null:S,...A,children:(D,{ownerState:te,...J})=>n.jsx(co,{as:c,className:Se(I.root,o,{entered:I.entered,exited:!u&&B==="0px"&&I.hidden}[D]),style:{[q?"minWidth":"minHeight"]:B,...O},ref:K,ownerState:{...P,state:D},...J,children:n.jsx(uo,{ownerState:{...P,state:D},className:I.wrapper,ref:N,children:n.jsx(po,{ownerState:{...P,state:D},className:I.wrapperInner,children:i})})})})});On&&(On.muiSupportAuto=!0);const mo=z(n.jsx("path",{d:"M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"}),"Person");function ho(e){return Me("MuiAvatar",e)}Fe("MuiAvatar",["root","colorDefault","circular","rounded","square","img","fallback"]);const fo=e=>{const{classes:t,variant:s,colorDefault:r}=e;return Ve({root:["root",s,r&&"colorDefault"],img:["img"],fallback:["fallback"]},ho,t)},go=le("div",{name:"MuiAvatar",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:s}=e;return[t.root,t[s.variant],s.colorDefault&&t.colorDefault]}})(We(({theme:e})=>({position:"relative",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,width:40,height:40,fontFamily:e.typography.fontFamily,fontSize:e.typography.pxToRem(20),lineHeight:1,borderRadius:"50%",overflow:"hidden",userSelect:"none",variants:[{props:{variant:"rounded"},style:{borderRadius:(e.vars||e).shape.borderRadius}},{props:{variant:"square"},style:{borderRadius:0}},{props:{colorDefault:!0},style:{color:(e.vars||e).palette.background.default,...e.vars?{backgroundColor:e.vars.palette.Avatar.defaultBg}:{backgroundColor:e.palette.grey[400],...e.applyStyles("dark",{backgroundColor:e.palette.grey[600]})}}}]}))),vo=le("img",{name:"MuiAvatar",slot:"Img",overridesResolver:(e,t)=>t.img})({width:"100%",height:"100%",textAlign:"center",objectFit:"cover",color:"transparent",textIndent:1e4}),yo=le(mo,{name:"MuiAvatar",slot:"Fallback",overridesResolver:(e,t)=>t.fallback})({width:"75%",height:"75%"});function _o({crossOrigin:e,referrerPolicy:t,src:s,srcSet:r}){const[a,i]=f.useState(!1);return f.useEffect(()=>{if(!s&&!r)return;i(!1);let o=!0;const l=new Image;return l.onload=()=>{o&&i("loaded")},l.onerror=()=>{o&&i("error")},l.crossOrigin=e,l.referrerPolicy=t,l.src=s,r&&(l.srcset=r),()=>{o=!1}},[e,t,s,r]),a}const bo=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiAvatar"}),{alt:a,children:i,className:o,component:l="div",slots:c={},slotProps:d={},imgProps:u,sizes:p,src:y,srcSet:m,variant:g="circular",..._}=r;let x=null;const E={...r,component:l,variant:g},O=_o({...u,...typeof d.img=="function"?d.img(E):d.img,src:y,srcSet:m}),S=y||m,k=S&&O!=="error";E.colorDefault=!k,delete E.ownerState;const A=fo(E),[P,I]=_n("img",{className:A.img,elementType:vo,externalForwardedProps:{slots:c,slotProps:{img:{...u,...d.img}}},additionalProps:{alt:a,src:y,srcSet:m,sizes:p},ownerState:E});return k?x=n.jsx(P,{...I}):i||i===0?x=i:S&&a?x=a[0]:x=n.jsx(yo,{ownerState:E,className:A.fallback}),n.jsx(go,{as:l,className:Se(A.root,o),ref:s,..._,ownerState:E,children:x})});function ko(e){return Me("MuiCardActionArea",e)}const et=Fe("MuiCardActionArea",["root","focusVisible","focusHighlight"]),xo=e=>{const{classes:t}=e;return Ve({root:["root"],focusHighlight:["focusHighlight"]},ko,t)},wo=le(yt,{name:"MuiCardActionArea",slot:"Root",overridesResolver:(e,t)=>t.root})(We(({theme:e})=>({display:"block",textAlign:"inherit",borderRadius:"inherit",width:"100%",[`&:hover .${et.focusHighlight}`]:{opacity:(e.vars||e).palette.action.hoverOpacity,"@media (hover: none)":{opacity:0}},[`&.${et.focusVisible} .${et.focusHighlight}`]:{opacity:(e.vars||e).palette.action.focusOpacity}}))),jo=le("span",{name:"MuiCardActionArea",slot:"FocusHighlight",overridesResolver:(e,t)=>t.focusHighlight})(We(({theme:e})=>({overflow:"hidden",pointerEvents:"none",position:"absolute",top:0,right:0,bottom:0,left:0,borderRadius:"inherit",opacity:0,backgroundColor:"currentcolor",transition:e.transitions.create("opacity",{duration:e.transitions.duration.short})}))),Hd=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiCardActionArea"}),{children:a,className:i,focusVisibleClassName:o,slots:l={},slotProps:c={},...d}=r,u=r,p=xo(u),y={slots:l,slotProps:c},[m,g]=_n("root",{elementType:wo,externalForwardedProps:{...y,...d},shouldForwardComponentProp:!0,ownerState:u,ref:s,className:Se(p.root,i),additionalProps:{focusVisibleClassName:Se(o,p.focusVisible)}}),[_,x]=_n("focusHighlight",{elementType:jo,externalForwardedProps:y,ownerState:u,ref:s,className:p.focusHighlight});return n.jsxs(m,{...g,children:[a,n.jsx(_,{...x})]})}),Eo=z(n.jsx("path",{d:"M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"}),"CheckBoxOutlineBlank"),So=z(n.jsx("path",{d:"M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"}),"CheckBox"),To=z(n.jsx("path",{d:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2z"}),"IndeterminateCheckBox");function zo(e){return Me("MuiCheckbox",e)}const nt=Fe("MuiCheckbox",["root","checked","disabled","indeterminate","colorPrimary","colorSecondary","sizeSmall","sizeMedium"]),No=e=>{const{classes:t,indeterminate:s,color:r,size:a}=e,i={root:["root",s&&"indeterminate",`color${Ae(r)}`,`size${Ae(a)}`]},o=Ve(i,zo,t);return{...t,...o}},Ao=le(ha,{shouldForwardProp:e=>Ss(e)||e==="classes",name:"MuiCheckbox",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:s}=e;return[t.root,s.indeterminate&&t.indeterminate,t[`size${Ae(s.size)}`],s.color!=="default"&&t[`color${Ae(s.color)}`]]}})(We(({theme:e})=>({color:(e.vars||e).palette.text.secondary,variants:[{props:{color:"default",disableRipple:!1},style:{"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})`:Q(e.palette.action.active,e.palette.action.hoverOpacity)}}},...Object.entries(e.palette).filter(qt()).map(([t])=>({props:{color:t,disableRipple:!1},style:{"&:hover":{backgroundColor:e.vars?`rgba(${e.vars.palette[t].mainChannel} / ${e.vars.palette.action.hoverOpacity})`:Q(e.palette[t].main,e.palette.action.hoverOpacity)}}})),...Object.entries(e.palette).filter(qt()).map(([t])=>({props:{color:t},style:{[`&.${nt.checked}, &.${nt.indeterminate}`]:{color:(e.vars||e).palette[t].main},[`&.${nt.disabled}`]:{color:(e.vars||e).palette.action.disabled}}})),{props:{disableRipple:!1},style:{"&:hover":{"@media (hover: none)":{backgroundColor:"transparent"}}}}]}))),Co=n.jsx(So,{}),Oo=n.jsx(Eo,{}),Io=n.jsx(To,{}),Do=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiCheckbox"}),{checkedIcon:a=Co,color:i="primary",icon:o=Oo,indeterminate:l=!1,indeterminateIcon:c=Io,inputProps:d,size:u="medium",disableRipple:p=!1,className:y,slots:m={},slotProps:g={},..._}=r,x=l?c:o,E=l?c:a,O={...r,disableRipple:p,color:i,indeterminate:l,size:u},S=No(O),k=g.input??d,[A,P]=_n("root",{ref:s,elementType:Ao,className:Se(S.root,y),shouldForwardComponentProp:!0,externalForwardedProps:{slots:m,slotProps:g,..._},ownerState:O,additionalProps:{type:"checkbox",icon:f.cloneElement(x,{fontSize:x.props.fontSize??u}),checkedIcon:f.cloneElement(E,{fontSize:E.props.fontSize??u}),disableRipple:p,slots:m,slotProps:{input:ma(typeof k=="function"?k(O):k,{"data-indeterminate":l})}}});return n.jsx(A,{...P,classes:S})});function Ro(e){return Me("MuiDialogContentText",e)}Fe("MuiDialogContentText",["root"]);const Po=e=>{const{classes:t}=e,r=Ve({root:["root"]},Ro,t);return{...t,...r}},Lo=le(h,{shouldForwardProp:e=>Ss(e)||e==="classes",name:"MuiDialogContentText",slot:"Root",overridesResolver:(e,t)=>t.root})({}),St=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiDialogContentText"}),{children:a,className:i,...o}=r,l=Po(o);return n.jsx(Lo,{component:"p",variant:"body1",color:"textSecondary",ref:s,ownerState:o,className:Se(l.root,i),...r,classes:l})});function Mo(e){return Me("MuiFormControlLabel",e)}const mn=Fe("MuiFormControlLabel",["root","labelPlacementStart","labelPlacementTop","labelPlacementBottom","disabled","label","error","required","asterisk"]),Fo=e=>{const{classes:t,disabled:s,labelPlacement:r,error:a,required:i}=e,o={root:["root",s&&"disabled",`labelPlacement${Ae(r)}`,a&&"error",i&&"required"],label:["label",s&&"disabled"],asterisk:["asterisk",a&&"error"]};return Ve(o,Mo,t)},Ho=le("label",{name:"MuiFormControlLabel",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:s}=e;return[{[`& .${mn.label}`]:t.label},t.root,t[`labelPlacement${Ae(s.labelPlacement)}`]]}})(We(({theme:e})=>({display:"inline-flex",alignItems:"center",cursor:"pointer",verticalAlign:"middle",WebkitTapHighlightColor:"transparent",marginLeft:-11,marginRight:16,[`&.${mn.disabled}`]:{cursor:"default"},[`& .${mn.label}`]:{[`&.${mn.disabled}`]:{color:(e.vars||e).palette.text.disabled}},variants:[{props:{labelPlacement:"start"},style:{flexDirection:"row-reverse",marginRight:-11}},{props:{labelPlacement:"top"},style:{flexDirection:"column-reverse"}},{props:{labelPlacement:"bottom"},style:{flexDirection:"column"}},{props:({labelPlacement:t})=>t==="start"||t==="top"||t==="bottom",style:{marginLeft:16}}]}))),Vo=le("span",{name:"MuiFormControlLabel",slot:"Asterisk",overridesResolver:(e,t)=>t.asterisk})(We(({theme:e})=>({[`&.${mn.error}`]:{color:(e.vars||e).palette.error.main}}))),Qt=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiFormControlLabel"}),{checked:a,className:i,componentsProps:o={},control:l,disabled:c,disableTypography:d,inputRef:u,label:p,labelPlacement:y="end",name:m,onChange:g,required:_,slots:x={},slotProps:E={},value:O,...S}=r,k=_t(),A=c??l.props.disabled??(k==null?void 0:k.disabled),P=_??l.props.required,I={disabled:A,required:P};["checked","name","onChange","value","inputRef"].forEach(W=>{typeof l.props[W]>"u"&&typeof r[W]<"u"&&(I[W]=r[W])});const M=Ts({props:r,muiFormControl:k,states:["error"]}),H={...r,disabled:A,labelPlacement:y,required:P,error:M.error},N=Fo(H),R={slots:x,slotProps:{...o,...E}},[B,q]=_n("typography",{elementType:h,externalForwardedProps:R,ownerState:H});let Y=p;return Y!=null&&Y.type!==h&&!d&&(Y=n.jsx(B,{component:"span",...q,className:Se(N.label,q==null?void 0:q.className),children:Y})),n.jsxs(Ho,{className:Se(N.root,i),ownerState:H,ref:s,...S,children:[f.cloneElement(l,I),P?n.jsxs("div",{children:[Y,n.jsxs(Vo,{ownerState:H,"aria-hidden":!0,className:N.asterisk,children:[" ","*"]})]}):Y]})});function Wo(e){return Me("MuiFormGroup",e)}Fe("MuiFormGroup",["root","row","error"]);const Uo=e=>{const{classes:t,row:s,error:r}=e;return Ve({root:["root",s&&"row",r&&"error"]},Wo,t)},Bo=le("div",{name:"MuiFormGroup",slot:"Root",overridesResolver:(e,t)=>{const{ownerState:s}=e;return[t.root,s.row&&t.row]}})({display:"flex",flexDirection:"column",flexWrap:"wrap",variants:[{props:{row:!0},style:{flexDirection:"row"}}]}),$o=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiFormGroup"}),{className:a,row:i=!1,...o}=r,l=_t(),c=Ts({props:r,muiFormControl:l,states:["error"]}),d={...r,row:i,error:c.error},u=Uo(d);return n.jsx(Bo,{className:Se(u.root,a),ownerState:d,ref:s,...o})});function Ko(e){return Me("MuiInputAdornment",e)}const Zt=Fe("MuiInputAdornment",["root","filled","standard","outlined","positionStart","positionEnd","disablePointerEvents","hiddenLabel","sizeSmall"]);var es;const Go=(e,t)=>{const{ownerState:s}=e;return[t.root,t[`position${Ae(s.position)}`],s.disablePointerEvents===!0&&t.disablePointerEvents,t[s.variant]]},qo=e=>{const{classes:t,disablePointerEvents:s,hiddenLabel:r,position:a,size:i,variant:o}=e,l={root:["root",s&&"disablePointerEvents",a&&`position${Ae(a)}`,o,r&&"hiddenLabel",i&&`size${Ae(i)}`]};return Ve(l,Ko,t)},Yo=le("div",{name:"MuiInputAdornment",slot:"Root",overridesResolver:Go})(We(({theme:e})=>({display:"flex",maxHeight:"2em",alignItems:"center",whiteSpace:"nowrap",color:(e.vars||e).palette.action.active,variants:[{props:{variant:"filled"},style:{[`&.${Zt.positionStart}&:not(.${Zt.hiddenLabel})`]:{marginTop:16}}},{props:{position:"start"},style:{marginRight:8}},{props:{position:"end"},style:{marginLeft:8}},{props:{disablePointerEvents:!0},style:{pointerEvents:"none"}}]}))),Us=f.forwardRef(function(t,s){const r=He({props:t,name:"MuiInputAdornment"}),{children:a,className:i,component:o="div",disablePointerEvents:l=!1,disableTypography:c=!1,position:d,variant:u,...p}=r,y=_t()||{};let m=u;u&&y.variant,y&&!m&&(m=y.variant);const g={...r,hiddenLabel:y.hiddenLabel,size:y.size,disablePointerEvents:l,position:d,variant:m},_=qo(g);return n.jsx(fa.Provider,{value:null,children:n.jsx(Yo,{as:o,ownerState:g,className:Se(_.root,i),ref:s,...p,children:typeof a=="string"&&!c?n.jsx(h,{color:"textSecondary",children:a}):n.jsxs(f.Fragment,{children:[d==="start"?es||(es=n.jsx("span",{className:"notranslate","aria-hidden":!0,children:"​"})):null,a]})})})}),tt={percent:"%",wh:"Wh",w:"W",celsius:"°C",hpa:"hPa",kmh:"km/h",mm:"mm"};function Bs(e){return e<=3600?{divisor:60,digits:0}:{divisor:3600,digits:1}}function Jo(){const{locale:e}=ze(),t=j(Fn),s=f.useCallback((l,c=1)=>l.toLocaleString(e,{maximumFractionDigits:c}),[e]),r=f.useCallback((l,c)=>{if(l==null)return"–";switch(c){case"duration":{const d=Math.round(l/60),u=Math.floor(d/60);return u?`${u} ${t("hoursShort")} ${d%60} ${t("minutesShort")}`:`${d} ${t("minutesShort")}`}case"wh":return l>=1e3?`${s(l/1e3,2)} kWh`:`${s(l,1)} Wh`;case"count":return s(l,0);case"percent":return`${s(l,1)}%`;default:return`${s(l,1)} ${tt[c]}`}},[s,t]),a=f.useCallback((l,c)=>{if(l==="duration"){const u=Bs(c).divisor===60?t("minutesShort"):t("hoursShort");return c<=3600?t("perHour",{unit:u}):c<=6*3600?t("per6h",{unit:u}):t("perDay",{unit:u})}if(l==="count")return"";if(l==="wh"||l==="mm"){const d=tt[l];return c<=3600?t("perHour",{unit:d}):c<=6*3600?t("per6h",{unit:d}):t("perDay",{unit:d})}return tt[l]??""},[t]),i=f.useCallback((l,c,d=!1)=>{const u=new Date(l*1e3);if(c<=3600)return u.toLocaleTimeString(e,{hour:"2-digit",minute:"2-digit"});const p=u.toLocaleDateString(e,{month:"2-digit",day:"2-digit"});return c<86400&&!d?`${p} ${u.toLocaleTimeString(e,{hour:"2-digit",minute:"2-digit"})}`:p},[e]),o=f.useCallback(l=>({"24h":t("range24h"),"7d":t("range7d"),"30d":t("range30d")})[l],[t]);return{number:s,value:r,axisUnit:a,bucket:i,rangeLabel:o,locale:e}}function Xo(e,t,s=4){e===t&&(t=e+1,e=e>0?Math.max(0,e-1):e-1);const r=(t-e)/s,a=10**Math.floor(Math.log10(r)),i=[1,2,2.5,5,10].map(d=>d*a).find(d=>d>=r)??10*a,o=Math.floor(e/i)*i,l=Math.ceil(t/i)*i,c=[];for(let d=o;d<=l+i/2;d+=i)c.push(Math.round(d*1e6)/1e6);return c}const ns={teal:["#0f8a6c","#199e7e"],orange:["#c96b1c","#d27a2c"],blue:["#2a78d6","#3987e5"]},st=180,ue={top:12,right:12,bottom:24,left:44};function Qo(e,t,s,r){const a=Math.min(4,s/2,r);return`M${e},${t+r}V${t+a}Q${e},${t} ${e+a},${t}H${e+s-a}Q${e+s},${t} ${e+s},${t+a}V${t+r}Z`}function Zo(e){const{title:t,caption:s,type:r,color:a,buckets:i,values:o,band:l,yMin:c,yMax:d,tick:u,describe:p,bucketLabel:y,summary:m}=e,g=j(Fn),_=f.useId(),x=f.useRef(null),[E,O]=f.useState(560),[S,k]=f.useState(null);f.useEffect(()=>{const C=x.current;if(!C)return;const G=new ResizeObserver(D=>O(Math.max(240,D[0].contentRect.width)));return G.observe(C),()=>G.disconnect()},[]);const A=o.length,P=E-ue.left-ue.right,I=st-ue.top-ue.bottom,M=P/A,H=[...o,...l?[...l[0],...l[1]]:[]].filter(C=>C!==null),N=c??(r==="bar"?0:Math.min(...H,1/0)),R=d??(r==="bar"?Math.max(1,...H):Math.max(...H,-1/0)),B=H.length?Xo(Number.isFinite(N)?N:0,Number.isFinite(R)?R:1):[0,1],[q,Y]=[c??B[0],d??B[B.length-1]],W=C=>ue.top+I*(1-(C-q)/(Y-q||1)),K=C=>ue.left+M*(C+.5),ce=W(Math.max(q,Math.min(0,Y))),Z=[];o.forEach((C,G)=>{if(C===null)return;const D=Z[Z.length-1];D&&D[D.length-1]===G-1?D.push(G):Z.push([G])});const re=Z.length?Z[Z.length-1][Z[Z.length-1].length-1]:null,L=Math.max(1,Math.ceil(A/Math.max(2,Math.floor(P/70))));function ae(C){const G=C.currentTarget.getBoundingClientRect(),D=Math.floor((C.clientX-G.left)/(G.width/A));k(Math.max(0,Math.min(A-1,D)))}function Xe(C){C.key==="ArrowLeft"||C.key==="ArrowRight"?(C.preventDefault(),k(G=>Math.max(0,Math.min(A-1,(G??re??A-1)+(C.key==="ArrowLeft"?-1:1))))):C.key==="Escape"&&k(null)}const Ie=S!==null?p(S):null;return n.jsxs(he,{sx:C=>({p:2,"--series":ns[a][0],...C.applyStyles("dark",{"--series":ns[a][1]})}),children:[n.jsx(h,{id:_,variant:"subtitle2",component:"h3",fontWeight:650,children:t}),n.jsx(h,{variant:"caption",color:"text.secondary",children:s}),n.jsxs(b,{ref:x,sx:{position:"relative",mt:1},children:[n.jsxs("svg",{width:E,height:st,role:"img","aria-labelledby":_,"aria-describedby":`${_}-summary`,tabIndex:0,onKeyDown:Xe,onFocus:()=>k(C=>C??re),onBlur:()=>k(null),style:{display:"block",overflow:"visible",outline:"none"},children:[n.jsx("desc",{id:`${_}-summary`,children:m}),B.filter(C=>C>=q&&C<=Y).map(C=>n.jsxs("g",{children:[n.jsx("line",{x1:ue.left,x2:E-ue.right,y1:W(C),y2:W(C),stroke:"currentColor",strokeOpacity:.12,strokeWidth:1}),n.jsx("text",{x:ue.left-8,y:W(C)+4,textAnchor:"end",fontSize:11,fill:"currentColor",fillOpacity:.6,style:{fontVariantNumeric:"tabular-nums"},children:u(C)})]},C)),i.map((C,G)=>G%L===0&&n.jsx("text",{x:K(G),y:st-6,textAnchor:"middle",fontSize:11,fill:"currentColor",fillOpacity:.6,children:y(C,!0)},C)),r==="bar"?o.map((C,G)=>{if(C===null||C===0)return null;const D=Math.max(2,Math.min(24,M-2,M*.7)),te=Math.min(W(C),ce);return n.jsx("path",{d:Qo(K(G)-D/2,te,D,Math.max(1,Math.abs(ce-W(C)))),fill:"var(--series)",opacity:S===null||S===G?1:.45},G)}):n.jsxs(n.Fragment,{children:[Z.map(C=>{const G=C.map((F,se)=>`${se?"L":"M"}${K(F)},${W(o[F])}`).join(""),D=l?C.map(F=>l[0][F]??o[F]):C.map(()=>q),te=l?C.map(F=>l[1][F]??o[F]):C.map(F=>o[F]),J=C.map((F,se)=>`${se?"L":"M"}${K(F)},${W(te[se])}`).join("")+[...C].reverse().map((F,se)=>`L${K(F)},${W(D[C.length-1-se])}`).join("")+"Z";return n.jsxs("g",{children:[n.jsx("path",{d:J,fill:"var(--series)",fillOpacity:l?.16:.1}),n.jsx("path",{d:G,fill:"none",stroke:"var(--series)",strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),C.length===1&&n.jsx("circle",{cx:K(C[0]),cy:W(o[C[0]]),r:3,fill:"var(--series)"})]},C[0])}),re!==null&&n.jsx("circle",{cx:K(re),cy:W(o[re]),r:4,fill:"var(--series)",stroke:"var(--mui-palette-background-paper)",strokeWidth:2}),S!==null&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:K(S),x2:K(S),y1:ue.top,y2:ue.top+I,stroke:"currentColor",strokeOpacity:.35,strokeWidth:1}),o[S]!==null&&n.jsx("circle",{cx:K(S),cy:W(o[S]),r:4,fill:"var(--series)",stroke:"var(--mui-palette-background-paper)",strokeWidth:2})]})]}),n.jsx("rect",{x:ue.left,y:ue.top,width:P,height:I,fill:"transparent",onPointerMove:ae,onPointerDown:ae,onPointerLeave:()=>k(null)})]}),Ie&&S!==null&&n.jsxs(b,{role:"status",sx:{position:"absolute",top:0,pointerEvents:"none",px:1.25,py:.75,borderRadius:1,bgcolor:"background.paper",border:1,borderColor:"divider",boxShadow:3,whiteSpace:"nowrap",left:Math.min(Math.max(0,K(S)-60),E-150)},children:[n.jsxs(h,{variant:"body2",fontWeight:700,sx:{display:"flex",alignItems:"center",gap:.75},children:[n.jsx(b,{component:"span","aria-hidden":!0,sx:{width:12,height:2,borderRadius:1,bgcolor:"var(--series)"}}),Ie.value]}),Ie.range&&n.jsx(h,{variant:"caption",color:"text.secondary",display:"block",children:Ie.range}),n.jsx(h,{variant:"caption",color:"text.secondary",display:"block",children:y(i[S])})]})]}),n.jsxs(b,{component:"details",sx:{mt:1,"& summary":{cursor:"pointer",color:"text.secondary",fontSize:13}},children:[n.jsx("summary",{children:g("table")}),n.jsxs(b,{component:"table",sx:{mt:1,width:"100%",borderCollapse:"collapse",fontSize:13,fontVariantNumeric:"tabular-nums","& th, & td":{textAlign:"left",py:.25,pr:2,borderBottom:1,borderColor:"divider"}},children:[n.jsx("thead",{children:n.jsxs("tr",{children:[n.jsx("th",{children:g("time")}),n.jsx("th",{children:g("value")}),l&&n.jsxs("th",{children:[g("min")," – ",g("max")]})]})}),n.jsx("tbody",{children:i.map((C,G)=>{const D=p(G);return n.jsxs("tr",{children:[n.jsx("td",{children:y(C)}),n.jsx("td",{children:D.value}),l&&n.jsx("td",{children:D.range??"–"})]},C)})})]})]})]})}const ei=z(n.jsx("path",{d:"M14.5 17c0 1.65-1.35 3-3 3s-3-1.35-3-3h2c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1H2v-2h9.5c1.65 0 3 1.35 3 3M19 6.5C19 4.57 17.43 3 15.5 3S12 4.57 12 6.5h2c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S16.33 8 15.5 8H2v2h13.5c1.93 0 3.5-1.57 3.5-3.5m-.5 4.5H2v2h16.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5v2c1.93 0 3.5-1.57 3.5-3.5S20.43 11 18.5 11"}),"AirOutlined"),ts=z(n.jsx("path",{d:"M17 5v16c0 .55-.45 1-1 1H8c-.55 0-1-.45-1-1V5c0-.55.45-1 1-1h2V2h4v2h2c.55 0 1 .45 1 1m-2 1H9v4h6z"}),"Battery5BarOutlined"),Tt=z(n.jsx("path",{d:"M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m-3.6 13.9 1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2z"}),"DirectionsRunOutlined"),ni=z(n.jsx("path",{d:"M11 7h6v2h-6zm0 4h6v2h-6zm0 4h6v2h-6zM7 7h2v2H7zm0 4h2v2H7zm0 4h2v2H7zM20.1 3H3.9c-.5 0-.9.4-.9.9v16.2c0 .4.4.9.9.9h16.2c.4 0 .9-.5.9-.9V3.9c0-.5-.5-.9-.9-.9M19 19H5V5h14z"}),"ListAltOutlined"),In=z(n.jsx("path",{d:"m16 6-.44.55c-.42.52-.98.75-1.54.75C13 7.3 12 6.52 12 5.3V2S4 6 4 13c0 4.42 3.58 8 8 8s8-3.58 8-8c0-2.96-1.61-5.62-4-7m-4 13c-1.1 0-2-.87-2-1.94 0-.51.2-.99.58-1.36L12 14.3l1.43 1.4c.37.37.57.85.57 1.36 0 1.07-.9 1.94-2 1.94m3.96-1.5c.04-.36.22-1.89-1.13-3.22L12 11.5l-2.83 2.78C7.81 15.62 8 17.16 8.04 17.5 6.79 16.4 6 14.79 6 13c0-3.16 2.13-5.65 4.03-7.25.23 1.99 1.93 3.55 3.99 3.55.78 0 1.54-.23 2.18-.66C17.34 9.78 18 11.35 18 13c0 1.79-.79 3.4-2.04 4.5"}),"LocalFireDepartmentOutlined"),ti=z(n.jsx("path",{d:"M18 4v16H6V4zm0-2H6c-1.1 0-2 .9-2 2v18h16V4c0-1.1-.9-2-2-2m-2.5 8.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5S17 12.83 17 12s-.67-1.5-1.5-1.5"}),"SensorDoorOutlined"),si=z(n.jsx("path",{d:"M7.76 16.24C6.67 15.16 6 13.66 6 12s.67-3.16 1.76-4.24l1.42 1.42C8.45 9.9 8 10.9 8 12s.45 2.1 1.17 2.83zm8.48 0C17.33 15.16 18 13.66 18 12s-.67-3.16-1.76-4.24l-1.42 1.42C15.55 9.9 16 10.9 16 12s-.45 2.1-1.17 2.83zM12 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m8 2c0 2.21-.9 4.21-2.35 5.65l1.42 1.42C20.88 17.26 22 14.76 22 12s-1.12-5.26-2.93-7.07l-1.42 1.42C19.1 7.79 20 9.79 20 12M6.35 6.35 4.93 4.93C3.12 6.74 2 9.24 2 12s1.12 5.26 2.93 7.07l1.42-1.42C4.9 16.21 4 14.21 4 12s.9-4.21 2.35-5.65"}),"SensorsOutlined"),ri=z(n.jsx("path",{d:"M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5zm6 9.09c0 4-2.55 7.7-6 8.83-3.45-1.13-6-4.82-6-8.83v-4.7l6-2.25 6 2.25z"}),"ShieldOutlined"),zt=z(n.jsx("path",{d:"M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8m0 18c-3.35 0-6-2.57-6-6.2 0-2.34 1.95-5.44 6-9.14 4.05 3.7 6 6.79 6 9.14 0 3.63-2.65 6.2-6 6.2m-4.17-6c.37 0 .67.26.74.62.41 2.22 2.28 2.98 3.64 2.87.43-.02.79.32.79.75 0 .4-.32.73-.72.75-2.13.13-4.62-1.09-5.19-4.12-.08-.45.28-.87.74-.87"}),"WaterDropOutlined");class hn extends Error{constructor(t,s,r,a,i){super(t),this.status=s,this.code=r,this.fieldErrors=a,this.hint=i}}const ai=["24h","7d","30d"];function oi({spec:e,load:t,device:s}){var S;const r=j(Fn),a=ln(),i=Jo(),[o,l]=f.useState("24h"),[c,d]=f.useState(),[u,p]=f.useState(!0),[y,m]=f.useState(),g=f.useCallback(k=>{let A=!0;return p(!0),m(void 0),t(k).then(P=>{A&&d(P)},P=>{if(!A)return;const I=P instanceof hn?P.status:0;m(I===503?"offline":I===504?"timeout":"failed")}).finally(()=>{A&&p(!1)}),()=>{A=!1}},[t]);f.useEffect(()=>g(o),[g,o]);const _=s==null?void 0:s.reported_at,x=f.useRef(_);f.useEffect(()=>{if(_===x.current)return;x.current=_;let k=!0;return t(o).then(A=>{k&&d(A)},()=>{}),()=>{k=!1}},[_,t,o]);const E=c?e.stats.filter(k=>c.stats[k.key]!==void 0&&(k.hideWhen===void 0||c.stats[k.key]!==k.hideWhen)):[],O=c?e.charts.filter(k=>{const A=c.series[k.key]??[];return A.some(P=>P!==null)&&!(k.hideWhenAll!==void 0&&A.every(P=>P===null||P===k.hideWhenAll))}):[];return n.jsxs(b,{component:"section","aria-label":r("title"),sx:{mt:4},children:[n.jsxs(v,{direction:{xs:"column",sm:"row"},spacing:1.5,alignItems:{sm:"center"},mb:1,children:[n.jsx(h,{variant:"h6",component:"h2",sx:{flex:1},children:r("title")}),n.jsx(ga,{size:"small",exclusive:!0,value:o,"aria-label":r("rangeLabel"),onChange:(k,A)=>A&&l(A),children:ai.map(k=>n.jsx(va,{value:k,children:i.rangeLabel(k)},k))})]}),n.jsx(h,{variant:"body2",color:"text.secondary",mb:2,children:r("storedLocally")}),y&&n.jsx(ee,{severity:y==="offline"?"info":"error",sx:{mb:2},action:n.jsx(U,{color:"inherit",size:"small",onClick:()=>g(o),children:r("retry")}),children:r(y)}),!c&&u&&n.jsx(h,{color:"text.secondary",children:r("loading")}),c&&n.jsxs(b,{sx:{opacity:u?.5:1,transition:"opacity 200ms"},"aria-busy":u,children:[n.jsx(b,{sx:{display:"grid",gap:1.5,gridTemplateColumns:"repeat(auto-fill, minmax(150px, 1fr))",mb:2},children:E.map(k=>n.jsxs(he,{sx:{p:1.5},children:[n.jsx(h,{variant:"caption",color:"text.secondary",display:"block",children:a(k.label)}),n.jsx(h,{variant:"h6",component:"p",fontWeight:650,children:i.value(c.stats[k.key],k.unit)})]},k.key))}),n.jsx(b,{sx:{display:"grid",gap:2,gridTemplateColumns:{xs:"1fr",md:"repeat(2, minmax(0, 1fr))"}},children:O.map(k=>{const A=k.unit==="duration"?Bs(c.bucket_seconds):{divisor:1,digits:1},P=N=>N==null?null:N/A.divisor,I=c.series[k.key],M=k.band&&[c.series[k.band[0]]??[],c.series[k.band[1]]??[]],H=a(k.label);return n.jsx(Zo,{title:H,caption:i.axisUnit(k.unit,c.bucket_seconds),type:k.type,color:k.color,buckets:c.buckets,values:I.map(P),band:M&&[M[0].map(P),M[1].map(P)],yMin:k.yMin,yMax:k.yMax,tick:N=>i.number(N,A.digits),describe:N=>({value:I[N]===null?r("noData"):i.value(I[N],k.unit),range:M&&M[0][N]!==null&&M[1][N]!==null?`${r("min")} ${i.value(M[0][N],k.unit)} · ${r("max")} ${i.value(M[1][N],k.unit)}`:void 0}),bucketLabel:(N,R)=>i.bucket(N,c.bucket_seconds,R),summary:r("chartSummary",{title:H,range:i.rangeLabel(c.range),count:c.buckets.length})},k.key)})}),s&&!!((S=c.log)!=null&&S.length)&&n.jsx(di,{device:s,log:c.log})]})]})}const ii={"sensor:smoke":In,"sensor:leak":zt,"sensor:gas":ei,"sensor:contact":ti,"sensor:motion":Tt,"sensor:battery":ts,"sensor:battery_low":ts,binary:ri,enum:ni},li=new Set(["sensor:smoke","sensor:gas","sensor:leak","sensor:battery_low"]),ci=new Set(["none","normal","ok","check_success","idle"]),rt=12;function ss([,e,,t]){return li.has(e)&&typeof t=="boolean"?t?"error":"success":e==="binary"&&typeof t=="boolean"?t?"warning":"success":e==="enum"&&typeof t=="string"?ci.has(t)?"success":"warning":"neutral"}const rs={error:3,warning:2,success:1,neutral:0};function di({device:e,log:t}){const s=j(Fn),r=j(En),{language:a,locale:i}=ze(),o=jn(),[l,c]=f.useState(!1),d=we(e).channels,u=ya(d),p=Hn(e.driver,a),y=([S,k,A,P])=>{var H,N;const I=((H=d.find(R=>R.index===S))==null?void 0:H.capabilities.find(R=>R.type===k&&(R.instance??1)===A))??{type:k,options:{}};return{name:typeof((N=I.options)==null?void 0:N.label)=="string"?I.options.label:An(r,k,u),value:_a(r,I,P,p)}},m=[];let g;for(const S of[...t].reverse()){const k=S.items.filter(A=>{if(A[1]!=="sensor:battery")return!0;const P=A[3]!==g;return g=A[3],P});k.length&&m.push({ts:S.ts,items:k})}m.reverse();const _=l?m:m.slice(0,rt),x=S=>new Date(S*1e3).toDateString(),E=S=>{const k=x(S),A=new Date(S*1e3).toLocaleDateString(i,{month:"long",day:"numeric"});return k===new Date().toDateString()?`${s("logToday")} · ${A}`:k===new Date(Date.now()-864e5).toDateString()?`${s("logYesterday")} · ${A}`:new Date(S*1e3).toLocaleDateString(i,{weekday:"long",month:"long",day:"numeric"})},O=S=>S==="neutral"?o.palette.text.secondary:o.palette[S].main;return n.jsxs(b,{component:"section","aria-label":s("log"),mt:4,"data-testid":"device-log",children:[n.jsx(h,{variant:"h6",component:"h3",children:s("log")}),n.jsx(h,{variant:"body2",color:"text.secondary",mb:2,children:s("logHint")}),n.jsxs(he,{variant:"outlined",sx:{px:{xs:1.5,sm:2.5},py:1.5},children:[_.map((S,k)=>{const A=S.items.map(ss).reduce((M,H)=>rs[H]>rs[M]?H:M,"neutral"),P=k===0||x(_[k-1].ts)!==x(S.ts),I=k===_.length-1||x(_[k+1].ts)!==x(S.ts);return n.jsxs(b,{children:[P&&n.jsx(h,{variant:"overline",color:"text.secondary",component:"h4",sx:{display:"block",mt:k?1.5:0,mb:.5,letterSpacing:"0.08em"},children:E(S.ts)}),n.jsxs(b,{sx:{display:"grid",gridTemplateColumns:"68px 20px 1fr",columnGap:1.5},"data-testid":"device-log-event",children:[n.jsx(h,{variant:"body2",color:"text.secondary",sx:{fontVariantNumeric:"tabular-nums",pt:"9px"},children:new Date(S.ts*1e3).toLocaleTimeString(i,{timeStyle:"medium"})}),n.jsxs(b,{sx:{position:"relative",display:"flex",justifyContent:"center"},"aria-hidden":!0,children:[!I&&n.jsx(b,{sx:{position:"absolute",top:22,bottom:-6,width:"2px",bgcolor:"divider"}}),n.jsx(b,{sx:{mt:"13px",width:10,height:10,borderRadius:"50%",bgcolor:O(A),boxShadow:A==="error"?`0 0 0 4px ${Q(o.palette.error.main,.25)}`:"none"}})]}),n.jsx(v,{gap:.5,sx:{py:.75,pb:I?.75:1.5},children:S.items.map((M,H)=>{const{name:N,value:R}=y(M),B=ss(M),q=ii[M[1]]??si;return n.jsxs(v,{direction:"row",alignItems:"center",gap:1,sx:{minHeight:28},children:[n.jsx(q,{fontSize:"small",sx:{color:"text.secondary"}}),n.jsx(h,{variant:"body2",sx:{flex:"0 1 auto",minWidth:0},children:N}),n.jsx(b,{component:"span",sx:{px:1,py:"2px",borderRadius:1,typography:"caption",fontWeight:600,whiteSpace:"nowrap",color:B==="neutral"?"text.primary":O(B),bgcolor:Q(B==="neutral"?o.palette.text.primary:O(B),B==="neutral"?.08:.14)},children:R})]},H)})})]})]},S.ts)}),m.length>rt&&n.jsx(b,{sx:{pt:1,pl:{xs:0,sm:"100px"}},children:n.jsx(U,{size:"small",onClick:()=>c(!l),children:l?s("logLess"):s("logMore",{count:m.length-rt})})})]})]})}const as=z(n.jsx("path",{d:"M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"}),"ExpandMore"),ui=z([n.jsx("path",{d:"M20 17H4V5h8V3H4c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h4v2h8v-2h4c1.1 0 2-.9 2-2v-3h-2z"},"0"),n.jsx("path",{d:"m17 14 5-5-1.41-1.41L18 10.17V3h-2v7.17l-2.59-2.58L12 9z"},"1")],"InstallDesktopOutlined"),pi=z(n.jsx("path",{d:"M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6z"}),"CodeOutlined");function $s({name:e,onOpen:t,onEdit:s,onLabels:r,onHandOver:a,onDelete:i,onApi:o}){const l=j(Ue),[c,d]=f.useState(null),u=()=>d(null);return!t&&!s&&!r&&!a&&!i&&!o?null:n.jsxs(n.Fragment,{children:[n.jsx(ve,{size:"small","aria-label":l("actions",{name:e}),onClick:p=>d(p.currentTarget),children:n.jsx(ba,{fontSize:"small"})}),n.jsxs(ka,{anchorEl:c,open:!!c,onClose:u,children:[t&&n.jsxs(De,{onClick:()=>{u(),t()},children:[n.jsx(Qe,{children:n.jsx(zs,{fontSize:"small"})}),l("fullView")]}),t&&(s||r||a||i)&&n.jsx(xa,{}),s&&n.jsxs(De,{onClick:()=>{u(),s()},children:[n.jsx(Qe,{children:n.jsx(wa,{fontSize:"small"})}),l("rename")]}),r&&n.jsxs(De,{onClick:()=>{u(),r()},children:[n.jsx(Qe,{children:n.jsx(ja,{fontSize:"small"})}),l("labels")]}),a&&n.jsxs(De,{onClick:()=>{u(),a()},children:[n.jsx(Qe,{children:n.jsx(Ea,{fontSize:"small"})}),l("handOver")]}),o&&n.jsxs(De,{onClick:()=>{u(),o()},children:[n.jsx(Qe,{children:n.jsx(pi,{fontSize:"small"})}),l("api")]}),i&&n.jsxs(De,{onClick:()=>{u(),i()},sx:{color:"error.main"},children:[n.jsx(Qe,{children:n.jsx(Sa,{fontSize:"small",color:"error"})}),l("delete")]})]})]})}function mi({title:e,controllerId:t,online:s,central:r,dragHandle:a,children:i,onOpen:o,onRename:l,onDelete:c,onAddDevice:d,onInstall:u,simulated:p,hiddenCount:y=0}){const m=j(Ue),g=f.useId(),_=f.Children.count(i),[x,E]=f.useState(!1),[O,S]=f.useState(()=>{try{return window.localStorage.getItem(`gh.folded.${t}`)==="1"}catch{return!1}}),k=I=>{S(I);try{window.localStorage.setItem(`gh.folded.${t}`,I?"1":"0")}catch{}},A=s&&!a&&_>0,P=s&&!(A&&O)||x||!!a;return n.jsxs(he,{component:"section","aria-labelledby":g,sx:{p:{xs:1.5,sm:2},mb:2,bgcolor:s?"background.paper":"transparent",borderStyle:s?"solid":"dashed"},children:[n.jsxs(v,{direction:"row",alignItems:"center",spacing:1,mb:P&&_?1.5:0,children:[a,n.jsx(be,{title:m("controllerId",{id:t}),placement:"top-start",describeChild:!0,children:n.jsx(h,{id:g,variant:"h6",component:"h2",noWrap:!0,sx:{minWidth:0},"aria-label":e,children:p?e.replace(/\s*\(mock\)\s*$/i,""):e})}),p&&n.jsx(be,{title:m("simulatedController"),children:n.jsx(Ns,{role:"img","aria-label":m("simulatedController"),"data-simulated":"true",sx:{fontSize:20,color:"info.main"}})}),n.jsx(be,{title:m(s?"online":"offline"),children:n.jsx(b,{role:"img","aria-label":m(s?"online":"offline"),sx:{width:10,height:10,borderRadius:"50%",flexShrink:0,bgcolor:s?"success.main":"text.disabled"}})}),r&&n.jsx(be,{title:m("centralHint"),children:n.jsx(ke,{size:"small",color:"primary",variant:"outlined",label:m("centralKind"),sx:{flexShrink:0}})}),n.jsx(b,{sx:{flex:1}}),!s&&!a&&_>0&&n.jsx(U,{size:"small",color:"inherit",onClick:()=>E(I=>!I),endIcon:n.jsx(as,{sx:{transform:x?"rotate(180deg)":"none",transition:"transform 200ms"}}),children:m("deviceCount",{count:_,s:_===1?"":"s"})}),A&&n.jsx(U,{size:"small",color:"inherit",onClick:()=>k(!O),"aria-expanded":!O,"data-testid":"fold-location","aria-label":O?m("unfoldLocation",{name:e}):m("foldLocation",{name:e}),endIcon:n.jsx(as,{sx:{transform:O?"none":"rotate(180deg)",transition:"transform 200ms"}}),sx:{color:"text.secondary",minWidth:0},children:O?m("deviceCount",{count:_,s:_===1?"":"s"}):null}),!a&&d&&s&&_>0&&n.jsx(be,{title:m("addDevice"),children:n.jsx(ve,{size:"small","aria-label":m("addDeviceTo",{name:e}),onClick:d,children:n.jsx(Yt,{fontSize:"small"})})}),!a&&o&&n.jsx(be,{title:m("fullView"),children:n.jsx(ve,{size:"small","aria-label":m("openFullView",{name:e}),onClick:o,children:n.jsx(zs,{sx:{fontSize:16}})})}),!a&&n.jsx($s,{name:e,onOpen:o,onEdit:l,onDelete:c})]}),!s&&u&&!a?n.jsxs(v,{alignItems:"center",spacing:1,sx:{py:2.5,textAlign:"center"},children:[n.jsx(h,{color:"text.secondary",children:m("notInstalled")}),n.jsx(U,{variant:"contained",startIcon:n.jsx(ui,{}),onClick:u,children:m("install")})]}):!s&&n.jsx(h,{variant:"body2",color:"text.secondary",mt:.5,children:m("controllerOffline")}),_===0&&y>0&&n.jsx(h,{variant:"body2",color:"text.secondary",sx:{pt:.5},children:m("simulatedHidden",{n:y})}),_===0&&y===0&&s&&!a&&d&&n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",spacing:2,flexWrap:"wrap",useFlexGap:!0,sx:{pt:.5},children:[n.jsx(h,{variant:"body2",color:"text.secondary",title:m("addDeviceHint"),children:m("noDevicesYet")}),n.jsx(U,{size:"small",variant:"outlined",startIcon:n.jsx(Yt,{}),onClick:d,children:m("addDevice")})]}),_>0&&n.jsx(On,{in:P,unmountOnExit:!0,children:n.jsx(b,{sx:{...Ta,mt:s?0:1.5},children:i})})]})}const hi=z(n.jsx("path",{d:"M12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6m0-2C9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96C18.67 6.59 15.64 4 12 4"}),"CloudOutlined"),fi=z(n.jsx("path",{d:"M16.59 7.58 10 14.17l-3.59-3.58L5 12l5 5 8-8zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8"}),"CheckCircleOutline");function gi(e){const[t,s]=f.useState(null),[r,a]=f.useState(()=>Date.now()),[i,o]=f.useState(e);return f.useEffect(()=>{e?(s(null),o(!0)):i&&(s(Date.now()),a(Date.now()))},[e]),f.useEffect(()=>{if(t===null)return;const l=setInterval(()=>a(Date.now()),1e3);return()=>clearInterval(l)},[t]),t===null?null:Math.max(0,Math.floor((r-t)/1e3))}function vi(){const e=j(Ue);return f.useCallback(t=>t<60?e("seconds",{n:t}):t<3600?e("minutes",{n:Math.floor(t/60)}):e("hours",{n:Math.floor(t/3600)}),[e])}const $=ye({hu:{tabControl:"Vezérlés",tabAnalytics:"Analitika",tabSettings:"Beállítások",experimental:"Kísérleti",simulated:"Szimulált",simulatedHint:"A meghajtó mockja: a valódi meghajtókód fut, de nincs mögötte eszköz.",diagnostics:"Diagnosztika",diagnosticsHint:"Hibabejelentéshez: az eszköz és a meghajtó állapota egy fájlban. Kulcs és jelszó nincs benne.",diagnosticsDownload:"Diagnosztika letöltése",diagnosticsFailed:"Nem sikerült lekérni (a vezérlő nem érhető el?).",experimentalHint:"A meghajtó leírásból készült, valódi eszközön még nem próbáltuk ki.",tabsLabel:"Eszköz nézetei",settings:"Beállítások",storedLocally:"A beállításokat a helyi vezérlő tárolja és alkalmazza; a központ csak továbbítja őket.",connection:"Kapcsolat",behavior:"Működés",protocol:"Kapcsolódás",controller:"Vezérlő",controllerEdge:"Helyi vezérlő",controllerCloud:"Gyártói felhő (mock)",address:"Cím",status:"Állapot",pairing:"Párosítás",paired:"Párosítva",notPaired:"Nincs párosítva",online:"Elérhető",offline:"Nem érhető el",signal:"Jelerősség",signalExcellent:"kiváló",signalGood:"jó",signalWeak:"gyenge",lastSeen:"Utoljára látva",firmware:"Firmware",stateSource:"Állapot forrása",stateEstimated:"Becsült (az IR egyirányú)",stateReported:"A TV jelenti (HDMI-CEC)",cecName:"CEC-név",protocol_zigbee:"Zigbee 3.0",protocol_rf433:"433 MHz rádió",protocol_cloud:"Gyártói felhő (Wi-Fi)",protocol_ir:"Infravörös (IR)",protocol_cec:"HDMI-CEC",protocol_ir_cec:"HDMI-CEC + infravörös",protocol_tuya_local:"Wi-Fi, Tuya helyi protokoll (felhő nélkül)",protocol_android_tv_remote:"Hálózat, Android TV távirányító-protokoll (párosítva)",protocol_google_cast:"Hálózat, Google Cast (helyi, párosítás nélkül)",protocol_hue_bridge:"Hálózat, Philips Hue Bridge (helyi, a bridge gombjával párosítva)",protocol_shelly_local:"Hálózat, Shelly (helyi HTTP)",protocol_ecowitt_local:"Hálózat, Ecowitt átjáró (helyi HTTP)",protocol_gree_local:"Hálózat, Gree klíma (helyi UDP, saját kulccsal)",protocol_local:"Hálózat (helyi)",protocol_tapo_local:"Hálózat, TP-Link Tapo / Kasa (helyi: KLAP, AES vagy XOR)",protocol_bluetooth_le:"Bluetooth LE (a vezérlő gépén)",protocol_simulated:"Szimulált (a meghajtó mockja, eszköz nélkül)",action_reconnect:"Újracsatlakozás",action_pair:"Párosítás",action_unpair:"Párosítás törlése",action_protect:"Védetté tétel (senki nem kapcsolhatja)",action_unprotect:"Védettség feloldása",unpairTitle:"Párosítás törlése?",unpairText:"„{name}” leválik a vezérlőről, és amíg újra nem párosítod, nem lesz vezérelhető.",confirm:"Törlés",cancel:"Mégse",unpairedHint:"Az eszköz nincs párosítva a vezérlővel, ezért nem vezérelhető. Indítsd el a párosítást, és tedd az eszközt párosítási módba.",job_reconnect:"Újracsatlakozás",job_pair:"Párosítás",job_learn_key:"Gombtanítás",step_disconnect:"Kapcsolat bontása",step_connect:"Kapcsolódás",step_verify:"Ellenőrzés",step_permit_join:"Csatlakozás engedélyezése",step_searching:"Eszköz keresése – tedd párosítási módba",step_interview:"Eszköz lekérdezése",step_configure:"Beállítás",step_waiting:"Nyomd meg a gombot az eredeti távirányítón, a vevő felé tartva",step_received:"Jel érkezett",step_stored:"Mentés",jobDone:"{action}: sikeres",jobFailed:"{action}: sikertelen – {reason}",error_no_response:"az eszköz nem válaszolt",error_not_found:"nem található párosítható eszköz",error_job_running:"már fut egy művelet",error_unsupported_action:"ez a művelet itt nem érhető el",error_no_account:"nincs megadott fiók, amiből ki lehetne lépni",error_unknown:"ismeretlen hiba",error_controller_timeout:"a vezérlő nem válaszolt időben; lehet, hogy közben elvégezte: frissítsd az oldalt, és nézd meg",error_auth_failed:"az eszköz nem fogadta el a fiókot (rossz e-mail-cím vagy jelszó)",error_verify_code:"a gyártó kódot küldött e-mailben vagy SMS-ben, hogy ellenőrizze, te vagy-e a fiók gazdája: írd be az Ellenőrző kód mezőbe, és próbáld újra",error_captcha_needed:"a gyártó captchát (képes ellenőrző kódot) kér: írd be a képen látható karaktereket a Captcha mezőbe, és próbáld újra",error_not_in_account:"ez az eszköz nincs a megadott fiókban. Lehet, hogy egy másik (pl. egy családtag) fiókjában van",error_invalid_account:"add meg az e-mail-címet és a jelszót",error_unreachable:"az eszköz nem érhető el",accountTitle:"Fiók: {account}",accountHint:"Az eszköz ehhez a fiókhoz van kötve. Ha a fiók jelszavát megváltoztattad, itt add meg az újat: a vezérlő kipróbálja az eszközön, és csak akkor cseréli.",accountGiven:"A vezérlő tárolja a fiókot (nem mutatjuk meg).",accountMissing:"Ehhez az eszközhöz még nincs fiók megadva.",accountProblem:"Az eszköz most nem fogadja el a tárolt fiókot (valószínűleg megváltozott a jelszava): add meg az újat.",accountSave:"Fiók cseréje",accountSaved:"Az eszköz elfogadta az új fiókadatokat.",accountSimulated:"Szimulált eszköz: a fiókja most",accountGive:"Fiók megadása",accountLogout:"Kijelentkezés",accountLogoutTitle:"Kijelentkezés: {account}",accountLogoutOne:"Az eszköz kijelentkezik ebből a fiókból, és amíg újra meg nem adod a fiókot, nem érhető el.",accountLogoutMany:"Ezen a vezérlőn {count} eszköz van ehhez a fiókhoz kötve. Mindegyik kijelentkezik, és amíg újra meg nem adod a fiókot, nem érhetők el:",accountLoggedOut:"A vezérlő kijelentkezett a fiókból ({count} eszköz).",keyTitle:"{account}",keyHint:"Az eszköz titkosítva küldi az adatait, ezzel a kulccsal nyitható. Ha a szolgáltatótól új kulcsot kaptál, itt add meg: a vezérlő kipróbálja az eszközön, és csak akkor cseréli.",keyGiven:"A vezérlő tárolja a kulcsot (nem mutatjuk meg).",keyMissing:"Ehhez az eszközhöz nincs kulcs megadva (csak titkosított eszköznek kell).",keyProblem:"Az eszköz nem nyitható a tárolt kulccsal: add meg az újat.",keySave:"Kulcs cseréje",keySaved:"Az eszköz elfogadta az új kulcsot.",keySimulated:"Szimulált eszköz: a kulcsa most",addressTitle:"Cím",addressHint:"Ha az eszköz máshová került (másik port, az olvasó új IP-címe), add meg az új címét: a vezérlő kipróbálja ott, és csak akkor cseréli.",addressNow:"Most",addressField:"Új cím",addressSave:"Cím cseréje",addressSaved:"Az eszköz az új címén válaszolt, a vezérlő ott olvassa.",addressSimulated:"Szimulált hálózaton (ugyanilyen eszköz)",error_invalid_address:"adj meg egy címet (legfeljebb 120 karakter)",tvPairTitle:"Újrapárosítás",tvPairHint:"Ha a TV már nem ismeri ezt a vezérlőt (visszaállították, vagy törölték a párosított eszközeit), itt újra párosítható. Ugyanaz az eszköz marad: a neve, helye, automatizmusai és előzményei megmaradnak.",tvPairProblem:"A TV most nem fogadja el a vezérlőt: párosítsd újra.",tvPairStart:"Kód kérése a TV-től",tvPairShown:"A TV képernyőjén megjelent egy 6 karakteres kód: írd be ide.",tvPairCode:"Kód a TV-ről",tvPairSave:"Párosítás",tvPairSaved:"A TV újra párosítva, a vezérlő ismét eléri.",tvPairSimulated:"Szimulált TV: a képernyőjén most ez a kód látszik",error_bad_code:"a TV nem ezt a kódot mutatja: nézd meg újra, és írd be pontosan",error_pairing_expired:"a párosítás lejárt: kérj új kódot a TV-től",error_pairing_failed:"a párosítás nem sikerült: kérj új kódot a TV-től",cameraAccountTitle:"Kamerafiók",cameraAccountName:"Kamerafiók",cameraAccountHint:"A kamera képéhez és videójához a saját kamerafiókja kell (Tapo app: a kamera Speciális beállítások, Kamerafiók). A vezérlő kipróbálja a kamerán, és csak akkor tárolja.",cameraAccountGiven:"A vezérlő tárolja a kamerafiókot (nem mutatjuk meg).",cameraAccountMissing:"Még nincs kamerafiók megadva: kép és videó nélkül csak a kapcsolói működnek.",cameraAccountProblem:"A kamera most nem fogadja el a tárolt kamerafiókot (valószínűleg megváltozott a jelszava): add meg az újat.",cameraAccountSave:"Kamerafiók mentése",cameraAccountSaved:"A kamera elfogadta a kamerafiókot.",save:"Mentés",discard:"Elvetés",saving:"Mentés…",trying:"Kipróbálás az eszközön…",saved:"Elmentve a vezérlőre.",unsaved:"Nem mentett változások",invalid:"Néhány érték hibás; javítsd, majd mentsd újra.",field_range:"{min} és {max} között add meg",field_step:"{step} lépésközzel add meg",field_type:"Számot adj meg",field_option:"Válassz a lehetőségek közül",field_required:"Kötelező mező",field_length:"Legfeljebb {max} karakter",field_ascii:"Csak ékezet nélküli betűk, számok és jelek",field_unknown:"A vezérlő nem ismeri ezt a beállítást",offlineLoad:"A vezérlő offline. A beállítások a vezérlőn tárolódnak, ezért most nem érhetők el.",timeout:"A vezérlő nem válaszolt időben.",failed:"A művelet nem sikerült.",retry:"Újra",loading:"Betöltés…",noSettings:"Ennek az eszköznek nincs további beállítása.",leaveTitle:"Elveted a változásokat?",leaveText:"A beállítások módosításai még nincsenek elmentve a vezérlőre.",leave:"Elvetés",stay:"Maradok",hardwareTitle:"Hogyan éri el a vezérlő?",hardwareParts:"Ami kell hozzá",mockNote:"Ez egy szimulált (mock) eszköz: a kapcsolat, a jelerősség és a párosítás is szimulált.",power_on_behavior:"Áramszünet után",power_on_behavior_help:"Mit csináljon az eszköz, amikor újra áramot kap (vezérlő-újraindulás, kiesés után).",power_on_last:"Az utolsó állapot",power_on_on:"Bekapcsol",power_on_off:"Kikapcsolva marad",auto_off_minutes:"Automatikus kikapcsolás",auto_off_help:"Ennyi perc bekapcsolt állapot után a vezérlő kikapcsolja. 0 = nincs.",hw_zigbee:"A Pi-re egy USB-s Zigbee koordinátor kerül (pl. CC2652P vagy ConBee); a vezérlő a zigbee2mqtt-n vagy a zigpy-n keresztül beszél az eszközzel. Párosításkor a koordinátor rövid időre engedi a csatlakozást („permit join”), az eszközt pedig párosítási módba kell tenni (lámpánál többszöri ki-be kapcsolással). A jelerősséget a koordinátor méri (LQI/RSSI); a gyenge jel kieséseket okoz – a hálózati tápos Zigbee-eszközök jeltovábbítóként (routerként) segítenek.",hw_zigbee_part:"USB Zigbee koordinátor és egy hosszabbító kábel (az USB 3 zavarja a 2,4 GHz-et)",hw_rf433:"A 433 MHz-es időjárás-állomások egyirányúan sugároznak. A Pi egy USB-s RTL-SDR vevővel és az rtl_433 programmal dekódolja a csomagjaikat. „Párosításkor” a vezérlő megjegyzi az érzékelő azonosítóját – elemcsere után ez megváltozhat, ezért kell újra párosítani. A mintavételi gyakoriság azt adja meg, milyen sűrűn tárolja a vezérlő a méréseket.",hw_rf433_part:"RTL-SDR USB vevő 433 MHz-es antennával",hw_tuya_local:"Ez egy valódi Tuya Wi-Fi-s eszköz (Smart Life / Tuya Smart). A vezérlő a helyi hálózaton, közvetlenül beszél vele (Tuya helyi protokoll, felhő nélkül): ehhez az eszköz helyi kulcsa kell, amit egyszer a Tuya-felhőből lehet lekérni. Ha a router új címet ad neki, a vezérlő a bejelentkezéséről felismeri, és követi. Egy elemes érzékelő alszik: csak eseménykor (és időnként) ébred fel, ilyenkor olvassa ki a vezérlő; közben az utolsó jelentését mutatja.",hw_cloud:"Ezt az eszközt a gyártó felhője vezérli, nem a Pi rádiója: a vezérlő a gyártó API-ján keresztül éri el, a párosítás pedig a gyártó alkalmazásában történik. Az újracsatlakozás a felhős kapcsolatot építi fel újra."},en:{tabControl:"Control",tabAnalytics:"Analytics",tabSettings:"Settings",experimental:"Experimental",simulated:"Simulated",simulatedHint:"The driver’s mock: the real driver code runs, but there is no device behind it.",diagnostics:"Diagnostics",diagnosticsHint:"For a bug report: the device and its driver in one file. No key or password in it.",diagnosticsDownload:"Download diagnostics",diagnosticsFailed:"It could not be fetched (is the controller reachable?).",experimentalHint:"The driver was written from the documentation and has not been tried on a real device yet.",tabsLabel:"Device views",settings:"Settings",storedLocally:"Settings are stored and applied by the local controller; the central only relays them.",connection:"Connection",behavior:"Behaviour",protocol:"Connection type",controller:"Controller",controllerEdge:"Local controller",controllerCloud:"Manufacturer cloud (mock)",address:"Address",status:"Status",pairing:"Pairing",paired:"Paired",notPaired:"Not paired",online:"Reachable",offline:"Unreachable",signal:"Signal",signalExcellent:"excellent",signalGood:"good",signalWeak:"weak",lastSeen:"Last seen",firmware:"Firmware",stateSource:"State source",stateEstimated:"Estimated (IR is one-way)",stateReported:"Reported by the TV (HDMI-CEC)",cecName:"CEC name",protocol_zigbee:"Zigbee 3.0",protocol_rf433:"433 MHz radio",protocol_cloud:"Manufacturer cloud (Wi-Fi)",protocol_ir:"Infrared (IR)",protocol_cec:"HDMI-CEC",protocol_ir_cec:"HDMI-CEC + infrared",protocol_tuya_local:"Wi-Fi, Tuya local protocol (no cloud)",protocol_android_tv_remote:"Network, Android TV remote protocol (paired)",protocol_google_cast:"Network, Google Cast (local, no pairing)",protocol_hue_bridge:"Network, Philips Hue Bridge (local, paired with the bridge’s button)",protocol_shelly_local:"Network, Shelly (local HTTP)",protocol_ecowitt_local:"Network, Ecowitt gateway (local HTTP)",protocol_gree_local:"Network, Gree air conditioner (local UDP, own key)",protocol_local:"Network (local)",protocol_tapo_local:"Network, TP-Link Tapo / Kasa (local: KLAP, AES or XOR)",protocol_bluetooth_le:"Bluetooth LE (on the controller machine)",protocol_simulated:"Simulated (the driver’s mock, no device)",action_reconnect:"Reconnect",action_pair:"Pair",action_unpair:"Remove pairing",action_protect:"Protect (nobody can switch it)",action_unprotect:"Remove protection",unpairTitle:"Remove pairing?",unpairText:"“{name}” will be detached from the controller and cannot be controlled until it is paired again.",confirm:"Remove",cancel:"Cancel",unpairedHint:"The device is not paired with the controller, so it cannot be controlled. Start pairing and put the device into pairing mode.",job_reconnect:"Reconnect",job_pair:"Pairing",job_learn_key:"Key learning",step_disconnect:"Disconnecting",step_connect:"Connecting",step_verify:"Verifying",step_permit_join:"Allowing devices to join",step_searching:"Searching – put the device into pairing mode",step_interview:"Interviewing the device",step_configure:"Configuring",step_waiting:"Press the key on the original remote, pointed at the receiver",step_received:"Signal received",step_stored:"Saving",jobDone:"{action}: done",jobFailed:"{action}: failed – {reason}",error_no_response:"the device did not answer",error_not_found:"no device to pair was found",error_job_running:"another action is running",error_unsupported_action:"this action is not available here",error_no_account:"there is no account given to log out of",error_unknown:"unknown error",error_controller_timeout:"the controller did not answer in time; it may have done it meanwhile: reload the page and look",error_auth_failed:"the device did not take the account (wrong e-mail address or password)",error_verify_code:"the maker sent a code by e-mail or SMS to check you own the account: type it in the Verification code field and try again",error_captcha_needed:"the maker asks for a captcha: type the characters in the picture into the Captcha field and try again",error_not_in_account:"this device is not in the account given. It may be in another account (e.g. a family member’s)",error_invalid_account:"give the e-mail address and the password",error_unreachable:"the device cannot be reached",accountTitle:"Account: {account}",accountHint:"The device is bound to this account. If its password was changed, give the new one here: the controller tries it on the device and only then keeps it.",accountGiven:"The controller keeps the account (it is not shown).",accountMissing:"No account is given for this device yet.",accountProblem:"The device does not take the stored account now (its password probably changed): give the new one.",accountSave:"Replace the account",accountSaved:"The device took the new account.",accountSimulated:"A simulated device: its account now",accountGive:"Give the account",accountLogout:"Log out",accountLogoutTitle:"Log out of {account}",accountLogoutOne:"The device is logged out of this account and cannot be reached until the account is given again.",accountLogoutMany:"On this controller {count} devices are bound to this account. All of them are logged out and cannot be reached until the account is given again:",accountLoggedOut:"The controller logged out of the account ({count} devices).",keyTitle:"{account}",keyHint:"The device sends its data encrypted; this key opens it. If the network operator gave you a new key, give it here: the controller tries it on the device and only then keeps it.",keyGiven:"The controller keeps the key (it is not shown).",keyMissing:"No key is given for this device (only an encrypted one needs it).",keyProblem:"The device cannot be opened with the stored key: give the new one.",keySave:"Replace the key",keySaved:"The device took the new key.",keySimulated:"A simulated device: its key now",addressTitle:"Address",addressHint:"If the device has moved (another port, a new IP address of the reader), give its new address: the controller tries it there and only then switches.",addressNow:"Now",addressField:"New address",addressSave:"Change the address",addressSaved:"The device answered at its new address; the controller reads it there.",addressSimulated:"On the simulated network (a device like it)",error_invalid_address:"give an address (at most 120 characters)",tvPairTitle:"Pair again",tvPairHint:"When the TV no longer knows this controller (it was reset, or its paired devices were cleared), pair it again here. It stays the same device: its name, place, automations and history are kept.",tvPairProblem:"The TV does not take this controller now: pair it again.",tvPairStart:"Ask the TV for a code",tvPairShown:"The TV shows a 6-character code on its screen: type it here.",tvPairCode:"Code from the TV",tvPairSave:"Pair",tvPairSaved:"The TV is paired again; the controller reaches it.",tvPairSimulated:"Simulated TV: its screen shows this code now",error_bad_code:"the TV does not show this code: look again and type it exactly",error_pairing_expired:"the pairing ran out of time: ask the TV for a new code",error_pairing_failed:"the pairing failed: ask the TV for a new code",cameraAccountTitle:"Camera account",cameraAccountName:"Camera account",cameraAccountHint:"The camera’s picture and video need its own camera account (Tapo app: the camera’s Advanced settings, Camera account). The controller tries it on the camera and only then keeps it.",cameraAccountGiven:"The controller keeps the camera account (it is not shown).",cameraAccountMissing:"No camera account is given yet: without a picture and video only its switches work.",cameraAccountProblem:"The camera does not take the stored camera account now (its password probably changed): give the new one.",cameraAccountSave:"Save the camera account",cameraAccountSaved:"The camera took the camera account.",save:"Save",discard:"Discard",saving:"Saving…",trying:"Trying it on the device…",saved:"Saved on the controller.",unsaved:"Unsaved changes",invalid:"Some values are invalid; fix them and save again.",field_range:"Enter a value from {min} to {max}",field_step:"Use steps of {step}",field_type:"Enter a number",field_option:"Choose one of the options",field_required:"Required",field_length:"At most {max} characters",field_ascii:"Plain letters, digits and symbols only (no accents)",field_unknown:"The controller does not know this setting",offlineLoad:"The controller is offline. Settings are stored on the controller, so they are not available now.",timeout:"The controller did not answer in time.",failed:"The operation failed.",retry:"Retry",loading:"Loading…",noSettings:"This device has no further settings.",leaveTitle:"Discard your changes?",leaveText:"The settings changes have not been saved on the controller yet.",leave:"Discard",stay:"Stay",hardwareTitle:"How does the controller reach it?",hardwareParts:"What you need",mockNote:"This is a simulated (mock) device: its connection, signal and pairing are simulated too.",power_on_behavior:"After a power cut",power_on_behavior_help:"What the device does when power returns (controller restart, after an outage).",power_on_last:"Last state",power_on_on:"Turn on",power_on_off:"Stay off",auto_off_minutes:"Automatic switch-off",auto_off_help:"The controller switches it off after this many minutes on. 0 = never.",hw_zigbee:"The Pi gets a USB Zigbee coordinator (e.g. CC2652P or ConBee); the controller talks to the device through zigbee2mqtt or zigpy. When pairing, the coordinator briefly permits joining and the device has to be in pairing mode (for a bulb, by switching it off and on several times). The coordinator measures the signal (LQI/RSSI); a weak signal causes dropouts – mains-powered Zigbee devices help as routers.",hw_zigbee_part:"USB Zigbee coordinator and an extension cable (USB 3 interferes with 2.4 GHz)",hw_rf433:"433 MHz weather stations broadcast one-way. The Pi decodes their packets with a USB RTL-SDR receiver and rtl_433. “Pairing” makes the controller remember the sensor ID – it can change after a battery swap, which is why it has to be paired again. The sampling interval sets how often the controller stores a measurement.",hw_rf433_part:"RTL-SDR USB receiver with a 433 MHz antenna",hw_tuya_local:"This is a real Tuya Wi-Fi device (Smart Life / Tuya Smart). The controller talks to it directly on the home network (Tuya local protocol, no cloud): this needs the device’s local key, fetched once from the Tuya cloud. If the router gives it a new address, the controller recognises it from its announcement and follows it. A battery sensor sleeps: it wakes only at an event (and now and then), and the controller reads it then; meanwhile its last report is shown.",hw_cloud:"This device is controlled through the manufacturer’s cloud, not the Pi’s radio: the controller reaches it through the manufacturer’s API, and pairing happens in the manufacturer’s app. Reconnecting re-establishes the cloud connection."}}),yi=z(n.jsx("path",{d:"M12 6c3.79 0 7.17 2.13 8.82 5.5-.59 1.22-1.42 2.27-2.41 3.12l1.41 1.41c1.39-1.23 2.49-2.77 3.18-4.53C21.27 7.11 17 4 12 4c-1.27 0-2.49.2-3.64.57l1.65 1.65C10.66 6.09 11.32 6 12 6m-1.07 1.14L13 9.21c.57.25 1.03.71 1.28 1.28l2.07 2.07c.08-.34.14-.7.14-1.07C16.5 9.01 14.48 7 12 7c-.37 0-.72.05-1.07.14M2.01 3.87l2.68 2.68C3.06 7.83 1.77 9.53 1 11.5 2.73 15.89 7 19 12 19c1.52 0 2.98-.29 4.32-.82l3.42 3.42 1.41-1.41L3.42 2.45zm7.5 7.5 2.61 2.61c-.04.01-.08.02-.12.02-1.38 0-2.5-1.12-2.5-2.5 0-.05.01-.08.01-.13m-3.4-3.4 1.75 1.75c-.23.55-.36 1.15-.36 1.78 0 2.48 2.02 4.5 4.5 4.5.63 0 1.23-.13 1.77-.36l.98.98c-.88.24-1.8.38-2.75.38-3.79 0-7.17-2.13-8.82-5.5.7-1.43 1.72-2.61 2.93-3.53"}),"VisibilityOffOutlined"),_i=ye({hu:{email:"{account}: e-mail-cím",username:"{account}: felhasználónév",hintDevice:"Az eszköz saját fiókja. A vezérlő tárolja, soha nem mutatja meg, és nem küldi tovább.",password:"{account}: jelszó",hint:"A gyártó alkalmazásának fiókja (amivel az eszközt az alkalmazásában használod). A vezérlő tárolja, soha nem mutatja meg, és nem küldi tovább.",show:"Jelszó mutatása",hide:"Jelszó elrejtése",key:"{account}",hintKey:"Csak ha az eszköz kéri. A vezérlő tárolja, soha nem mutatja meg, és nem küldi tovább.",showKey:"Kulcs mutatása",hideKey:"Kulcs elrejtése",code:"Ellenőrző kód",codeHint:"A(z) {account} most küldte e-mailben vagy SMS-ben.",codeHintTo:"A(z) {account} most küldte ide: {to}.",captcha:"Captcha",captchaHint:"Írd be a képen látható karaktereket.",captchaPicture:"A(z) {account} captchája",noAccount:"Nincs még fiókod?"},en:{email:"{account}: e-mail address",username:"{account}: user name",hintDevice:"The device’s own account. The controller keeps it, never shows it and never sends it on.",password:"{account}: password",hint:"The account of the maker’s app (the one you use the device with there). The controller keeps it, never shows it and never sends it on.",show:"Show the password",hide:"Hide the password",key:"{account}",hintKey:"Only if the device asks for it. The controller keeps it, never shows it and never sends it on.",showKey:"Show the key",hideKey:"Hide the key",code:"Verification code",codeHint:"The {account} has just sent it by e-mail or SMS.",codeHintTo:"The {account} has just sent it to {to}.",captcha:"Captcha",captchaHint:"Type the characters in the picture.",captchaPicture:"The {account} captcha",noAccount:"No account yet?"}});function bi(e){const t=(e.code??"").trim(),s=(e.captcha??"").trim();return JSON.stringify({username:e.username.trim(),password:e.password,...t?{code:t}:{},...s?{captcha:s}:{}})}function Ks(e,t="email"){return(t==="key"||e.username.trim().length>0)&&e.password.trim().length>0&&bi(e).length<=200}function Gs({account:e,value:t,onChange:s,disabled:r,login:a="email",askCode:i=!1,hint:o,help:l}){var x;const c=j(_i),[d,u]=f.useState(!1),[p,y]=f.useState(!1),m=(x=o==null?void 0:o.captcha)!=null&&x.startsWith("data:image/")?o.captcha:void 0,g=f.useRef({value:t,onChange:s});g.current={value:t,onChange:s},f.useEffect(()=>{g.current.value.captcha&&g.current.onChange({...g.current.value,captcha:""})},[m]);const _={spellCheck:!1,"data-lpignore":"true","data-1p-ignore":"true",style:d?{}:{WebkitTextSecurity:"disc"}};return n.jsxs(v,{spacing:1.5,"data-testid":"account-fields",children:[a!=="key"&&n.jsx(ne,{size:"small",label:c(a,{account:e}),value:t.username,disabled:r,fullWidth:!0,name:"maker-account-email",autoComplete:"off",inputProps:{maxLength:120,spellCheck:!1,"data-lpignore":"true"},onChange:E=>s({...t,username:E.target.value})}),n.jsx(ne,{size:"small",label:c(a==="key"?"key":"password",{account:e}),value:t.password,disabled:r,fullWidth:!0,name:"maker-account-password",autoComplete:"off",helperText:c(a==="key"?"hintKey":a==="username"?"hintDevice":"hint"),inputProps:{maxLength:120,..._},onChange:E=>s({...t,password:E.target.value}),InputProps:{endAdornment:n.jsx(Us,{position:"end",children:n.jsx(ve,{"aria-label":c(a==="key"?d?"hideKey":"showKey":d?"hide":"show"),onClick:()=>u(E=>!E),edge:"end",children:d?n.jsx(yi,{}):n.jsx(As,{})})})}}),m&&n.jsxs(v,{spacing:1,"data-testid":"account-captcha-box",children:[n.jsx(b,{component:"img",src:m,alt:c("captchaPicture",{account:e}),"data-testid":"account-captcha-picture",sx:{alignSelf:"flex-start",maxWidth:"100%",maxHeight:80,borderRadius:1,bgcolor:"common.white"}}),n.jsx(ne,{size:"small",label:c("captcha"),value:t.captcha??"",disabled:r,fullWidth:!0,autoFocus:!0,name:"maker-account-captcha",autoComplete:"off",helperText:c("captchaHint"),inputProps:{maxLength:12,spellCheck:!1,autoCapitalize:"off","data-testid":"account-captcha"},onChange:E=>s({...t,captcha:E.target.value})})]}),(i||(o==null?void 0:o.sent_to)!==void 0)&&n.jsx(ne,{size:"small",label:c("code"),value:t.code??"",disabled:r,fullWidth:!0,autoFocus:!m,name:"maker-account-code",autoComplete:"one-time-code",helperText:o!=null&&o.sent_to?c("codeHintTo",{account:e,to:o.sent_to}):c("codeHint",{account:e}),inputProps:{maxLength:12,inputMode:"numeric",spellCheck:!1,"data-testid":"account-code"},onChange:E=>s({...t,code:E.target.value})}),l&&n.jsxs(b,{"data-testid":"account-help",children:[n.jsx(Cn,{component:"button",type:"button",variant:"body2",onClick:()=>y(E=>!E),"aria-expanded":p,"data-testid":"account-help-toggle",children:c("noAccount")}),n.jsxs(On,{in:p,children:[n.jsx(h,{variant:"body2",color:"text.secondary",mt:1,children:l.text}),n.jsx(v,{component:"ul",spacing:.5,sx:{mt:1,mb:0,pl:3},children:l.links.map(E=>n.jsx("li",{children:n.jsx(Cn,{href:E.url,target:"_blank",rel:"noopener noreferrer",variant:"body2",children:E.label})},E.url))})]})]})]})}function ki(e,t){return e>=-60?t("signalExcellent"):e>=-75?t("signalGood"):t("signalWeak")}function xi({job:e}){const t=j($),s=t,r=s(`job_${e.action}`);if(e.status==="done")return n.jsx(ee,{severity:"success",role:"status",children:t("jobDone",{action:r})});if(e.status==="failed"){const i=s(`error_${e.error??"unknown"}`);return n.jsx(ee,{severity:"error",role:"status",children:t("jobFailed",{action:r,reason:i})})}const a=e.steps.indexOf(e.step);return n.jsxs(b,{role:"status","aria-live":"polite",children:[n.jsxs(h,{variant:"body2",fontWeight:600,children:[r," · ",s(`step_${e.step}`)," (",a+1,"/",e.steps.length,")"]}),n.jsx(Cs,{variant:"determinate",value:(a+.5)/e.steps.length*100,sx:{mt:1,borderRadius:1}})]})}function kn({label:e,disabled:t,onClick:s}){const r=j($),[a,i]=f.useState(!1);return n.jsx(U,{variant:"contained",disabled:t||a,"data-testid":a?"settings-trying":void 0,startIcon:a?n.jsx(Ra,{size:16,color:"inherit"}):void 0,onClick:async()=>{i(!0);try{await s()}finally{i(!1)}},children:a?r("trying"):e})}function wi({data:e,driver:t,busy:s,onSave:r,onLogout:a,askCode:i=!1,hint:o}){var I,M,H,N;const l=j($),{language:c}=ze(),d=e.extra.account??{},u=Aa(t,c)??d.name??"",[p,y]=f.useState({username:"",password:""}),m=Ca(t),g=R=>`${m==="key"?"key":"account"}${R}`,[_,x]=f.useState(!1),[E,O]=f.useState(),[S,k]=f.useState(!1),A=d.devices??[],P=!!d.given&&m!=="key";return n.jsxs(he,{sx:{p:{xs:2,sm:3}},component:"section","aria-labelledby":"settings-account","data-testid":"account-card",children:[n.jsx(h,{id:"settings-account",variant:"h6",component:"h2",mb:1,children:l(g("Title"),{account:u})}),n.jsx(h,{variant:"body2",color:"text.secondary",mb:2,children:l(g("Hint"))}),n.jsxs(v,{spacing:2,sx:{maxWidth:520},children:[d.problem&&d.given?n.jsx(ee,{severity:"warning",children:l(g("Problem"))}):n.jsx(h,{variant:"body2",children:d.given?l(g("Given")):l(g("Missing"))}),(((I=d.hints)==null?void 0:I.account_email)||m==="key"&&((M=d.hints)==null?void 0:M.account_password))&&n.jsxs(ee,{severity:"info","data-testid":"simulated-account",children:[l(g("Simulated")),": ",((H=d.hints)==null?void 0:H.account_email)&&n.jsxs(n.Fragment,{children:[n.jsx("strong",{children:d.hints.account_email})," / "]}),n.jsx("strong",{children:(N=d.hints)==null?void 0:N.account_password})]}),_&&n.jsx(ee,{severity:"success",onClose:()=>x(!1),children:l(g("Saved"))}),E!==void 0&&n.jsx(ee,{severity:"success",onClose:()=>O(void 0),"data-testid":"account-logged-out",children:l("accountLoggedOut",{count:E})}),n.jsx(Gs,{account:u,login:m,value:p,onChange:R=>{y(R),x(!1)},disabled:s,askCode:i||!!p.code,hint:o,help:d.given?void 0:Oa(t,c)}),n.jsxs(v,{direction:"row",spacing:1,flexWrap:"wrap",useFlexGap:!0,children:[n.jsx(kn,{disabled:s||!Ks(p,m),label:!d.given&&m!=="key"?l("accountGive"):l(g("Save")),onClick:async()=>{x(!1),O(void 0),await r(p)&&(x(!0),y({username:"",password:""}))}}),P&&n.jsx(U,{variant:"outlined",color:"error",disabled:s,onClick:()=>k(!0),"data-testid":"account-logout",children:l("accountLogout")})]})]}),n.jsxs(Vn,{open:S,onClose:()=>k(!1),fullWidth:!0,maxWidth:"xs",children:[n.jsx(bt,{children:l("accountLogoutTitle",{account:u})}),n.jsxs(kt,{"data-testid":"account-logout-dialog",children:[n.jsx(St,{children:A.length>1?l("accountLogoutMany",{count:A.length}):l("accountLogoutOne")}),A.length>1&&n.jsx(b,{component:"ul",sx:{mt:1,mb:0,pl:3},children:A.map(R=>n.jsx("li",{children:n.jsx(h,{variant:"body2",children:R.name})},R.id))})]}),n.jsxs(xt,{children:[n.jsx(U,{onClick:()=>k(!1),children:l("cancel")}),n.jsx(U,{color:"error",variant:"contained","data-testid":"account-logout-confirm",onClick:async()=>{k(!1),x(!1);const R=Math.max(A.length,1);await a()&&O(R)},children:l("accountLogout")})]})]})]})}function ji({data:e,driver:t,busy:s,onSave:r}){var y;const a=j($),{language:i}=ze(),o=e.extra.address??{},[l,c]=f.useState(""),[d,u]=f.useState(!1),p=l.trim().length>0&&l.trim().length<=120&&l.trim()!==o.value;return n.jsxs(he,{sx:{p:{xs:2,sm:3}},component:"section","aria-labelledby":"settings-address","data-testid":"address-card",children:[n.jsx(h,{id:"settings-address",variant:"h6",component:"h2",mb:1,children:a("addressTitle")}),n.jsx(h,{variant:"body2",color:"text.secondary",mb:2,children:a("addressHint")}),n.jsxs(v,{spacing:2,sx:{maxWidth:520},children:[n.jsxs(h,{variant:"body2",children:[a("addressNow"),": ",n.jsx("code",{children:o.value})]}),!!((y=o.simulated)!=null&&y.length)&&n.jsxs(ee,{severity:"info","data-testid":"simulated-address",children:[a("addressSimulated"),": ",o.simulated.map((m,g)=>n.jsxs("span",{children:[g>0&&", ",n.jsx("strong",{children:m})]},m))]}),d&&n.jsx(ee,{severity:"success",onClose:()=>u(!1),children:a("addressSaved")}),n.jsx(ne,{size:"small",label:a("addressField"),value:l,disabled:s,fullWidth:!0,autoComplete:"off",helperText:Ia(t,i),inputProps:{maxLength:120,spellCheck:!1},onChange:m=>{c(m.target.value),u(!1)}}),n.jsx(b,{children:n.jsx(kn,{disabled:s||!p,label:a("addressSave"),onClick:async()=>{u(!1),await r(l.trim())&&(u(!0),c(""))}})})]})]})}function Ei({data:e,busy:t,onStart:s,onSave:r}){const a=j($),i=e.extra.tv_pair??{},[o,l]=f.useState(""),[c,d]=f.useState(!1),u=/^[0-9A-Fa-f]{6}$/.test(o.trim());return n.jsxs(he,{sx:{p:{xs:2,sm:3}},component:"section","aria-labelledby":"settings-tv-pair","data-testid":"tv-pair-card",children:[n.jsx(h,{id:"settings-tv-pair",variant:"h6",component:"h2",mb:1,children:a("tvPairTitle")}),n.jsx(h,{variant:"body2",color:"text.secondary",mb:2,children:a("tvPairHint")}),n.jsxs(v,{spacing:2,sx:{maxWidth:520},children:[i.problem&&!c&&n.jsx(ee,{severity:"warning",children:a("tvPairProblem")}),c&&n.jsx(ee,{severity:"success",onClose:()=>d(!1),children:a("tvPairSaved")}),n.jsx(b,{children:n.jsx(kn,{disabled:t,label:a("tvPairStart"),onClick:async()=>{d(!1),l(""),await s()}})}),i.started&&n.jsxs(n.Fragment,{children:[n.jsx(h,{variant:"body2",children:a("tvPairShown")}),i.simulated_code&&n.jsxs(ee,{severity:"info","data-testid":"simulated-tv-code",children:[a("tvPairSimulated"),": ",n.jsx("strong",{children:i.simulated_code})]}),n.jsx(ne,{size:"small",label:a("tvPairCode"),value:o,disabled:t,autoComplete:"off",inputProps:{maxLength:6,spellCheck:!1,"data-testid":"tv-pair-code"},onChange:p=>l(p.target.value.toUpperCase())}),n.jsx(b,{children:n.jsx(kn,{disabled:t||!u,label:a("tvPairSave"),onClick:async()=>{await r(o.trim())&&(d(!0),l(""))}})})]})]})]})}function Si({data:e,busy:t,onSave:s}){var d;const r=j($),a=e.extra.camera_account??{},[i,o]=f.useState({username:"",password:""}),[l,c]=f.useState(!1);return n.jsxs(he,{sx:{p:{xs:2,sm:3}},component:"section","aria-labelledby":"settings-camera-account","data-testid":"camera-account-card",children:[n.jsx(h,{id:"settings-camera-account",variant:"h6",component:"h2",mb:1,children:r("cameraAccountTitle")}),n.jsx(h,{variant:"body2",color:"text.secondary",mb:2,children:r("cameraAccountHint")}),n.jsxs(v,{spacing:2,sx:{maxWidth:520},children:[a.problem?n.jsx(ee,{severity:"warning",children:r("cameraAccountProblem")}):n.jsx(h,{variant:"body2",children:a.given?r("cameraAccountGiven"):r("cameraAccountMissing")}),((d=a.hints)==null?void 0:d.username)&&n.jsxs(ee,{severity:"info","data-testid":"simulated-camera-account",children:[r("accountSimulated"),": ",n.jsx("strong",{children:a.hints.username})," / ",n.jsx("strong",{children:a.hints.password})]}),l&&n.jsx(ee,{severity:"success",onClose:()=>c(!1),children:r("cameraAccountSaved")}),n.jsx(Gs,{account:r("cameraAccountName"),login:"username",value:i,onChange:u=>{o(u),c(!1)},disabled:t}),n.jsx(b,{children:n.jsx(kn,{disabled:t||!Ks(i),label:r("cameraAccountSave"),onClick:async()=>{c(!1),await s(i)&&(c(!0),o({username:"",password:""}))}})})]})]})}function Ti(e){return f.useCallback(t=>{var a,i;const s=(i=(a=e.settings)==null?void 0:a.fields)==null?void 0:i[t];if(s)return s;const r=(o,l)=>({hu:o,en:l});return t==="power_on_behavior"?{label:r($.hu.power_on_behavior,$.en.power_on_behavior),help:r($.hu.power_on_behavior_help,$.en.power_on_behavior_help),options:{last:r($.hu.power_on_last,$.en.power_on_last),on:r($.hu.power_on_on,$.en.power_on_on),off:r($.hu.power_on_off,$.en.power_on_off)}}:t==="auto_off_minutes"?{label:r($.hu.auto_off_minutes,$.en.auto_off_minutes),help:r($.hu.auto_off_help,$.en.auto_off_help)}:{label:{hu:t,en:t}}},[e])}function zi(e,t){if(e.type==="number"){const s=typeof t=="number"?t:Number(String(t).replace(",","."));if(String(t).trim()===""||!Number.isFinite(s))return"type";if(s<e.min||s>e.max)return"range";const r=(s-e.min)/e.step;if(Math.abs(r-Math.round(r))>1e-6)return"step"}if(e.type==="text"){const s=String(t).trim();if(!s)return"required";if(s.length>e.max_length)return"length";if(!/^[\x20-\x7e]*$/.test(s))return"ascii"}}function Ni(e,t){return e.type==="number"?typeof t=="number"?t:Number(String(t).replace(",",".")):e.type==="text"?String(t).trim():t}function Ai(e,t){return JSON.stringify(e)===JSON.stringify(t)}function Ci({definition:e,device:t,online:s,name:r,api:a,onDirtyChange:i}){var Ut,Bt,$t,Kt;const o=j($),l=o,c=ln(),{locale:d}=ze(),u=Ti(e),[p,y]=f.useState(),[m,g]=f.useState(),[_,x]=f.useState(!0),[E,O]=f.useState({}),[S,k]=f.useState({}),[A,P]=f.useState(!1),[I,M]=f.useState(),[H,N]=f.useState(),[R,B]=f.useState(!1),q=f.useMemo(()=>new Map(((p==null?void 0:p.sections)??[]).flatMap(w=>w.fields).map(w=>[w.id,w])),[p]),Y=Object.entries(E).filter(([w,V])=>p&&!Ai(V,p.values[w])),W=Y.length>0,K=Object.fromEntries(Y.map(([w,V])=>{const X=q.get(w);return[w,X&&zi(X,V)]}).filter(([,w])=>w)),ce={...S,...K};f.useEffect(()=>{i==null||i(W)},[W,i]),f.useEffect(()=>()=>i==null?void 0:i(!1),[i]),f.useEffect(()=>{if(!W)return;const w=V=>{V.preventDefault()};return window.addEventListener("beforeunload",w),()=>window.removeEventListener("beforeunload",w)},[W]);const Z=w=>{const V=w instanceof hn?w.status:0;return V===503?"offline":V===504?"timeout":"failed"},re=f.useCallback(()=>{let w=!0;return x(!0),a.load().then(V=>{w&&(y(V),g(void 0))},V=>{w&&g(Z(V))}).finally(()=>{w&&x(!1)}),()=>{w=!1}},[a]);f.useEffect(()=>re(),[re]);const ae=`${t.job?`${t.job.id}:${t.job.status}`:""}|${s}|${t.paired}`,Xe=f.useRef(ae);f.useEffect(()=>{if(Xe.current!==ae)return Xe.current=ae,re()},[ae,re]);async function Ie(){if(!(!p||Object.keys(K).length)){P(!0),M(void 0),k({});try{const w=Object.fromEntries(Y.map(([X,de])=>[X,Ni(q.get(X),de)])),V=await a.save(w);y(V),O({}),M({severity:"success",text:o("saved")})}catch(w){if(w instanceof hn&&w.fieldErrors)k(w.fieldErrors),M({severity:"error",text:o("invalid")});else{const V=Z(w);M({severity:"error",text:o(V==="offline"?"offlineLoad":V)})}}finally{P(!1)}}}const[C,G]=f.useState(),[D,te]=f.useState(),J=f.useCallback(async(w,V)=>{B(!0),M(void 0),G(void 0),te(void 0);try{return y(await a.runAction(w,V)),!0}catch(X){const de=X instanceof hn?X.code:void 0;G(de),te(X instanceof hn?X.hint:void 0);const Tn=de&&`error_${de}`in $.hu;return M({severity:"error",text:Tn?l(`error_${de}`):o(Z(X)==="offline"?"offlineLoad":"failed")}),!1}finally{B(!1)}},[a,o,l]);if(!p)return n.jsxs(v,{spacing:2,children:[m?n.jsx(ee,{severity:m==="offline"?"info":"error",action:n.jsx(U,{color:"inherit",size:"small",onClick:re,children:o("retry")}),children:o(m==="offline"?"offlineLoad":m)}):n.jsx(h,{color:"text.secondary",children:o("loading")}),n.jsx(os,{definition:e,protocol:void 0})]});const F=p.connection,se=t.job??p.job,un=p.actions.filter(w=>!w.custom),pn=(se==null?void 0:se.status)==="running",ia=F.last_seen?new Date(F.last_seen*1e3).toLocaleString(d,{dateStyle:"medium",timeStyle:"medium"}):"–",Ne=[[o("protocol"),l(`protocol_${F.protocol}`)],[o("controller"),F.controller==="cloud"?o("controllerCloud"):o("controllerEdge")]];F.address&&Ne.push([o("address"),n.jsx("code",{children:F.address},"address")]),Ne.push([o("status"),o(s?"online":"offline")]),F.protocol!=="cloud"&&p.kind!=="tv"&&Ne.push([o("pairing"),F.paired?o("paired"):o("notPaired")]),F.signal_dbm!==null&&Ne.push([o("signal"),`${F.signal_dbm} dBm · ${ki(F.signal_dbm,o)}`]),Ne.push([o("lastSeen"),ia]),F.firmware&&Ne.push([o("firmware"),F.firmware]),F.state_source&&Ne.push([o("stateSource"),F.state_source==="reported"?o("stateReported"):o("stateEstimated")]),F.cec_osd_name&&Ne.push([o("cecName"),F.cec_osd_name]);const la=w=>{var X,de;const V=(de=(X=e.settings)==null?void 0:X.sections)==null?void 0:de[w];return V?c(V):w==="behavior"?o("behavior"):w};return n.jsxs(v,{spacing:2.5,sx:{pb:W?10:0},children:[n.jsx(h,{variant:"body2",color:"text.secondary",children:o("storedLocally")}),I&&n.jsx(ee,{severity:I.severity,onClose:()=>M(void 0),children:I.text}),n.jsxs(he,{sx:{p:{xs:2,sm:3}},component:"section","aria-labelledby":"settings-connection",children:[n.jsx(h,{id:"settings-connection",variant:"h6",component:"h2",mb:2,children:o("connection")}),!F.paired&&n.jsx(ee,{severity:"warning",sx:{mb:2},children:o("unpairedHint")}),n.jsx(b,{sx:{opacity:_?.6:1,transition:"opacity 200ms"},children:n.jsx(za,{rows:Ne})}),se&&!se.action.startsWith("learn")&&n.jsx(b,{mt:2,children:n.jsx(xi,{job:se})}),un.length>0&&n.jsx(v,{direction:"row",spacing:1,mt:2,flexWrap:"wrap",useFlexGap:!0,children:un.map(w=>n.jsx(U,{variant:w.id==="pair"?"contained":"outlined",color:w.id==="unpair"?"error":"primary",disabled:pn||R,onClick:()=>w.confirm?N(w.id):void J(w.id),children:l(`action_${w.id}`)},w.id))})]}),p.actions.some(w=>w.id==="account")&&n.jsx(wi,{data:p,driver:t.driver,busy:R||pn,askCode:C==="verify_code",hint:D,onLogout:()=>J("account_logout"),onSave:w=>{var V,X;return J("account",{username:w.username.trim(),password:w.password,...(V=w.code)!=null&&V.trim()?{code:w.code.trim()}:{},...(X=w.captcha)!=null&&X.trim()?{captcha:w.captcha.trim()}:{}})}}),p.actions.some(w=>w.id==="address")&&n.jsx(ji,{data:p,driver:t.driver,busy:R||pn,onSave:w=>J("address",{address:w})}),p.actions.some(w=>w.id==="tv_pair")&&n.jsx(Ei,{data:p,busy:R||pn,onStart:()=>J("tv_pair_start"),onSave:w=>J("tv_pair",{code:w})}),p.actions.some(w=>w.id==="camera_account")&&n.jsx(Si,{data:p,busy:R||pn,onSave:w=>J("camera_account",{username:w.username.trim(),password:w.password})}),p.sections.length===0&&!((Bt=(Ut=e.settings)==null?void 0:Ut.custom)!=null&&Bt.length)&&n.jsx(h,{color:"text.secondary",children:o("noSettings")}),p.sections.map(w=>n.jsxs(he,{sx:{p:{xs:2,sm:3}},component:"section","aria-labelledby":`settings-${w.id}`,children:[n.jsx(h,{id:`settings-${w.id}`,variant:"h6",component:"h2",mb:2,children:la(w.id)}),n.jsx(v,{spacing:2.5,sx:{maxWidth:520},children:w.fields.map(V=>n.jsx(Oi,{field:V,text:u(V.id),value:E[V.id]??p.values[V.id],error:ce[V.id],disabled:A,onChange:X=>{k(de=>{const Tn={...de};return delete Tn[V.id],Tn}),O(de=>({...de,[V.id]:X}))}},V.id))})]},w.id)),(Kt=($t=e.settings)==null?void 0:$t.custom)==null?void 0:Kt.map(w=>n.jsxs(he,{sx:{p:{xs:2,sm:3}},component:"section","aria-labelledby":`settings-${w.id}`,children:[n.jsx(h,{id:`settings-${w.id}`,variant:"h6",component:"h2",mb:2,children:c(w.title)}),n.jsx(w.Component,{device:t,data:p,online:s,runAction:async(V,X)=>{await J(V,X)}})]},w.id)),n.jsx(os,{definition:e,protocol:F.protocol}),W&&n.jsxs(Na,{elevation:6,sx:{position:"sticky",bottom:16,zIndex:2,p:1.5,pl:2.5,borderRadius:2,display:"flex",alignItems:"center",gap:1,border:1,borderColor:"primary.main"},children:[n.jsx(h,{variant:"body2",fontWeight:600,sx:{flex:1},children:o("unsaved")}),n.jsx(U,{onClick:()=>{O({}),k({})},disabled:A,children:o("discard")}),n.jsx(U,{variant:"contained",onClick:()=>void Ie(),disabled:A||Object.keys(K).length>0,children:o(A?"saving":"save")})]}),n.jsxs(Vn,{open:!!H,onClose:()=>N(void 0),fullWidth:!0,maxWidth:"xs",children:[n.jsx(bt,{children:o("unpairTitle")}),n.jsx(kt,{children:n.jsx(St,{children:o("unpairText",{name:r})})}),n.jsxs(xt,{children:[n.jsx(U,{onClick:()=>N(void 0),children:o("cancel")}),n.jsx(U,{color:"error",variant:"contained",onClick:()=>{const w=H;N(void 0),J(w)},children:o("confirm")})]})]})]})}function Oi({field:e,text:t,value:s,error:r,disabled:a,onChange:i}){const l=j($),c=ln(),d=c(t.label),u=t.help&&c(t.help),p=_=>{var x;return(x=t.options)!=null&&x[_]?c(t.options[_]):_},m=(r&&l(`field_${r}`,e.type==="number"?{min:e.min,max:e.max,step:e.step}:e.type==="text"?{max:e.max_length}:{}))??u;if(e.type==="select")return n.jsx(ne,{select:!0,label:d,value:String(s),disabled:a,error:!!r,helperText:m,onChange:_=>i(_.target.value),children:e.options.map(_=>n.jsx(De,{value:_,children:p(_)},_))});if(e.type==="multiselect"){const _=Array.isArray(s)?s:[];return n.jsxs(b,{component:"fieldset",sx:{border:0,p:0,m:0},children:[n.jsx(Da,{component:"legend",sx:{mb:.5},children:d}),n.jsx($o,{row:!0,children:e.options.map(x=>n.jsx(Qt,{label:p(x),disabled:a,control:n.jsx(Do,{checked:_.includes(x),onChange:(E,O)=>i(e.options.filter(S=>S===x?O:_.includes(S)))})},x))}),m&&n.jsx(Jt,{error:!!r,children:m})]})}if(e.type==="boolean")return n.jsxs(b,{children:[n.jsx(Qt,{label:d,disabled:a,control:n.jsx(Wn,{checked:s===!0,onChange:(_,x)=>i(x)})}),m&&n.jsx(Jt,{error:!!r,children:m})]});if(e.type==="text"){const _=String(s).length;return n.jsx(ne,{label:d,value:String(s),disabled:a,error:!!r,helperText:`${m??""}${m?" · ":""}${_}/${e.max_length}`,slotProps:{htmlInput:{maxLength:e.max_length+10}},onChange:x=>i(x.target.value)})}const g=e.unit==="min"?c({hu:"perc",en:"min"}):e.unit;return n.jsx(ne,{label:d,type:"number",value:String(s),disabled:a,error:!!r,helperText:m,slotProps:{htmlInput:{min:e.min,max:e.max,step:e.step,inputMode:"decimal"},input:g?{endAdornment:n.jsx(Us,{position:"end",children:g})}:void 0},onChange:_=>i(_.target.value)})}function os({definition:e,protocol:t}){const s=j($),r=ln(),a=c=>({hu:$.hu[c],en:$.en[c]}),i=e.hardware,l=(i&&(!i.protocols||!t||t==="simulated"||i.protocols.includes(t))?i:void 0)??(t==="zigbee"?{paragraphs:[a("hw_zigbee")],parts:[a("hw_zigbee_part")]}:t==="rf433"?{paragraphs:[a("hw_rf433")],parts:[a("hw_rf433_part")]}:t==="cloud"?{paragraphs:[a("hw_cloud")]}:t==="tuya_local"?{paragraphs:[a("hw_tuya_local")]}:void 0);return l?n.jsxs(he,{variant:"outlined",sx:{p:{xs:2,sm:3},bgcolor:"action.hover"},component:"section","aria-labelledby":"settings-hardware",children:[n.jsx(h,{id:"settings-hardware",variant:"h6",component:"h2",mb:1.5,children:l.title?r(l.title):s("hardwareTitle")}),n.jsxs(v,{spacing:1.25,children:[l.paragraphs.map((c,d)=>n.jsx(h,{variant:"body2",children:r(c)},d)),l.parts&&n.jsxs(b,{children:[n.jsx(h,{variant:"subtitle2",component:"h3",children:s("hardwareParts")}),n.jsx(b,{component:"ul",sx:{m:0,mt:.5,pl:2.5},children:l.parts.map((c,d)=>n.jsx(h,{component:"li",variant:"body2",children:r(c)},d))})]}),t==="simulated"&&n.jsx(h,{variant:"caption",color:"text.secondary",children:s("mockNote")})]})]}):null}const Ii=ye({hu:{title:"Szimuláció",hint:"Amit a valódi eszközön egy ember tenne: a szimulált eszköz úgy jelzi, ahogy a valódi.",failed:"Nem sikerült: {error}"},en:{title:"Simulation",hint:"What a person would do at the real device: the simulated one tells it as the real one would.",failed:"It did not work: {error}"}});function Di({events:e,onSimulate:t}){const s=j(Ii),r=ln(),[a,i]=f.useState(),[o,l]=f.useState("");async function c(d){i(d),l("");try{await t(d)}catch(u){l(s("failed",{error:u instanceof Error?u.message:String(u)}))}finally{i(void 0)}}return n.jsxs(v,{gap:1.25,"data-testid":"simulation-panel",sx:d=>({borderRadius:"20px",p:{xs:2,sm:2.5},border:"1px dashed",borderColor:oe(d,"secondary",.35),bgcolor:oe(d,"secondary",.04)}),children:[n.jsxs(v,{direction:"row",gap:1.25,alignItems:"center",children:[n.jsx(b,{sx:d=>({width:30,height:30,borderRadius:"10px",display:"grid",placeItems:"center",bgcolor:oe(d,"secondary",.16),color:"secondary.main","& svg":{fontSize:18}}),children:n.jsx(Ns,{})}),n.jsxs(b,{children:[n.jsx(h,{variant:"subtitle1",component:"h2",sx:{fontSize:"0.975rem",lineHeight:1.3},children:s("title")}),n.jsx(h,{variant:"caption",color:"text.secondary",children:s("hint")})]})]}),n.jsx(v,{direction:"row",flexWrap:"wrap",gap:1,children:e.map(d=>n.jsx(U,{size:"small",color:"secondary",disabled:a!==void 0,"data-simulation":d.id,onClick:()=>void c(d.id),sx:u=>({bgcolor:oe(u,"secondary",.12),"&:hover":{bgcolor:oe(u,"secondary",.2)}}),children:r(d.label)},d.id))}),o&&n.jsx(h,{variant:"body2",color:"error",children:o})]})}function Ri(e){var Z,re;const{definition:t,view:s,name:r,locationName:a,onBack:i,onRename:o,onDelete:l,onHandOver:c,onLabels:d,onApi:u,onRequestControl:p,loadAnalytics:y,settings:m}=e,g=j(Ue),_=j($),x=ln(),E=vi(),O=t.FullView,S=gi(s.online),k=s.online&&!!((Z=t.isActive)!=null&&Z.call(t,s.device)),[A,P]=f.useState("control"),I=["control",...t.analytics&&y?["analytics"]:[],...m?["settings"]:[]],M=e.tab??A,H=I.includes(M)?M:"control",N=f.useRef(!1),[R,B]=f.useState(null),q=f.useCallback(L=>{N.current=L},[]),Y=f.useCallback(L=>{N.current?B(()=>L):L()},[]),W=f.useCallback(()=>Y(i),[Y,i]),K=L=>Y(()=>{var ae;N.current=!1,P(L),(ae=e.onTabChange)==null||ae.call(e,L)});f.useEffect(()=>{window.scrollTo({top:0})},[H]),f.useEffect(()=>{const L=ae=>{ae.key==="Escape"&&!document.querySelector(".MuiModal-root")&&W()};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[W]);const ce=L=>_(L==="control"?"tabControl":L==="analytics"?"tabAnalytics":"tabSettings");return n.jsxs(b,{component:"section","aria-label":`${r} – ${g("fullView").toLowerCase()}`,children:[n.jsxs(v,{direction:"row",alignItems:"center",gap:{xs:1.25,sm:2},mb:I.length>1?2.5:3,children:[n.jsx(ve,{"aria-label":g("back"),onClick:W,sx:L=>({bgcolor:je(L,.05),"&:hover":{bgcolor:je(L,.1)}}),children:n.jsx(Os,{})}),n.jsx(b,{"aria-hidden":!0,sx:L=>({width:{xs:48,sm:60},height:{xs:48,sm:60},borderRadius:{xs:"15px",sm:"18px"},flexShrink:0,display:"grid",placeItems:"center",transition:"background 250ms, box-shadow 250ms",color:k?"secondary.main":"text.primary",background:k?`linear-gradient(145deg, ${oe(L,"secondary",.28)}, ${oe(L,"secondary",.1)})`:`linear-gradient(145deg, ${je(L,.09)}, ${je(L,.03)})`,boxShadow:k?`0 8px 28px -10px ${oe(L,"secondary",.6)}`:"none",border:"1px solid",borderColor:k?oe(L,"secondary",.3):je(L,.06),"& .MuiSvgIcon-root":{fontSize:{xs:26,sm:30}}}),children:t.icon(s.device,s.online)}),n.jsxs(b,{sx:{flex:1,minWidth:0},children:[n.jsx(h,{variant:"h5",component:"h1",noWrap:!0,sx:{fontSize:{xs:"1.3rem",sm:"1.6rem"}},children:r}),n.jsxs(v,{direction:"row",alignItems:"center",gap:.75,flexWrap:"wrap",useFlexGap:!0,sx:{mt:.25},children:[n.jsxs(h,{variant:"body2",color:"text.secondary",noWrap:!0,children:[a," · ",x(Pa(t,s.device))]}),La(s.device.driver)==="draft"&&n.jsx(ke,{component:"span",size:"small",color:"warning",variant:"outlined",sx:{height:20},label:_("experimental"),title:_("experimentalHint")}),s.device.simulated&&n.jsx(ke,{component:"span",size:"small",color:"info",variant:"outlined",sx:{height:20},label:_("simulated"),title:_("simulatedHint")}),(s.device.tags??[]).map(L=>n.jsx(ke,{component:"span",size:"small",variant:"outlined",sx:{height:20},label:L},L))]})]}),n.jsx(Li,{tone:s.online?s.pending?"warning":"success":"neutral",label:s.online?s.pending?g("pending"):g("online"):S!==null?g("offlineFor",{duration:E(S)}):g("offline")}),n.jsx($s,{name:r,onEdit:o,onLabels:d,onHandOver:c,onApi:u,onDelete:l})]}),s.device.protected&&n.jsxs(v,{direction:"row",spacing:1,alignItems:"center",flexWrap:"wrap",useFlexGap:!0,mb:I.length>1?1.5:3,children:[n.jsx(ke,{size:"small",variant:"outlined",icon:n.jsx(Ma,{}),label:g("protectedDevice")}),n.jsx(h,{variant:"body2",color:"text.secondary",children:g("protectedHint")})]}),s.readOnly&&!s.device.protected&&n.jsxs(v,{direction:"row",spacing:1,alignItems:"center",flexWrap:"wrap",useFlexGap:!0,mb:I.length>1?1.5:3,children:[n.jsx(ke,{size:"small",variant:"outlined",icon:n.jsx(As,{}),label:g("viewOnly")}),n.jsx(h,{variant:"body2",color:"text.secondary",children:g("viewOnlyHint")}),p&&n.jsx(U,{size:"small",onClick:p,children:g("requestControl")})]}),I.length>1&&n.jsx(Is,{value:H,onChange:(L,ae)=>K(ae),"aria-label":_("tabsLabel"),variant:"scrollable",scrollButtons:!1,sx:L=>({mb:3,minHeight:0,display:"inline-flex",maxWidth:"100%",p:.5,borderRadius:"14px",bgcolor:je(L,.05),border:"1px solid",borderColor:je(L,.05),"& .MuiTabs-indicator":{display:"none"},"& .MuiTab-root":{minHeight:38,py:.75,px:2.25,borderRadius:"10px",color:"text.secondary",transition:"background-color 150ms, color 150ms"},"& .MuiTab-root.Mui-selected":{color:"text.primary",bgcolor:je(L,.1),boxShadow:"0 1px 2px rgba(0,0,0,0.25)"}}),children:I.map(L=>n.jsx(Ds,{value:L,label:ce(L),id:`device-tab-${L}`,"aria-controls":`device-panel-${L}`},L))}),n.jsxs(b,{role:I.length>1?"tabpanel":void 0,id:`device-panel-${H}`,"aria-labelledby":I.length>1?`device-tab-${H}`:void 0,children:[H==="control"&&(Pi(O)?n.jsx(b,{sx:{opacity:s.online?1:.75,transition:"opacity 400ms"},children:n.jsx(O,{...s})}):n.jsx(bn,{hero:!0,sx:{opacity:s.online?1:.75,transition:"opacity 400ms"},children:n.jsx(O,{...s})})),H==="control"&&s.device.simulated&&s.simulate&&!!((re=s.device.simulations)!=null&&re.length)&&n.jsx(b,{mt:2,children:n.jsx(Di,{events:s.device.simulations,onSimulate:s.simulate})}),H==="analytics"&&t.analytics&&y&&n.jsx(oi,{spec:t.analytics,load:y,device:s.device}),H==="settings"&&m&&n.jsx(Ci,{definition:t,device:s.device,online:s.online,name:r,api:m,onDirtyChange:q}),H==="settings"&&e.loadDiagnostics&&n.jsx(Mi,{name:r,load:e.loadDiagnostics})]}),n.jsxs(Vn,{open:!!R,onClose:()=>B(null),fullWidth:!0,maxWidth:"xs",children:[n.jsx(bt,{children:_("leaveTitle")}),n.jsx(kt,{children:n.jsx(St,{children:_("leaveText")})}),n.jsxs(xt,{children:[n.jsx(U,{onClick:()=>B(null),children:_("stay")}),n.jsx(U,{color:"error",variant:"contained",onClick:()=>{const L=R;N.current=!1,B(null),L==null||L()},children:_("leave")})]})]})]})}function Pi(e){return!!(e!=null&&e.panels)}function Li({tone:e,label:t}){return n.jsxs(v,{direction:"row",alignItems:"center",gap:.75,role:"status",sx:s=>({px:1.25,py:.5,borderRadius:99,flexShrink:0,bgcolor:e==="neutral"?je(s,.06):oe(s,e,.12),border:"1px solid",borderColor:e==="neutral"?je(s,.08):oe(s,e,.25)}),children:[n.jsx(b,{sx:s=>({width:8,height:8,borderRadius:"50%",bgcolor:e==="neutral"?"text.disabled":`${e}.main`,boxShadow:e==="neutral"?"none":`0 0 0 3px ${oe(s,e,.2)}`})}),n.jsx(h,{variant:"caption",fontWeight:600,color:e==="neutral"?"text.secondary":`${e}.main`,noWrap:!0,children:t})]})}function Mi({name:e,load:t}){const s=j($),[r,a]=f.useState("idle");async function i(){a("busy");try{const o=await t(),l=new Blob([JSON.stringify(o,null,2)],{type:"application/json"}),c=document.createElement("a");c.href=URL.createObjectURL(l),c.download=`diagnosztika-${e.replace(/[^\p{L}\p{N}_-]+/gu,"-")}.json`,c.click(),URL.revokeObjectURL(c.href),a("idle")}catch{a("failed")}}return n.jsxs(he,{sx:{p:{xs:2,sm:3},mt:2},children:[n.jsx(h,{variant:"h6",component:"h2",children:s("diagnostics")}),n.jsx(h,{variant:"body2",color:"text.secondary",mt:.5,mb:1.5,children:s("diagnosticsHint")}),n.jsx(U,{variant:"outlined",onClick:i,disabled:r==="busy",children:s("diagnosticsDownload")}),r==="failed"&&n.jsx(h,{variant:"body2",color:"error.main",mt:1,children:s("diagnosticsFailed")})]})}const Fi=z(n.jsx("path",{d:"M17 6H7c-3.31 0-6 2.69-6 6s2.69 6 6 6h10c3.31 0 6-2.69 6-6s-2.69-6-6-6m0 10H7c-2.21 0-4-1.79-4-4s1.79-4 4-4h10c2.21 0 4 1.79 4 4s-1.79 4-4 4M7 9c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3"}),"ToggleOffOutlined"),Hi=z(n.jsx("path",{d:"M17 7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h10c2.76 0 5-2.24 5-5s-2.24-5-5-5m0 8c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3"}),"ToggleOn"),Vi=z(n.jsx("path",{d:"M16 9v4.66l-3.5 3.51V19h-1v-1.83L8 13.65V9zm0-6h-2v4h-4V3H8v4h-.01C6.9 6.99 6 7.89 6 8.98v5.52L9.5 18v3h5v-3l3.5-3.51V9c0-1.1-.9-2-2-2z"}),"PowerOutlined"),is=ye({hu:{mainSwitch:"Főkapcsoló",state:"Állapot",availability:"Elérhetőség",online:"Online",offline:"Offline",type:"Típus",kind:"Kapcsoló",id:"Eszközazonosító",on:"BE",off:"KI",realKind:"Okosaljzat (Tuya)",power:"Teljesítmény",voltage:"Feszültség",current:"Áramerősség",protectedState:"Védett: nem kapcsolható",waiting:"Várakozik: még nem jelentkezett",wrongKey:"A kulcs nem illik"},en:{mainSwitch:"Power",state:"State",availability:"Availability",online:"Online",offline:"Offline",type:"Type",kind:"Switch",id:"Device ID",on:"ON",off:"OFF",realKind:"Smart plug (Tuya)",power:"Power",voltage:"Voltage",current:"Current",protectedState:"Protected: cannot be switched",waiting:"Waiting: not seen yet",wrongKey:"The key does not fit"}}),Wi=Oe({kindLabel:{hu:is.hu.kind,en:is.en.kind},icon:(e,t)=>{var r,a;return((a=(r=we(e).channels[0])==null?void 0:r.capabilities.find(i=>i.type==="switch"))==null?void 0:a.device_class)==="outlet"?n.jsx(Vi,{color:t&&e.on?"warning":"disabled"}):t&&e.on?n.jsx(Hi,{color:"warning"}):n.jsx(Fi,{color:"disabled"})},isActive:e=>e.on===!0,defaultSize:"small",...Un(["small"]),analytics:{stats:[{key:"on_seconds_total",label:{hu:"Bekapcsolt idő",en:"Time on"},unit:"duration"},{key:"switch_ons",label:{hu:"Bekapcsolások",en:"Times switched on"},unit:"count"},{key:"energy_wh_total",label:{hu:"Fogyasztás",en:"Energy used"},unit:"wh"},{key:"power_max_w",label:{hu:"Legnagyobb teljesítmény",en:"Peak power"},unit:"w"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},unit:"percent"},{key:"outages",label:{hu:"Kiesések",en:"Outages"},unit:"count",hideWhen:0}],charts:[{key:"on_seconds",label:{hu:"Bekapcsolt idő",en:"Time on"},type:"bar",unit:"duration",color:"orange"},{key:"energy_wh",label:{hu:"Fogyasztás",en:"Energy used"},type:"bar",unit:"wh",color:"blue"},{key:"power_avg_w",label:{hu:"Átlagos teljesítmény",en:"Average power"},type:"line",unit:"w",color:"orange",yMin:0},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},type:"line",unit:"percent",color:"teal",yMin:0,yMax:100,hideWhenAll:100}]}}),Ui=z(n.jsx("path",{d:"m4 18 8.5-6L4 6zm9-12v12l8.5-6z"}),"FastForward"),Bi=z(n.jsx("path",{d:"M11 18V6l-8.5 6zm.5-6 8.5 6V6z"}),"FastRewind"),$i=z(n.jsx("path",{d:"m12 5.69 5 4.5V18h-2v-6H9v6H7v-7.81zM12 3 2 12h3v8h6v-6h2v6h6v-8h3z"}),"HomeOutlined"),Ki=z(n.jsx("path",{d:"M21 3.01H3c-1.1 0-2 .9-2 2V9h2V4.99h18v14.03H3V15H1v4.01c0 1.1.9 1.98 2 1.98h18c1.1 0 2-.88 2-1.98v-14c0-1.11-.9-2-2-2M11 16l4-4-4-4v3H1v2h10z"}),"Input"),ls=z(n.jsx("path",{d:"M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"}),"KeyboardArrowDown"),Gi=z(n.jsx("path",{d:"M15.41 16.59 10.83 12l4.58-4.59L14 6l-6 6 6 6z"}),"KeyboardArrowLeft"),qi=z(n.jsx("path",{d:"M8.59 16.59 13.17 12 8.59 7.41 10 6l6 6-6 6z"}),"KeyboardArrowRight"),cs=z(n.jsx("path",{d:"M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"}),"KeyboardArrowUp"),qs=z(n.jsx("path",{d:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"}),"Add"),Ys=z(n.jsx("path",{d:"M19 13H5v-2h14z"}),"Remove"),Yi=z(n.jsx("path",{d:"M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2m0 14H3V5h18z"}),"Tv"),Ji=z(n.jsx("path",{d:"m1 3.54 1.53 1.53C1.65 5.28 1 6.06 1 7v12c0 1.1.9 2 2 2h15.46l2 2 1.26-1.27L2.27 2.27zM3 19V7h1.46l12 12zM21 5h-7.58l3.29-3.3L16 1l-4 4-4-4-.7.7L10.58 5H7.52l2 2H21v11.48l1.65 1.65c.22-.32.35-.71.35-1.13V7c0-1.11-.89-2-2-2"}),"TvOff"),Dn=[["UNKNOWN",0,"Ismeretlen","Unknown"],["SOFT_LEFT",1,"Bal funkciógomb","Soft left"],["SOFT_RIGHT",2,"Jobb funkciógomb","Soft right"],["HOME",3,"Kezdőképernyő","Home"],["BACK",4,"Vissza","Back"],["CALL",5,"Hívás","Call"],["ENDCALL",6,"Hívás vége","End call"],["0",7,"Számgomb 0","Digit 0"],["1",8,"Számgomb 1","Digit 1"],["2",9,"Számgomb 2","Digit 2"],["3",10,"Számgomb 3","Digit 3"],["4",11,"Számgomb 4","Digit 4"],["5",12,"Számgomb 5","Digit 5"],["6",13,"Számgomb 6","Digit 6"],["7",14,"Számgomb 7","Digit 7"],["8",15,"Számgomb 8","Digit 8"],["9",16,"Számgomb 9","Digit 9"],["STAR",17,"Csillag (*)","Star (*)"],["POUND",18,"Kettőskereszt (#)","Pound (#)"],["DPAD_UP",19,"Fel","Up"],["DPAD_DOWN",20,"Le","Down"],["DPAD_LEFT",21,"Balra","Left"],["DPAD_RIGHT",22,"Jobbra","Right"],["DPAD_CENTER",23,"OK / kiválasztás","OK / select"],["VOLUME_UP",24,"Hangerő fel","Volume up"],["VOLUME_DOWN",25,"Hangerő le","Volume down"],["POWER",26,"Be/ki","Power"],["CAMERA",27,"Kamera","Camera"],["CLEAR",28,"Törlés","Clear"],["A",29,"A betű","Letter A"],["B",30,"B betű","Letter B"],["C",31,"C betű","Letter C"],["D",32,"D betű","Letter D"],["E",33,"E betű","Letter E"],["F",34,"F betű","Letter F"],["G",35,"G betű","Letter G"],["H",36,"H betű","Letter H"],["I",37,"I betű","Letter I"],["J",38,"J betű","Letter J"],["K",39,"K betű","Letter K"],["L",40,"L betű","Letter L"],["M",41,"M betű","Letter M"],["N",42,"N betű","Letter N"],["O",43,"O betű","Letter O"],["P",44,"P betű","Letter P"],["Q",45,"Q betű","Letter Q"],["R",46,"R betű","Letter R"],["S",47,"S betű","Letter S"],["T",48,"T betű","Letter T"],["U",49,"U betű","Letter U"],["V",50,"V betű","Letter V"],["W",51,"W betű","Letter W"],["X",52,"X betű","Letter X"],["Y",53,"Y betű","Letter Y"],["Z",54,"Z betű","Letter Z"],["COMMA",55,"Vessző","Comma"],["PERIOD",56,"Pont","Period"],["ALT_LEFT",57,"Bal Alt","Left Alt"],["ALT_RIGHT",58,"Jobb Alt","Right Alt"],["SHIFT_LEFT",59,"Bal Shift","Left Shift"],["SHIFT_RIGHT",60,"Jobb Shift","Right Shift"],["TAB",61,"Tab","Tab"],["SPACE",62,"Szóköz","Space"],["SYM",63,"Szimbólumok","Symbols"],["EXPLORER",64,"Böngésző","Browser"],["ENVELOPE",65,"Levelezés","Mail"],["ENTER",66,"Enter","Enter"],["DEL",67,"Visszatörlés","Backspace"],["GRAVE",68,"Tompa ékezet (`)","Grave (`)"],["MINUS",69,"Mínusz","Minus"],["EQUALS",70,"Egyenlő","Equals"],["LEFT_BRACKET",71,"Nyitó szögletes","Left bracket"],["RIGHT_BRACKET",72,"Záró szögletes","Right bracket"],["BACKSLASH",73,"Fordított per","Backslash"],["SEMICOLON",74,"Pontosvessző","Semicolon"],["APOSTROPHE",75,"Aposztróf","Apostrophe"],["SLASH",76,"Per jel","Slash"],["AT",77,"Kukac (@)","At (@)"],["NUM",78,"Szám módosító","Number modifier"],["HEADSETHOOK",79,"Headset gomb","Headset hook"],["FOCUS",80,"Kamera fókusz","Camera focus"],["PLUS",81,"Plusz","Plus"],["MENU",82,"Menü","Menu"],["NOTIFICATION",83,"Értesítések","Notifications"],["SEARCH",84,"Keresés","Search"],["MEDIA_PLAY_PAUSE",85,"Lejátszás/szünet","Play/pause"],["MEDIA_STOP",86,"Leállítás","Stop"],["MEDIA_NEXT",87,"Következő","Next"],["MEDIA_PREVIOUS",88,"Előző","Previous"],["MEDIA_REWIND",89,"Visszatekerés","Rewind"],["MEDIA_FAST_FORWARD",90,"Előretekerés","Fast forward"],["MUTE",91,"Mikrofon némítás","Mic mute"],["PAGE_UP",92,"Lapozás fel","Page up"],["PAGE_DOWN",93,"Lapozás le","Page down"],["PICTSYMBOLS",94,"Emojik","Emoji"],["SWITCH_CHARSET",95,"Karakterkészlet","Character set"],["BUTTON_A",96,"Játékvezérlő A","Gamepad A"],["BUTTON_B",97,"Játékvezérlő B","Gamepad B"],["BUTTON_C",98,"Játékvezérlő C","Gamepad C"],["BUTTON_X",99,"Játékvezérlő X","Gamepad X"],["BUTTON_Y",100,"Játékvezérlő Y","Gamepad Y"],["BUTTON_Z",101,"Játékvezérlő Z","Gamepad Z"],["BUTTON_L1",102,"Játékvezérlő L1","Gamepad L1"],["BUTTON_R1",103,"Játékvezérlő R1","Gamepad R1"],["BUTTON_L2",104,"Játékvezérlő L2","Gamepad L2"],["BUTTON_R2",105,"Játékvezérlő R2","Gamepad R2"],["BUTTON_THUMBL",106,"Bal kar nyomása","Left stick press"],["BUTTON_THUMBR",107,"Jobb kar nyomása","Right stick press"],["BUTTON_START",108,"Játékvezérlő Start","Gamepad Start"],["BUTTON_SELECT",109,"Játékvezérlő Select","Gamepad Select"],["BUTTON_MODE",110,"Játékvezérlő Mode","Gamepad Mode"],["ESCAPE",111,"Esc","Escape"],["FORWARD_DEL",112,"Törlés előre","Forward delete"],["CTRL_LEFT",113,"Bal Ctrl","Left Ctrl"],["CTRL_RIGHT",114,"Jobb Ctrl","Right Ctrl"],["CAPS_LOCK",115,"Caps Lock","Caps Lock"],["SCROLL_LOCK",116,"Scroll Lock","Scroll Lock"],["META_LEFT",117,"Bal Meta","Left Meta"],["META_RIGHT",118,"Jobb Meta","Right Meta"],["FUNCTION",119,"Fn","Function"],["SYSRQ",120,"Print Screen","Print Screen"],["BREAK",121,"Break / Pause","Break / Pause"],["MOVE_HOME",122,"Sor eleje","Line start"],["MOVE_END",123,"Sor vége","Line end"],["INSERT",124,"Beszúrás","Insert"],["FORWARD",125,"Előre","Forward"],["MEDIA_PLAY",126,"Lejátszás","Play"],["MEDIA_PAUSE",127,"Szünet","Pause"],["MEDIA_CLOSE",128,"Média bezárása","Close media"],["MEDIA_EJECT",129,"Kiadás","Eject"],["MEDIA_RECORD",130,"Felvétel","Record"],["F1",131,"F1 funkciógomb","F1 key"],["F2",132,"F2 funkciógomb","F2 key"],["F3",133,"F3 funkciógomb","F3 key"],["F4",134,"F4 funkciógomb","F4 key"],["F5",135,"F5 funkciógomb","F5 key"],["F6",136,"F6 funkciógomb","F6 key"],["F7",137,"F7 funkciógomb","F7 key"],["F8",138,"F8 funkciógomb","F8 key"],["F9",139,"F9 funkciógomb","F9 key"],["F10",140,"F10 funkciógomb","F10 key"],["F11",141,"F11 funkciógomb","F11 key"],["F12",142,"F12 funkciógomb","F12 key"],["NUM_LOCK",143,"Num Lock","Num Lock"],["NUMPAD_0",144,"Számbill. 0","Numpad 0"],["NUMPAD_1",145,"Számbill. 1","Numpad 1"],["NUMPAD_2",146,"Számbill. 2","Numpad 2"],["NUMPAD_3",147,"Számbill. 3","Numpad 3"],["NUMPAD_4",148,"Számbill. 4","Numpad 4"],["NUMPAD_5",149,"Számbill. 5","Numpad 5"],["NUMPAD_6",150,"Számbill. 6","Numpad 6"],["NUMPAD_7",151,"Számbill. 7","Numpad 7"],["NUMPAD_8",152,"Számbill. 8","Numpad 8"],["NUMPAD_9",153,"Számbill. 9","Numpad 9"],["NUMPAD_DIVIDE",154,"Számbill. osztás","Numpad divide"],["NUMPAD_MULTIPLY",155,"Számbill. szorzás","Numpad multiply"],["NUMPAD_SUBTRACT",156,"Számbill. mínusz","Numpad minus"],["NUMPAD_ADD",157,"Számbill. plusz","Numpad plus"],["NUMPAD_DOT",158,"Számbill. pont","Numpad dot"],["NUMPAD_COMMA",159,"Számbill. vessző","Numpad comma"],["NUMPAD_ENTER",160,"Számbill. Enter","Numpad Enter"],["NUMPAD_EQUALS",161,"Számbill. egyenlő","Numpad equals"],["NUMPAD_LEFT_PAREN",162,"Számbill. nyitó zárójel","Numpad ("],["NUMPAD_RIGHT_PAREN",163,"Számbill. záró zárójel","Numpad )"],["VOLUME_MUTE",164,"Némítás","Mute"],["INFO",165,"Információ","Info"],["CHANNEL_UP",166,"Következő csatorna","Channel up"],["CHANNEL_DOWN",167,"Előző csatorna","Channel down"],["ZOOM_IN",168,"Nagyítás","Zoom in"],["ZOOM_OUT",169,"Kicsinyítés","Zoom out"],["TV",170,"TV mód","TV"],["WINDOW",171,"Kép a képben","Picture in picture"],["GUIDE",172,"Műsorújság","Guide"],["DVR",173,"Felvételek (DVR)","Recordings (DVR)"],["BOOKMARK",174,"Könyvjelző","Bookmark"],["CAPTIONS",175,"Felirat","Captions"],["SETTINGS",176,"Beállítások","Settings"],["TV_POWER",177,"TV be/ki","TV power"],["TV_INPUT",178,"Bemenet (forrás)","Input (source)"],["STB_POWER",179,"Beltéri be/ki","Set-top box power"],["STB_INPUT",180,"Beltéri bemenet","Set-top box input"],["AVR_POWER",181,"Erősítő be/ki","AV receiver power"],["AVR_INPUT",182,"Erősítő bemenet","AV receiver input"],["PROG_RED",183,"Piros gomb","Red key"],["PROG_GREEN",184,"Zöld gomb","Green key"],["PROG_YELLOW",185,"Sárga gomb","Yellow key"],["PROG_BLUE",186,"Kék gomb","Blue key"],["APP_SWITCH",187,"Legutóbbi alkalmazások","Recent apps"],["BUTTON_1",188,"Játékvezérlő 1","Gamepad 1"],["BUTTON_2",189,"Játékvezérlő 2","Gamepad 2"],["BUTTON_3",190,"Játékvezérlő 3","Gamepad 3"],["BUTTON_4",191,"Játékvezérlő 4","Gamepad 4"],["BUTTON_5",192,"Játékvezérlő 5","Gamepad 5"],["BUTTON_6",193,"Játékvezérlő 6","Gamepad 6"],["BUTTON_7",194,"Játékvezérlő 7","Gamepad 7"],["BUTTON_8",195,"Játékvezérlő 8","Gamepad 8"],["BUTTON_9",196,"Játékvezérlő 9","Gamepad 9"],["BUTTON_10",197,"Játékvezérlő 10","Gamepad 10"],["BUTTON_11",198,"Játékvezérlő 11","Gamepad 11"],["BUTTON_12",199,"Játékvezérlő 12","Gamepad 12"],["BUTTON_13",200,"Játékvezérlő 13","Gamepad 13"],["BUTTON_14",201,"Játékvezérlő 14","Gamepad 14"],["BUTTON_15",202,"Játékvezérlő 15","Gamepad 15"],["BUTTON_16",203,"Játékvezérlő 16","Gamepad 16"],["LANGUAGE_SWITCH",204,"Nyelvváltás","Language switch"],["MANNER_MODE",205,"Néma mód","Silent mode"],["3D_MODE",206,"3D mód","3D mode"],["CONTACTS",207,"Névjegyek","Contacts"],["CALENDAR",208,"Naptár","Calendar"],["MUSIC",209,"Zene","Music"],["CALCULATOR",210,"Számológép","Calculator"],["ZENKAKU_HANKAKU",211,"Japán: szélesség","Japanese: width"],["EISU",212,"Japán: Eisu","Japanese: Eisu"],["MUHENKAN",213,"Japán: Muhenkan","Japanese: Muhenkan"],["HENKAN",214,"Japán: Henkan","Japanese: Henkan"],["KATAKANA_HIRAGANA",215,"Japán: kana váltás","Japanese: kana switch"],["YEN",216,"Jen jel","Yen sign"],["RO",217,"Japán: Ro","Japanese: Ro"],["KANA",218,"Japán: Kana","Japanese: Kana"],["ASSIST",219,"Asszisztens","Assistant"],["BRIGHTNESS_DOWN",220,"Fényerő le","Brightness down"],["BRIGHTNESS_UP",221,"Fényerő fel","Brightness up"],["MEDIA_AUDIO_TRACK",222,"Hangsáv","Audio track"],["SLEEP",223,"Alvás","Sleep"],["WAKEUP",224,"Ébresztés","Wake up"],["PAIRING",225,"Párosítás","Pairing"],["MEDIA_TOP_MENU",226,"Lemez főmenü","Disc top menu"],["11",227,"11-es gomb","Key 11"],["12",228,"12-es gomb","Key 12"],["LAST_CHANNEL",229,"Előző nézett csatorna","Last channel"],["TV_DATA_SERVICE",230,"Adatszolgáltatás","Data service"],["VOICE_ASSIST",231,"Hangvezérlés","Voice assist"],["TV_RADIO_SERVICE",232,"Rádió","Radio"],["TV_TELETEXT",233,"Teletext","Teletext"],["TV_NUMBER_ENTRY",234,"Számbevitel","Number entry"],["TV_TERRESTRIAL_ANALOG",235,"Földi analóg","Analog terrestrial"],["TV_TERRESTRIAL_DIGITAL",236,"Földi digitális","Digital terrestrial"],["TV_SATELLITE",237,"Műhold","Satellite"],["TV_SATELLITE_BS",238,"Műhold BS","Satellite BS"],["TV_SATELLITE_CS",239,"Műhold CS","Satellite CS"],["TV_SATELLITE_SERVICE",240,"Műholdas szolgáltatás","Satellite service"],["TV_NETWORK",241,"Hálózat váltás","Network switch"],["TV_ANTENNA_CABLE",242,"Antenna / kábel","Antenna / cable"],["TV_INPUT_HDMI_1",243,"HDMI 1","HDMI 1"],["TV_INPUT_HDMI_2",244,"HDMI 2","HDMI 2"],["TV_INPUT_HDMI_3",245,"HDMI 3","HDMI 3"],["TV_INPUT_HDMI_4",246,"HDMI 4","HDMI 4"],["TV_INPUT_COMPOSITE_1",247,"Kompozit 1","Composite 1"],["TV_INPUT_COMPOSITE_2",248,"Kompozit 2","Composite 2"],["TV_INPUT_COMPONENT_1",249,"Komponens 1","Component 1"],["TV_INPUT_COMPONENT_2",250,"Komponens 2","Component 2"],["TV_INPUT_VGA_1",251,"VGA","VGA"],["TV_AUDIO_DESCRIPTION",252,"Hangalámondás","Audio description"],["TV_AUDIO_DESCRIPTION_MIX_UP",253,"Hangalámondás hangosabb","Audio description up"],["TV_AUDIO_DESCRIPTION_MIX_DOWN",254,"Hangalámondás halkabb","Audio description down"],["TV_ZOOM_MODE",255,"Képarány","Zoom mode"],["TV_CONTENTS_MENU",256,"Tartalom menü","Contents menu"],["TV_MEDIA_CONTEXT_MENU",257,"Média menü","Media menu"],["TV_TIMER_PROGRAMMING",258,"Időzítő","Timer"],["HELP",259,"Súgó","Help"],["NAVIGATE_PREVIOUS",260,"Előző elem","Previous item"],["NAVIGATE_NEXT",261,"Következő elem","Next item"],["NAVIGATE_IN",262,"Belépés","Navigate in"],["NAVIGATE_OUT",263,"Kilépés","Navigate out"],["STEM_PRIMARY",264,"Óra fő gomb","Watch main button"],["STEM_1",265,"Óra gomb 1","Watch button 1"],["STEM_2",266,"Óra gomb 2","Watch button 2"],["STEM_3",267,"Óra gomb 3","Watch button 3"],["DPAD_UP_LEFT",268,"Balra fel","Up left"],["DPAD_DOWN_LEFT",269,"Balra le","Down left"],["DPAD_UP_RIGHT",270,"Jobbra fel","Up right"],["DPAD_DOWN_RIGHT",271,"Jobbra le","Down right"],["MEDIA_SKIP_FORWARD",272,"Ugrás előre","Skip forward"],["MEDIA_SKIP_BACKWARD",273,"Ugrás vissza","Skip backward"],["MEDIA_STEP_FORWARD",274,"Képkocka előre","Step forward"],["MEDIA_STEP_BACKWARD",275,"Képkocka vissza","Step backward"],["SOFT_SLEEP",276,"Készenlét","Soft sleep"],["CUT",277,"Kivágás","Cut"],["COPY",278,"Másolás","Copy"],["PASTE",279,"Beillesztés","Paste"],["SYSTEM_NAVIGATION_UP",280,"Rendszer: fel","System up"],["SYSTEM_NAVIGATION_DOWN",281,"Rendszer: le","System down"],["SYSTEM_NAVIGATION_LEFT",282,"Rendszer: balra","System left"],["SYSTEM_NAVIGATION_RIGHT",283,"Rendszer: jobbra","System right"],["ALL_APPS",284,"Összes alkalmazás","All apps"],["REFRESH",285,"Frissítés","Refresh"],["THUMBS_UP",286,"Tetszik","Thumbs up"],["THUMBS_DOWN",287,"Nem tetszik","Thumbs down"],["PROFILE_SWITCH",288,"Profilváltás","Profile switch"],["VIDEO_APP_1",289,"Videó app 1","Video app 1"],["VIDEO_APP_2",290,"Videó app 2","Video app 2"],["VIDEO_APP_3",291,"Videó app 3","Video app 3"],["VIDEO_APP_4",292,"Videó app 4","Video app 4"],["VIDEO_APP_5",293,"Videó app 5","Video app 5"],["VIDEO_APP_6",294,"Videó app 6","Video app 6"],["VIDEO_APP_7",295,"Videó app 7","Video app 7"],["VIDEO_APP_8",296,"Videó app 8","Video app 8"],["FEATURED_APP_1",297,"Kiemelt app 1","Featured app 1"],["FEATURED_APP_2",298,"Kiemelt app 2","Featured app 2"],["FEATURED_APP_3",299,"Kiemelt app 3","Featured app 3"],["FEATURED_APP_4",300,"Kiemelt app 4","Featured app 4"],["DEMO_APP_1",301,"Demó app 1","Demo app 1"],["DEMO_APP_2",302,"Demó app 2","Demo app 2"],["DEMO_APP_3",303,"Demó app 3","Demo app 3"],["DEMO_APP_4",304,"Demó app 4","Demo app 4"]],Te=ye({hu:{kind:"TV",on:"Bekapcsolva",standby:"Készenlétben",stateOn:"BE",stateOff:"KI",unknown:"Ismeretlen",pending:"Küldés…",home:"Kezdőlap",unreachable:"Nem érhető el",unreachableHint:"Mély készenlétben van, vagy nincs a hálózaton. A bekapcsolás így is megpróbálja felébreszteni.",notPaired:"Újra kell párosítani",notPairedHint:"A TV már nem fogadja el ennek a vezérlőnek a párosítását (pl. gyári visszaállítás után). Töröld és csatlakoztasd újra.",remote:"Távirányító",keyLabel:"{name}: {key}",volume:"Hangerő",muted:"némítva",app:"Alkalmazás",state:"Állapot",apps:"Alkalmazások",open:"{app} megnyitása",availability:"Elérhetőség",online:"Online",offline:"Offline",connection:"Kapcsolat",connectionValue:"Hálózat, párosítva (Android TV távirányító)",volumeSlider:"{name}: hangerő",power:"Be/ki",up:"Fel",down:"Le",left:"Balra",right:"Jobbra",ok:"OK",back:"Vissza",menu:"Menü",source:"Forrás",mute:"Némítás",vol_up:"Hangerő fel",vol_down:"Hangerő le",ch_up:"Következő csatorna",ch_down:"Előző csatorna",play:"Lejátszás",pause:"Szünet",rewind:"Visszatekerés",fast_forward:"Előretekerés",homeKey:"Kezdőlap",ch:"CH",vol:"VOL",more:"További gombok",holdHint:"Hosszan nyomva: hosszú gombnyomás",assist:"Asszisztens",settings:"Beállítások",info:"Info",guide:"Műsorújság",captions:"Felirat",search:"Keresés",all_apps:"Összes alkalmazás",audio_track:"Hangsáv",last_channel:"Előző csatorna (vissza)",teletext:"Teletext",red:"Piros",green:"Zöld",yellow:"Sárga",blue:"Kék",digits:"Számok",textTitle:"Szöveg beírása",textHint:"A TV-n megnyitott beviteli mezőbe (pl. keresés)",textSend:"Küldés",anyKey:"Bármely gomb",anyKeyHint:"Keress névre, kódra vagy jelentésre (pl. HDMI, 130, felvétel), vagy írd be. Nyomva tartva: hosszú nyomás",anyKeyUnknown:"Nincs ilyen gomb (név vagy kód)",anyKeySend:"Megnyomás",channelTitle:"Csatorna",channelSend:"Váltás",openTitle:"Alkalmazás vagy link",openHint:"Csomagnév (com.disney.disneyplus) vagy link (https://…)",openSend:"Megnyitás",ownApps:"Saját alkalmazások",editApps:"Szerkesztés",appName:"Név",appId:"Csomagnév vagy link",appIcon:"Ikon (kép linkje, nem kötelező)",appIconHint:"https://… kezdetű képlink",addApp:"Hozzáadás",save:"Mentés",cancel:"Mégse",removeApp:"{name} törlése",noOwnApps:"Még nincs saját alkalmazás. Az admin felveheti őket csomagnévvel vagy linkkel."},en:{kind:"TV",on:"On",standby:"In standby",stateOn:"ON",stateOff:"OFF",unknown:"Unknown",pending:"Sending…",home:"Home screen",unreachable:"Not reachable",unreachableHint:"It is in deep standby or not on the network. Power still tries to wake it.",notPaired:"Needs pairing again",notPairedHint:"The TV no longer accepts this controller’s pairing (e.g. after a factory reset). Remove it and connect it again.",remote:"Remote control",keyLabel:"{name}: {key}",volume:"Volume",muted:"muted",app:"App",state:"State",apps:"Apps",open:"Open {app}",availability:"Availability",online:"Online",offline:"Offline",connection:"Connection",connectionValue:"Network, paired (Android TV remote)",volumeSlider:"{name}: volume",power:"Power",up:"Up",down:"Down",left:"Left",right:"Right",ok:"OK",back:"Back",menu:"Menu",source:"Source",mute:"Mute",vol_up:"Volume up",vol_down:"Volume down",ch_up:"Channel up",ch_down:"Channel down",play:"Play",pause:"Pause",rewind:"Rewind",fast_forward:"Fast forward",homeKey:"Home",ch:"CH",vol:"VOL",more:"More keys",holdHint:"Hold for a long press",assist:"Assistant",settings:"Settings",info:"Info",guide:"Guide",captions:"Captions",search:"Search",all_apps:"All apps",audio_track:"Audio track",last_channel:"Last channel",teletext:"Teletext",red:"Red",green:"Green",yellow:"Yellow",blue:"Blue",digits:"Numbers",textTitle:"Type text",textHint:"Into the field open on the TV (e.g. search)",textSend:"Send",anyKey:"Any key",anyKeyHint:"Search by name, code or meaning (e.g. HDMI, 130, record), or type it. Hold: long press",anyKeyUnknown:"No such key (name or code)",anyKeySend:"Press",channelTitle:"Channel",channelSend:"Go",openTitle:"App or link",openHint:"Package name (com.disney.disneyplus) or link (https://…)",openSend:"Open",ownApps:"Own apps",editApps:"Edit",appName:"Name",appId:"Package name or link",appIcon:"Icon (picture link, optional)",appIconHint:"A picture link starting with https://",addApp:"Add",save:"Save",cancel:"Cancel",removeApp:"Remove {name}",noOwnApps:"No own apps yet. An admin can add them by package name or link."}}),Xi=[{id:"youtube",name:"YouTube",color:"#ff3b30"},{id:"netflix",name:"Netflix",color:"#e50914"},{id:"plex",name:"Plex",color:"#e5a00d"},{id:"spotify",name:"Spotify",color:"#1db954"}],Qi=(e,t)=>t(e==="home"?"homeKey":e);function Rn(e,t){return t==="power"?!e.readOnly&&!(e.pending&&!e.interactivePending)&&e.device.problem!=="not_paired":_e(e)&&e.device.on===!0}function Ge(e,t,s){e.send({action:"capability",params:{channel:1,capability:"media",instance:1,action:t,args:s}})}function Nt(e,t,s=!1){const r=f.useRef(null),a=f.useRef(!1),i=()=>{r.current!==null&&(window.clearTimeout(r.current),r.current=null),a.current&&(a.current=!1,Ge(e,"press",{key:t,direction:"end_long"}))};return{onPointerDown:()=>{a.current=!1,r.current=window.setTimeout(()=>{a.current=!0,r.current=null,Ge(e,"press",{key:t,direction:"start_long"})},500)},onPointerUp:i,onPointerLeave:i,onClick:()=>{(r.current!==null||!a.current)&&(r.current!==null&&(window.clearTimeout(r.current),r.current=null),s?Ge(e,"press",{key:t}):e.send({action:"key",params:{key:t}}))}}}function pe({view:e,keyId:t,children:s,size:r=44,color:a,round:i=!0,label:o}){const l=j(Te),c=o??Qi(t,l);return n.jsx(be,{title:c,children:n.jsx("span",{style:{display:"inline-grid"},children:n.jsx(ve,{"aria-label":l("keyLabel",{name:e.device.name,key:c}),disabled:!Rn(e,t),color:a??"default",...Nt(e,t),sx:{width:r,height:r,borderRadius:i?"50%":2,bgcolor:"action.hover","&:hover":{bgcolor:"action.selected"},transition:"transform 80ms","&:active":{transform:"scale(0.92)"}},children:s})})})}function Zi({view:e}){const t=j(Te),s=_e(e)&&e.device.on===!0;return n.jsx(b,{component:"section","aria-label":t("apps"),sx:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))",gap:1.5},children:Xi.map(r=>{const a=e.device.app===r.name&&e.online&&e.device.on;return n.jsxs(yt,{disabled:!s,"aria-label":t("open",{app:r.name}),onClick:()=>e.send({action:"launch",params:{app:r.id}}),sx:{height:64,borderRadius:2,justifyContent:"flex-start",px:2,gap:1.25,border:1,borderColor:a?r.color:"divider",bgcolor:a?Q(r.color,.12):"background.paper",opacity:s?1:.5,transition:"all 150ms","&:hover":{borderColor:r.color,bgcolor:Q(r.color,.08)}},children:[n.jsx(b,{"aria-hidden":!0,sx:{width:28,height:28,borderRadius:1.5,bgcolor:r.color,display:"grid",placeItems:"center"},children:n.jsx(sn,{sx:{color:"common.white",fontSize:18}})}),n.jsx(h,{variant:"body2",fontWeight:600,children:r.name})]},r.id)})})}function ds({view:e,up:t,down:s,label:r,upIcon:a,downIcon:i}){return n.jsxs(v,{alignItems:"center",sx:{borderRadius:999,bgcolor:"action.hover",py:.5,width:52},children:[n.jsx(pe,{view:e,keyId:t,size:44,children:a}),n.jsx(h,{variant:"caption",color:"text.secondary",sx:{fontWeight:700,letterSpacing:1,my:.5},children:r}),n.jsx(pe,{view:e,keyId:s,size:44,children:i})]})}function el({view:e}){const t=j(Te),s=(r,a,i)=>n.jsx(b,{sx:{gridArea:i,display:"grid",placeItems:"center"},children:n.jsx(pe,{view:e,keyId:r,size:48,children:a})});return n.jsxs(b,{component:"section","aria-label":t("remote"),sx:r=>({width:"100%",maxWidth:280,mx:"auto",p:3,borderRadius:"40px",border:1,borderColor:"divider",background:`linear-gradient(180deg, ${r.palette.background.paper}, ${Q(r.palette.text.primary,.03)})`,boxShadow:`0 24px 48px -28px ${Q(r.palette.common.black,.45)}`,display:"flex",flexDirection:"column",alignItems:"center",gap:2.5}),children:[n.jsxs(v,{direction:"row",justifyContent:"space-between",sx:{width:"100%"},children:[n.jsx(pe,{view:e,keyId:"power",color:"error",children:n.jsx(wt,{})}),n.jsx(pe,{view:e,keyId:"source",children:n.jsx(Ki,{})})]}),n.jsxs(b,{sx:{width:200,height:200,borderRadius:"50%",bgcolor:"action.hover",display:"grid",p:.5,gridTemplateAreas:'". up ." "left ok right" ". down ."',gridTemplateColumns:"1fr 1.2fr 1fr",gridTemplateRows:"1fr 1.2fr 1fr"},children:[s("up",n.jsx(cs,{}),"up"),s("left",n.jsx(Gi,{}),"left"),n.jsx(b,{sx:{gridArea:"ok",display:"grid",placeItems:"center"},children:n.jsx(yt,{"aria-label":t("keyLabel",{name:e.device.name,key:t("ok")}),disabled:!Rn(e,"ok"),onClick:()=>e.send({action:"key",params:{key:"ok"}}),sx:{width:76,height:76,borderRadius:"50%",bgcolor:"primary.main",color:"primary.contrastText",fontWeight:700,fontSize:18,boxShadow:2,opacity:Rn(e,"ok")?1:.4,transition:"transform 80ms","&:active":{transform:"scale(0.94)"}},children:t("ok")})}),s("right",n.jsx(qi,{}),"right"),s("down",n.jsx(ls,{}),"down")]}),n.jsxs(v,{direction:"row",spacing:2,children:[n.jsx(pe,{view:e,keyId:"back",children:n.jsx(Os,{})}),n.jsx(pe,{view:e,keyId:"home",children:n.jsx($i,{})}),n.jsx(pe,{view:e,keyId:"menu",children:n.jsx(Ha,{})})]}),n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",sx:{width:"100%",px:1},children:[n.jsx(ds,{view:e,up:"vol_up",down:"vol_down",label:t("vol"),upIcon:n.jsx(qs,{}),downIcon:n.jsx(Ys,{})}),n.jsx(pe,{view:e,keyId:"mute",children:n.jsx(jt,{})}),n.jsx(ds,{view:e,up:"ch_up",down:"ch_down",label:t("ch"),upIcon:n.jsx(cs,{}),downIcon:n.jsx(ls,{})})]}),n.jsxs(v,{direction:"row",spacing:1,children:[n.jsx(pe,{view:e,keyId:"rewind",size:40,children:n.jsx(Bi,{fontSize:"small"})}),n.jsx(pe,{view:e,keyId:"play",size:40,children:n.jsx(sn,{fontSize:"small"})}),n.jsx(pe,{view:e,keyId:"pause",size:40,children:n.jsx(Rs,{fontSize:"small"})}),n.jsx(pe,{view:e,keyId:"fast_forward",size:40,children:n.jsx(Ui,{fontSize:"small"})})]})]})}const nl=Oe({kindLabel:{hu:Te.hu.kind,en:Te.en.kind},icon:(e,t)=>t&&e.on?n.jsx(Yi,{color:"warning"}):n.jsx(Ji,{color:"disabled"}),isActive:e=>e.on===!0,defaultSize:"medium",...Un(),analytics:{stats:[{key:"on_seconds_total",label:{hu:"Bekapcsolt idő",en:"Time on"},unit:"duration"},{key:"switch_ons",label:{hu:"Bekapcsolások",en:"Times switched on"},unit:"count"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},unit:"percent"}],charts:[{key:"on_seconds",label:{hu:"Bekapcsolt idő",en:"Time on"},type:"bar",unit:"duration",color:"orange"}]},hardware:{protocols:["android_tv_remote","ir","cec","ir_cec"],title:{hu:"Hogyan vezérli a vezérlő?",en:"How does the controller control it?"},paragraphs:[{hu:"Nem kell hozzá semmilyen eszköz vagy alkalmazás: a vezérlő a helyi hálózaton ugyanazon a módon beszél a TV-vel, mint a telefonos Google TV-távirányító. Egyszer kell párosítani (a TV egy kódot mutat), utána a TV megbízik ebben a vezérlőben.",en:"No extra device or app is needed: the controller talks to the TV on the home network the same way the Google TV remote on a phone does. It is paired once (the TV shows a code); from then on the TV trusts this controller."},{hu:"A TV maga jelenti, hogy be van-e kapcsolva, mekkora a hangerő és melyik alkalmazás fut, ezért az állapot mindig valós. Készenlétből a vezérlő a be/ki gombbal, mély készenlétből a TV beépített Cast-szolgáltatásán át ébreszti fel.",en:"The TV reports itself whether it is on, its volume and the app in front, so the state is always real. The controller wakes it from standby with the power key, from deep standby through the TV’s built-in Cast service."},{hu:"Ha a TV-t másik vezérlőnek adod át, a párosítás vele megy (titkosítva, a központon át): nem kell újra kódot beírni.",en:"When the TV is handed to another controller, its pairing goes with it (encrypted, through the central): no code is needed again."}]}});function tl(e){const t=j(Te);return n.jsxs(b,{sx:{display:"grid",gap:4,gridTemplateColumns:{xs:"1fr",md:"minmax(0, 1fr) 300px"},alignItems:"start"},children:[n.jsxs(b,{sx:{minWidth:0},children:[n.jsx(h,{variant:"overline",color:"text.secondary",children:t("apps")}),n.jsx(Zi,{view:e}),n.jsx(b,{sx:{mt:3},children:n.jsx(ll,{view:e})})]}),n.jsx(el,{view:e})]})}const sl=["assist","settings","info","guide","captions","search","all_apps","audio_track","last_channel","teletext"],rl=[["red","#e53935"],["green","#43a047"],["yellow","#fdd835"],["blue","#1e88e5"]];function at({view:e,keyId:t,label:s,color:r}){const a=j(Te),i=Nt(e,t);return n.jsx(U,{size:"small",variant:"outlined",disabled:!Rn(e,t),...i,"aria-label":a("keyLabel",{name:e.device.name,key:s}),sx:r?{borderColor:r,color:r,minWidth:64}:{minWidth:64},children:s})}function ot({label:e,hint:t,button:s,type:r="text",disabled:a,onSend:i}){const[o,l]=f.useState(""),c=()=>{o.trim()&&(i(o.trim()),l(""))};return n.jsxs(v,{direction:"row",gap:1,alignItems:"flex-start",children:[n.jsx(ne,{size:"small",fullWidth:!0,label:e,helperText:t,type:r,value:o,disabled:a,onChange:d=>l(d.target.value),onKeyDown:d=>{d.key==="Enter"&&c()}}),n.jsx(U,{variant:"contained",disabled:a||!o.trim(),onClick:c,sx:{mt:.25},children:s})]})}function al({view:e}){const t=j(Te),s=e.device.custom_apps??[],r=_e(e)&&e.device.on===!0,[a,i]=f.useState(null),[o,l]=f.useState(""),[c,d]=f.useState(""),[u,p]=f.useState(""),y=!u.trim()||/^https:\/\/\S+$/.test(u.trim()),m=g=>g.icon?n.jsx(bo,{src:g.icon,alt:""}):void 0;return n.jsxs(v,{gap:1,children:[n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",children:[n.jsx(h,{variant:"overline",color:"text.secondary",children:t("ownApps")}),e.setCustomApps&&a===null&&n.jsx(U,{size:"small",onClick:()=>i(s),children:t("editApps")})]}),a===null?s.length?n.jsx(v,{direction:"row",gap:1,flexWrap:"wrap",useFlexGap:!0,children:s.map(g=>n.jsx(ke,{label:g.name,avatar:m(g),disabled:!r,onClick:()=>Ge(e,"open",{app:g.app})},g.app))}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noOwnApps")}):n.jsxs(v,{gap:1,children:[n.jsx(v,{direction:"row",gap:1,flexWrap:"wrap",useFlexGap:!0,children:a.map(g=>n.jsx(ke,{label:g.name,avatar:m(g),onDelete:()=>i(a.filter(_=>_!==g)),deleteIcon:void 0,"aria-label":t("removeApp",{name:g.name})},g.app))}),n.jsxs(v,{direction:{xs:"column",sm:"row"},gap:1,children:[n.jsx(ne,{size:"small",label:t("appName"),value:c,onChange:g=>d(g.target.value)}),n.jsx(ne,{size:"small",label:t("appId"),value:o,onChange:g=>l(g.target.value),sx:{flex:1}}),n.jsx(ne,{size:"small",label:t("appIcon"),value:u,error:!y,helperText:y?void 0:t("appIconHint"),onChange:g=>p(g.target.value),sx:{flex:1}}),n.jsx(U,{disabled:!o.trim()||!c.trim()||!y,onClick:()=>{i([...a,{app:o.trim(),name:c.trim(),...u.trim()?{icon:u.trim()}:{}}]),l(""),d(""),p("")},children:t("addApp")})]}),n.jsxs(v,{direction:"row",gap:1,children:[n.jsx(U,{variant:"contained",onClick:()=>{e.setCustomApps(a).then(()=>i(null))},children:t("save")}),n.jsx(U,{onClick:()=>i(null),children:t("cancel")})]})]})]})}const Js=e=>e.trim().toLowerCase().replace(/^keycode_/,"").replace(/[\s-]+/g,"_");function ol(e){const t=Js(e);return t?/^\d+$/.test(t)?Dn.find(s=>s[1]===Number(t))??null:Dn.find(s=>s[0].toLowerCase()===t)??null:null}function il({view:e,disabled:t}){const s=j(Te),{language:r}=ze(),[a,i]=f.useState(""),[o,l]=f.useState(null),c=o&&o[0]===a?o:ol(a),d=Nt(e,c?`KEYCODE_${c[0]}`:"",!0),u=m=>r==="en"?m[3]:m[2],p=(m,g)=>{const _=Js(g),x=g.trim().toLowerCase();return _?m.filter(E=>E[0].toLowerCase().includes(_)||String(E[1]).startsWith(_)||u(E).toLowerCase().includes(x)):[...m]},y=!!a.trim()&&!c&&!p(Dn,a).length;return n.jsxs(v,{direction:"row",gap:1,alignItems:"flex-start",children:[n.jsx(Va,{freeSolo:!0,fullWidth:!0,size:"small",options:Dn,disabled:t,inputValue:a,onInputChange:(m,g)=>i(g),value:o,onChange:(m,g)=>l(typeof g=="string"?null:g),getOptionLabel:m=>typeof m=="string"?m:m[0],filterOptions:(m,{inputValue:g})=>p(m,g),renderOption:({key:m,...g},_)=>n.jsxs(b,{component:"li",...g,sx:{display:"flex",gap:1.5,alignItems:"baseline !important"},children:[n.jsx(h,{component:"span",sx:{fontFamily:"monospace",fontWeight:600,fontSize:14},children:_[0]}),n.jsx(h,{component:"span",variant:"caption",color:"text.secondary",sx:{fontVariantNumeric:"tabular-nums"},children:_[1]}),n.jsx(h,{component:"span",variant:"caption",color:"text.secondary",sx:{ml:"auto",textAlign:"right"},children:u(_)})]},m),renderInput:m=>n.jsx(ne,{...m,label:s("anyKey"),error:y,helperText:y?s("anyKeyUnknown"):c?`${c[0]} · ${c[1]} · ${u(c)}`:s("anyKeyHint")})}),n.jsx(U,{variant:"contained",disabled:t||!c,sx:{mt:.25,whiteSpace:"nowrap"},...d,children:s("anyKeySend")})]})}function ll({view:e}){const t=j(Te),s=_e(e)&&e.device.on===!0;return n.jsxs(v,{gap:2.5,component:"section","aria-label":t("more"),children:[n.jsxs(b,{children:[n.jsx(h,{variant:"overline",color:"text.secondary",children:t("more")}),n.jsx(h,{variant:"caption",color:"text.secondary",display:"block",mb:1,children:t("holdHint")}),n.jsxs(v,{direction:"row",gap:1,flexWrap:"wrap",useFlexGap:!0,children:[sl.map(r=>n.jsx(at,{view:e,keyId:r,label:t(r)},r)),rl.map(([r,a])=>n.jsx(at,{view:e,keyId:r,label:t(r),color:a},r))]})]}),n.jsxs(b,{children:[n.jsx(h,{variant:"overline",color:"text.secondary",children:t("digits")}),n.jsx(v,{direction:"row",gap:1,flexWrap:"wrap",useFlexGap:!0,children:Array.from({length:10},(r,a)=>n.jsx(at,{view:e,keyId:`num_${a}`,label:String(a)},a))})]}),n.jsx(il,{view:e,disabled:!s}),n.jsx(ot,{label:t("textTitle"),hint:t("textHint"),button:t("textSend"),disabled:!s,onSend:r=>Ge(e,"text",{text:r})}),n.jsx(ot,{label:t("channelTitle"),button:t("channelSend"),type:"number",disabled:!s,onSend:r=>Ge(e,"channel",{number:Math.max(1,Math.min(9999,Math.round(Number(r))))})}),n.jsx(ot,{label:t("openTitle"),hint:t("openHint"),button:t("openSend"),disabled:!s,onSend:r=>Ge(e,"open",{app:r})}),n.jsx(al,{view:e})]})}Fa("android-tv-remote",tl);const Xs=z(n.jsx("path",{d:"M9 21c0 .5.4 1 1 1h4c.6 0 1-.5 1-1v-1H9zm3-19C8.1 2 5 5.1 5 9c0 2.4 1.2 4.5 3 5.7V17c0 .5.4 1 1 1h6c.6 0 1-.5 1-1v-2.3c1.8-1.3 3-3.4 3-5.7 0-3.9-3.1-7-7-7"}),"Lightbulb"),Qs=z(n.jsx("path",{d:"M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7m2.85 11.1-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1"}),"LightbulbOutlined"),us=ye({hu:{kind:"Lámpa",on:"BE",off:"KI",color:"Szín",pick:"{name}: {color}",effects:"Animációk",effectsHint:"A szalag maga futtatja őket: nem kell hozzá állandó kapcsolat. Egy szín választása leállítja.",speed:"Sebesség",slow:"lassú",fast:"gyors",running:"fut: {effect}",state:"Állapot",brightness:"Fényerő",availability:"Elérhetőség",online:"Hatótávon belül",offline:"Nincs hatótávon belül",connection:"Kapcsolat",connectionValue:"Bluetooth LE, a vezérlő gépéről"},en:{kind:"Light",on:"ON",off:"OFF",color:"Colour",pick:"{name}: {color}",effects:"Animations",effectsHint:"The strip runs them by itself: no lasting connection needed. Picking a colour stops one.",speed:"Speed",slow:"slow",fast:"fast",running:"running: {effect}",state:"State",brightness:"Brightness",availability:"Availability",online:"In range",offline:"Out of range",connection:"Connection",connectionValue:"Bluetooth LE, from the controller machine"}}),cl=Oe({kindLabel:{hu:us.hu.kind,en:us.en.kind},icon:(e,t)=>t&&e.on?n.jsx(Xs,{sx:{color:e.effect?"warning.main":e.color??"warning.main"}}):n.jsx(Qs,{color:"disabled"}),isActive:e=>e.on===!0,defaultSize:"medium",...Un(),analytics:{stats:[{key:"on_seconds_total",label:{hu:"Bekapcsolt idő",en:"Time on"},unit:"duration"},{key:"switch_ons",label:{hu:"Bekapcsolások",en:"Times switched on"},unit:"count"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},unit:"percent"},{key:"outages",label:{hu:"Kiesések",en:"Outages"},unit:"count",hideWhen:0}],charts:[{key:"on_seconds",label:{hu:"Bekapcsolt idő",en:"Time on"},type:"bar",unit:"duration",color:"orange"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},type:"line",unit:"percent",color:"teal",yMin:0,yMax:100,hideWhenAll:100}]},hardware:{protocols:["bluetooth_le"],title:{hu:"Hogyan vezérli a vezérlő?",en:"How does the controller control it?"},paragraphs:[{hu:"A Triones-vezérlő (a HappyLighting alkalmazás eszköze) Bluetooth LE-n, párosítás és kulcs nélkül vezérelhető. A vezérlőgépnek a szalag közelében kell lennie (néhány méter, falon át kevesebb). Az animációkat a szalag maga futtatja, egyetlen paranccsal indulnak. Egyszerre csak egy eszköz kapcsolódhat hozzá: amíg a vezérlő kapcsolata nyitva van (az utolsó parancs után 10 másodpercig), a telefonos alkalmazás nem éri el.",en:"The Triones controller (the HappyLighting app’s device) is controlled over Bluetooth LE, with no pairing or key. The controller machine has to be near the strip (a few metres, less through walls). The strip runs the animations itself; one command starts them. Only one device can connect at a time: while the controller’s connection is open (10 seconds after the last command), the phone app cannot reach it."}]}}),dl=z([n.jsx("path",{d:"M21 14c0-.55-.45-1-1-1h-2v2h2c.55 0 1-.45 1-1m-1 3h-2v2h2c.55 0 1-.45 1-1s-.45-1-1-1m-8-3h-2v4h2c0 1.1.9 2 2 2h3v-8h-3c-1.1 0-2 .9-2 2"},"0"),n.jsx("path",{d:"M5 13c0-1.1.9-2 2-2h1.5c1.93 0 3.5-1.57 3.5-3.5S10.43 4 8.5 4H5c-.55 0-1 .45-1 1s.45 1 1 1h3.5c.83 0 1.5.67 1.5 1.5S9.33 9 8.5 9H7c-2.21 0-4 1.79-4 4s1.79 4 4 4h2v-2H7c-1.1 0-2-.9-2-2"},"1")],"ElectricalServices"),ul=z([n.jsx("path",{d:"M21 14c0-.55-.45-1-1-1h-2v2h2c.55 0 1-.45 1-1m-1 3h-2v2h2c.55 0 1-.45 1-1s-.45-1-1-1m-8-3h-2v4h2c0 1.1.9 2 2 2h3v-8h-3c-1.1 0-2 .9-2 2"},"0"),n.jsx("path",{d:"M5 13c0-1.1.9-2 2-2h1.5c1.93 0 3.5-1.57 3.5-3.5S10.43 4 8.5 4H5c-.55 0-1 .45-1 1s.45 1 1 1h3.5c.83 0 1.5.67 1.5 1.5S9.33 9 8.5 9H7c-2.21 0-4 1.79-4 4s1.79 4 4 4h2v-2H7c-1.1 0-2-.9-2-2"},"1")],"ElectricalServicesOutlined"),Pe=ye({hu:{kind:"Kapcsolók",relay:"{n}. relé",onCount:"{on}/{all} bekapcsolva",total:"Összesen {power}",allOff:"Mind kikapcsolva",noRelays:"Nincs kapcsoló a jelentésben",more:"+{n} további a teljes nézetben",pendingShort:"folyamatban"},en:{kind:"Switches",relay:"Relay {n}",onCount:"{on}/{all} on",total:"Total {power}",allOff:"All off",noRelays:"No switches reported",more:"+{n} more in the full view",pendingShort:"in progress"}}),dt=e=>e.capabilities.find(t=>t.type==="switch"),pl=e=>e.capabilities.find(t=>t.type==="power_meter");function Bn(e){const t=j(Pe),[s,r]=f.useState({});f.useEffect(()=>{e.pending||r({})},[e.pending]);const a=we(e.device),i={...a,online:e.online,channels:a.channels.map(c=>({...c,capabilities:c.capabilities.map(d=>d.type==="switch"&&c.index in s?{...d,state:{...d.state,on:s[c.index]}}:d)}))},o=i.channels.filter(c=>dt(c)).map(c=>({index:c.index,name:c.name??t("relay",{n:c.index}),on:dt(c).state.on,meter:pl(c),asked:c.index in s,viewOnly:c.access==="view"}));return{model:i,relays:o,setRelay:(c,d)=>{r(u=>({...u,[c]:d})),e.send({action:"capability",params:{channel:c,capability:"switch",instance:1,set:{on:d}}})},enabled:_e(e)}}function Pn(e){var s;const t=(s=e.meter)==null?void 0:s.state.power;return typeof t=="number"?t:null}function At(e){return`${e.toLocaleString(Ls(),{maximumFractionDigits:e>=100?0:1})} W`}function $n({props:e,relays:t}){const s=j(Pe),r=j(Ue),a=t.filter(d=>d.on===!0).length,i=t.some(d=>d.on===!0||d.on===!1),o=t.map(Pn).filter(d=>d!==null),l=i?t.length===1?r(a?"on":"off"):a?s("onCount",{on:a,all:t.length}):s("allOff"):r("noData"),c=e.online?[e.pending?r("pendingState",{state:l}):l,o.length?At(o.reduce((d,u)=>d+u,0)):null].filter(Boolean).join(" · "):i?r("lastState",{state:l}):r("noData");return n.jsx(h,{variant:"caption",color:e.pending&&e.online?"warning.main":"text.secondary",noWrap:!0,children:c})}function ut({relay:e,disabled:t,onSet:s,size:r="small"}){const a=j(Ue);return n.jsx(Wn,{size:r,checked:e.on===!0,disabled:t||e.on===null||e.on===void 0,inputProps:{"aria-label":a("switchLabel",{name:e.name})},onChange:(i,o)=>s(o)})}function ml(e){const t=j(Pe),{relays:s,setRelay:r,enabled:a}=Bn(e);if(!s.length)return n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noRelays")});if(s.length===1){const[o]=s;return n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx($n,{props:e,relays:s}),n.jsx(ut,{relay:o,disabled:!a||o.viewOnly,onSet:l=>r(o.index,l)})]})}const i=s.slice(0,2);return n.jsxs(v,{gap:0,children:[i.map(o=>n.jsxs(v,{direction:"row",alignItems:"center",gap:.5,"data-channel":o.index,children:[n.jsx(h,{variant:"body2",noWrap:!0,sx:{flex:1,minWidth:0},title:o.name,children:o.name}),e.online&&Pn(o)!==null&&n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,sx:{fontVariantNumeric:"tabular-nums"},children:At(Pn(o))}),n.jsx(ut,{relay:o,disabled:!a||o.viewOnly,onSet:l=>r(o.index,l)})]},o.index)),s.length>i.length&&n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,children:t("more",{n:s.length-i.length})})]})}function hl(e){const t=j(Pe),{relays:s,setRelay:r,enabled:a}=Bn(e);return s.length?n.jsxs(v,{gap:1,children:[n.jsx($n,{props:e,relays:s}),n.jsx(b,{sx:{display:"grid",gridTemplateColumns:`repeat(${Math.min(s.length,2)}, minmax(0, 1fr))`,gap:1},children:s.map(i=>n.jsx(Zs,{relay:i,online:e.online,enabled:a,onSet:o=>r(i.index,o)},i.index))})]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noRelays")})}function Zs({relay:e,online:t,enabled:s,onSet:r,readings:a=!1}){const i=j(Pe),o=j(En),l=Pn(e),c=e.on===!0&&t,d=l!==null?At(l):e.on===!0?o("on"):e.on===!1?o("off"):o("unknown"),u=a&&e.meter?Wa(e.meter).filter(p=>p.name!=="power"&&e.meter.state[p.name]!==void 0&&e.meter.state[p.name]!==null):[];return n.jsxs(b,{"data-channel":e.index,sx:{px:1,py:.5,borderRadius:1.5,border:1,borderColor:c?"warning.light":"divider",bgcolor:c?"action.hover":"transparent",minWidth:0},children:[n.jsxs(v,{direction:"row",alignItems:"center",gap:.75,children:[n.jsx(h,{variant:"body2",fontWeight:600,noWrap:!0,sx:{flex:1,minWidth:0},title:e.name,children:e.name}),n.jsx(h,{variant:a?"body1":"body2",fontWeight:a?600:400,noWrap:!0,sx:{fontVariantNumeric:"tabular-nums"},color:e.asked?"warning.main":t?a?"text.primary":"text.secondary":"text.disabled",children:e.asked&&!a?i("pendingShort"):d}),n.jsx(ut,{relay:e,disabled:!s||e.viewOnly,onSet:r})]}),u.length>0&&n.jsx(b,{sx:{display:"grid",gridTemplateColumns:`repeat(${u.length}, minmax(0, 1fr))`,gap:.5},children:u.map(p=>n.jsx(be,{title:o(`prop.${p.name}`),children:n.jsxs(b,{sx:{minWidth:0},children:[n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,component:"div",lineHeight:1.3,children:o(`prop.${p.name}`)}),n.jsx(h,{variant:"body2",noWrap:!0,sx:{fontVariantNumeric:"tabular-nums"},children:Ps(p,e.meter.state[p.name],o)})]})},p.name))}),a&&e.asked&&n.jsx(h,{variant:"caption",color:"warning.main",children:i("pendingShort")})]})}function fl(e){const t=j(Pe),{relays:s,setRelay:r,enabled:a}=Bn(e);return s.length?n.jsxs(v,{gap:1,children:[n.jsx($n,{props:e,relays:s}),n.jsx(v,{gap:1,children:s.map(i=>n.jsx(Zs,{relay:i,online:e.online,enabled:a,readings:!0,onSet:o=>r(i.index,o)},i.index))})]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noRelays")})}function er(e){const{model:t,relays:s,setRelay:r,enabled:a}=Bn(e),{language:i}=ze();return n.jsxs(v,{gap:2.5,children:[n.jsx(b,{sx:{px:.5},children:n.jsx($n,{props:e,relays:s})}),n.jsx(Et,{device:t,size:"full",disabled:!a,valueLabels:Hn(e.device.driver,i),onSet:(o,l)=>{o.capability==="switch"&&typeof l.on=="boolean"&&Object.keys(l).length===1?r(o.channel,l.on):e.send({action:"capability",params:{channel:o.channel,capability:o.capability,instance:o.instance??1,set:l}})},onAction:(o,l,c)=>e.send({action:"capability",params:{channel:o.channel,capability:o.capability,instance:o.instance??1,action:l,args:c}})})]})}er.panels=!0;function ps(e){return we(e).channels.some(t=>{var s;return((s=dt(t))==null?void 0:s.state.on)===!0})}const gl=Oe({kindLabel:{hu:Pe.hu.kind,en:Pe.en.kind},icon:(e,t)=>t&&ps(e)?n.jsx(dl,{color:"warning"}):n.jsx(ul,{color:"disabled"}),isActive:ps,defaultSize:"small",widgets:{small:ml,medium:hl,large:fl},FullView:er,analytics:{stats:[{key:"on_seconds_total",label:{hu:"Bekapcsolt idő",en:"Time on"},unit:"duration"},{key:"switch_ons",label:{hu:"Bekapcsolások",en:"Times switched on"},unit:"count"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},unit:"percent"},{key:"outages",label:{hu:"Kiesések",en:"Outages"},unit:"count",hideWhen:0}],charts:[{key:"on_seconds",label:{hu:"Bekapcsolt idő",en:"Time on"},type:"bar",unit:"duration",color:"orange"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},type:"line",unit:"percent",color:"teal",yMin:0,yMax:100,hideWhenAll:100}]},hardware:{protocols:["shelly_local"],title:{hu:"Hogyan vezérli a vezérlő?",en:"How does the controller control it?"},paragraphs:[{hu:"A Shelly Gen2/Gen3 eszközök a helyi hálózaton, felhő nélkül vezérelhetők: a vezérlő a Shelly saját JSON-RPC felületén (HTTP) kérdezi le és kapcsolja őket. Minden relé külön csatorna, saját kapcsolóval; a mérős modellek (PM) relénként mérik a teljesítményt, a feszültséget, az áramot és a fogyasztást.",en:"Shelly Gen2/Gen3 devices are controlled on the home network, with no cloud: the controller reads and switches them through the Shelly’s own JSON-RPC interface (HTTP). Each relay is its own channel with its own switch; the metering models (PM) measure power, voltage, current and energy per relay."}]}}),vl=z(n.jsx("path",{d:"M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4M13 18h-2v-2h2zm0-4h-2V9h2z"}),"BatteryAlert"),Ct=z(n.jsx("path",{d:"M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8c-1.21.91-2 2.37-2 4 0 2.76 2.24 5 5 5s5-2.24 5-5c0-1.63-.79-3.09-2-4m-4-8c0-.55.45-1 1-1s1 .45 1 1h-1v1h1v2h-1v1h1v2h-2z"}),"ThermostatOutlined"),nr=z(n.jsx("path",{d:"M19 19V5c0-1.1-.9-2-2-2H7c-1.1 0-2 .9-2 2v14H3v2h18v-2zm-2 0H7V5h10zm-4-8h2v2h-2z"}),"DoorFrontOutlined"),an=ye({hu:{kind:"Időjárás-állomás",outdoor:"Kültér",indoor:"Beltér",noData:"Nincs mérés",readOnly:"csak olvasható",lastReading:"Utolsó mérés",leak:"Szivárgás!",dry:"Száraz",low:"Gyenge",ok:"Rendben",open:"Nyitva",closed:"Zárva",motion:"Mozgás",still:"Nincs mozgás",smoke:"Füst!",gas:"Gáz!",clear:"Rendben",lowBatteries:"Gyenge elem: {names}",channel:"{n}. érzékelő"},en:{kind:"Weather station",outdoor:"Outdoor",indoor:"Indoor",noData:"No reading",readOnly:"read only",lastReading:"Last reading",leak:"Leak!",dry:"Dry",low:"Low",ok:"OK",open:"Open",closed:"Closed",motion:"Motion",still:"No motion",smoke:"Smoke!",gas:"Gas!",clear:"Clear",lowBatteries:"Battery low: {names}",channel:"Sensor {n}"}});function Sn(e){const t=we(e).channels,s=l=>new Map(((l==null?void 0:l.capabilities)??[]).map(c=>[c.type,c])),r=t.find(l=>l.label==="outdoor")??t[0],a=t.find(l=>l.label==="indoor"),i=((r==null?void 0:r.capabilities)??[]).filter(l=>(l.category??"main")==="main"),o=s(r).get("sensor:temperature")??i[0];return{channels:t,outdoor:s(r),indoor:s(a),primary:o,others:i.filter(l=>l!==o)}}function Kn(){const e=j(En),t=j(an);return s=>{if(!s)return"–";if(s.type==="sensor:leak")return s.state.value===!0?t("leak"):s.state.value===!1?t("dry"):"–";if(s.type==="sensor:battery_low")return s.state.value===!0?t("low"):s.state.value===!1?t("ok"):"–";const a={"sensor:contact":["open","closed"],"sensor:motion":["motion","still"],"sensor:smoke":["smoke","clear"],"sensor:gas":["gas","clear"]}[s.type];if(a)return s.state.value===!0?t(a[0]):s.state.value===!1?t(a[1]):"–";const i=Ms(s,"value");return i?Ps(i,s.state.value,e):String(s.state.value??"–")}}function gn({item:e,big:t=!1}){const s=j(En),r=Kn();return e?n.jsxs(b,{sx:{minWidth:0},children:[n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,component:"div",children:An(s,e.type)}),n.jsx(h,{variant:t?"h4":"body1",noWrap:!0,sx:{fontVariantNumeric:"tabular-nums",lineHeight:t?1.1:1.4},children:r(e)})]}):null}function yl({device:e}){const t=j(an),s=Kn(),{outdoor:r,primary:a}=Sn(e);return a?n.jsxs(v,{direction:"row",alignItems:"baseline",gap:1,children:[n.jsx(h,{variant:"h5",sx:{fontVariantNumeric:"tabular-nums"},children:s(a)}),a.type==="sensor:temperature"&&r.get("sensor:humidity")&&n.jsx(h,{variant:"body2",color:"text.secondary",children:s(r.get("sensor:humidity"))})]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noData")})}function _l({device:e}){const{outdoor:t,primary:s,others:r}=Sn(e),a=(s==null?void 0:s.type)==="sensor:temperature"&&(t.get("sensor:wind_speed")||t.get("sensor:rainfall"))?["sensor:humidity","sensor:wind_speed","sensor:rainfall"].map(i=>t.get(i)):r.slice(0,3);return n.jsxs(v,{direction:"row",alignItems:"flex-end",gap:2,children:[n.jsx(gn,{item:s,big:!0}),n.jsx(b,{sx:{flex:1,display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:1},children:a.map((i,o)=>n.jsx(gn,{item:i},(i==null?void 0:i.type)??o))})]})}const ms=["sensor:humidity","sensor:pressure","sensor:wind_speed","sensor:wind_direction","sensor:rainfall","sensor:precipitation"];function bl({device:e}){const t=j(an),s=Kn(),r=tr(e),{outdoor:a,indoor:i,channels:o,primary:l,others:c}=Sn(e),d=kl(o,r),u=(l==null?void 0:l.type)==="sensor:temperature"&&ms.some(p=>p!=="sensor:humidity"&&a.get(p));return n.jsxs(v,{gap:1.25,children:[n.jsxs(v,{direction:"row",justifyContent:"space-between",alignItems:"flex-start",gap:1,children:[n.jsx(gn,{item:l,big:!0}),d.length>0&&n.jsx(be,{title:t("lowBatteries",{names:d.join(", ")}),children:n.jsx(vl,{color:"warning",role:"img","aria-label":t("lowBatteries",{names:d.join(", ")}),"data-testid":"low-battery"})})]}),n.jsx(b,{sx:{display:"grid",gridTemplateColumns:"repeat(3, minmax(0, 1fr))",gap:1},children:u?ms.map(p=>n.jsx(gn,{item:a.get(p)},p)):c.map((p,y)=>n.jsx(gn,{item:p},p.type+y))}),i.size>0&&n.jsxs(h,{variant:"body2",color:"text.secondary",noWrap:!0,children:[t("indoor"),": ",n.jsx(b,{component:"span",sx:{color:"text.primary",fontVariantNumeric:"tabular-nums"},children:[i.get("sensor:temperature"),i.get("sensor:humidity")].filter(Boolean).map(s).join(" · ")})]})]})}function tr(e){const t=j(an);return s=>s.name??$a(e.driver,s.label)??(s.label==="outdoor"?t("outdoor"):s.label==="indoor"?t("indoor"):t("channel",{n:s.index}))}function kl(e,t){return e.filter(s=>s.capabilities.some(r=>r.type==="sensor:battery_low"&&r.state.value===!0||r.type==="sensor:battery"&&typeof r.state.value=="number"&&r.state.value<20)).map(t)}const xl=Un().FullView,wl=["sensor:smoke","sensor:gas","sensor:leak","sensor:contact","sensor:motion"],jl={"sensor:contact":nr,"sensor:motion":Tt,"sensor:smoke":In,"sensor:gas":In,"sensor:leak":zt,"sensor:temperature":Ct};function El({device:e,online:t}){const s=j(En),r=Kn(),a=tr(e),{channels:i,primary:o}=Sn(e),l=o&&wl.includes(o.type)?o:void 0,c=l?l.state.value===!0?["sensor:contact","sensor:motion"].includes(l.type)?"warning":"error":l.state.value===!1?"success":"neutral":"neutral",d=(o&&jl[o.type])??Ct,u=p=>p.map(y=>{var _,x;const m=Ms(y,"value"),g=((m==null?void 0:m.unit)??((_=y.options)==null?void 0:_.unit))==="%"&&y.type==="sensor:battery"&&typeof y.state.value=="number"?y.state.value:void 0;return n.jsx(Ka,{value:r(y),label:typeof((x=y.options)==null?void 0:x.label)=="string"?y.options.label:An(s,y.type),tone:t?Ga(y.type,y.state.value):"neutral",progress:g},`${y.type}#${y.instance??1}`)});return n.jsxs(v,{gap:2.5,sx:{opacity:t?1:.75},children:[o&&n.jsx(bn,{hero:!0,children:n.jsxs(v,{direction:"row",alignItems:"center",gap:2.5,children:[n.jsx(b,{"aria-hidden":!0,sx:p=>({width:{xs:64,sm:76},height:{xs:64,sm:76},borderRadius:"22px",display:"grid",placeItems:"center",flexShrink:0,color:c==="neutral"?"primary.main":`${c}.main`,bgcolor:oe(p,c==="neutral"?"primary":c,.14),boxShadow:c==="error"?`0 0 0 6px ${oe(p,"error",.12)}, 0 12px 36px -12px ${oe(p,"error",.8)}`:"none","& svg":{fontSize:{xs:32,sm:38}}}),children:n.jsx(d,{})}),n.jsxs(b,{sx:{minWidth:0},children:[n.jsx(h,{variant:"body2",color:"text.secondary",children:l?An(s,l.type):a(i[0])}),n.jsx(h,{variant:"h3",component:"p",sx:{fontWeight:700,letterSpacing:"-0.02em",fontVariantNumeric:"tabular-nums",fontSize:{xs:"2.1rem",sm:"2.75rem"},color:c==="neutral"?"text.primary":`${c}.main`},children:r(o)})]})]})}),n.jsx(b,{sx:{display:"grid",gap:2,alignItems:"start",gridTemplateColumns:{xs:"1fr",lg:i.length>2?"repeat(2, minmax(0, 1fr))":"1fr"}},children:i.map((p,y)=>{const m=p.capabilities.filter(g=>!(y===0&&g===o));return m.length?n.jsx(bn,{title:i.length>1?a(p):s("panelStatus"),sx:y===0&&i.length>2?{gridColumn:{lg:"1 / -1"}}:void 0,children:n.jsx(Ba,{min:130,children:u(m)})},p.index):null})})]})}function sr(e){return Ua(e.device)?n.jsx(xl,{...e}):n.jsx(El,{...e})}sr.panels=!0;const Sl=Oe({kindLabel:{hu:an.hu.kind,en:an.en.kind},icon:(e,t)=>{if(!t)return n.jsx(hi,{color:"disabled"});const{primary:s}=Sn(e),r=(s==null?void 0:s.state.value)===!0?"warning":"primary";switch(s==null?void 0:s.type){case"sensor:contact":return n.jsx(nr,{color:r});case"sensor:motion":return n.jsx(Tt,{color:r});case"sensor:smoke":case"sensor:gas":return n.jsx(In,{color:r});case"sensor:leak":return n.jsx(zt,{color:r});default:return n.jsx(Ct,{color:"primary"})}},defaultSize:"medium",widgets:{small:yl,medium:_l,large:bl},FullView:sr,analytics:{stats:[{key:"temperature_avg",label:{hu:"Átlaghőmérséklet",en:"Average temperature"},unit:"celsius"},{key:"temperature_min",label:{hu:"Legalacsonyabb",en:"Lowest"},unit:"celsius"},{key:"temperature_max",label:{hu:"Legmagasabb",en:"Highest"},unit:"celsius"},{key:"humidity_avg",label:{hu:"Átlagos páratartalom",en:"Average humidity"},unit:"percent"},{key:"wind_max",label:{hu:"Legerősebb szél",en:"Strongest wind"},unit:"kmh"},{key:"rain_total_mm",label:{hu:"Összes csapadék",en:"Total rainfall"},unit:"mm"}],charts:[{key:"temperature_avg",label:{hu:"Hőmérséklet (átlag, min–max sáv)",en:"Temperature (average, min–max band)"},type:"line",unit:"celsius",color:"orange",band:["temperature_min","temperature_max"]},{key:"rain_mm",label:{hu:"Csapadék",en:"Rainfall"},type:"bar",unit:"mm",color:"blue"},{key:"humidity_avg",label:{hu:"Páratartalom",en:"Humidity"},type:"line",unit:"percent",color:"blue",yMin:0,yMax:100},{key:"wind_avg",label:{hu:"Szél (átlag, max. lökés)",en:"Wind (average, max gust)"},type:"line",unit:"kmh",color:"teal",band:["wind_avg","wind_max"]},{key:"pressure_avg",label:{hu:"Légnyomás",en:"Pressure"},type:"line",unit:"hpa",color:"teal"}]},hardware:{protocols:["ecowitt_local"],title:{hu:"Hogyan olvassa a vezérlő?",en:"How does the controller read it?"},paragraphs:[{hu:"Az Ecowitt átjáró (GW1100, GW1200, GW2000, GW3000) a helyi hálózaton, HTTP-n adja a hozzá párosított érzékelők méréseit, felhő nélkül. A vezérlő néhány másodpercenként lekérdezi, és a mértékegységeket egységesen (°C, hPa, km/h, mm) mutatja, bárhogy is van beállítva az átjáró. Az előzményeket a vezérlő tárolja.",en:"The Ecowitt gateway (GW1100, GW1200, GW2000, GW3000) gives its paired sensors’ readings on the home network over HTTP, with no cloud. The controller asks it every few seconds and shows the units the same way (°C, hPa, km/h, mm) whatever the gateway is set to. The history is kept by the controller."}]}}),Tl=z(n.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5m0-5.5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1"}),"Album"),zl=z(n.jsx("path",{d:"M1 18v3h3c0-1.66-1.34-3-3-3m0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7m18-7H5v1.63c3.96 1.28 7.09 4.41 8.37 8.37H19zM1 10v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11m20-7H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2"}),"CastConnected"),Nl=z(n.jsx("path",{d:"M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 1.99 2 1.99L17 22c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m-5 2c1.1 0 2 .9 2 2s-.9 2-2 2c-1.11 0-2-.9-2-2s.89-2 2-2m0 16c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5m0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3"}),"Speaker"),Al=z([n.jsx("path",{d:"M18.2 1H9.8C8.81 1 8 1.81 8 2.8v14.4c0 .99.81 1.79 1.8 1.79l8.4.01c.99 0 1.8-.81 1.8-1.8V2.8c0-.99-.81-1.8-1.8-1.8M14 3c1.1 0 2 .89 2 2s-.9 2-2 2-2-.89-2-2 .9-2 2-2m0 13.5c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4"},"0"),n.jsx("circle",{cx:"14",cy:"12.5",r:"2.5"},"1"),n.jsx("path",{d:"M6 5H4v16c0 1.1.89 2 2 2h10v-2H6z"},"2")],"SpeakerGroup"),ie=ye({hu:{kind:"Médialejátszó",group:"Hangszórócsoport",idle:"Csend",nothing:"Nem szól semmi",paused:"Szünetel",buffering:"Töltés…",play:"Lejátszás",pause:"Szünet",stop:"Leállítás",next:"Következő",previous:"Előző",mute:"Némítás",unmute:"Hang vissza",volume:"{name}: hangerő",members:"Hangszórók",member:"{n}. hangszóró",noData:"Nincs adat",offline:"Nem érhető el",position:"{at} / {length}",live:"Élő adás",from:"{app}",readOnly:"csak megtekintés",playSection:"Lejátszás",sounds:"Hangok",doorbell:"Csengő",notify:"Értesítés",alarm:"Riasztás",url:"Webcím (rádió, fájl)",urlHint:"http:// vagy https://",name:"Név",image:"Kép (webcím, elhagyható)",moreMembers:"+{n} további hangszóró a teljes nézetben",playUrl:"Lejátszás",favorites:"Kedvencek",addFavorite:"Mentés kedvencként",removeFavorite:"{name} törlése",badUrl:"Csak http:// vagy https:// cím játszható le.",favoritesHint:"A kedvencek ebben a böngészőben maradnak.",announce:"Bemondás",announceText:"Mit mondjon?",announceHint:"A központ hangján szól (Piper hangok bővítmény).",announceButton:"Bemondás"},en:{kind:"Media player",group:"Speaker group",idle:"Silent",nothing:"Nothing plays",paused:"Paused",buffering:"Loading…",play:"Play",pause:"Pause",stop:"Stop",next:"Next",previous:"Previous",mute:"Mute",unmute:"Unmute",volume:"{name}: volume",members:"Speakers",member:"Speaker {n}",noData:"No data",offline:"Not reachable",position:"{at} / {length}",live:"Live",from:"{app}",readOnly:"view only",playSection:"Play",sounds:"Sounds",doorbell:"Doorbell",notify:"Notification",alarm:"Alarm",url:"Web address (radio, file)",urlHint:"http:// or https://",name:"Name",image:"Picture (web address, optional)",moreMembers:"+{n} more speakers in the full view",playUrl:"Play",favorites:"Favourites",addFavorite:"Save as favourite",removeFavorite:"Remove {name}",badUrl:"Only an http:// or https:// address can be played.",favoritesHint:"Favourites stay in this browser.",announce:"Announcement",announceText:"What should it say?",announceHint:"Said in the central's voice (the Piper voices plugin).",announceButton:"Announce"}}),Nn=e=>e.capabilities.find(t=>t.type==="media");function qe(e){var i;const t=we(e).channels,s=t.find(o=>Nn(o)),r=s&&Nn(s);if(!s||!r)return null;const a=Array.isArray((i=r.options)==null?void 0:i.supported)?r.options.supported:[];return{channel:s,media:r,members:t.filter(o=>o!==s&&Nn(o)),supported:a,state:r.state??{}}}const Re=e=>typeof e=="string"&&e?e:null,Ln=e=>typeof e=="number"&&Number.isFinite(e)?e:null;function it(e){const t=Math.max(0,Math.floor(e)),s=Math.floor(t/3600),r=Math.floor(t%3600/60),a=String(t%60).padStart(2,"0");return s?`${s}:${String(r).padStart(2,"0")}:${a}`:`${r}:${a}`}function rr(e){const t=Ln(e==null?void 0:e.state.position),s=(e==null?void 0:e.state.playback)==="playing",[r,a]=f.useState(()=>Date.now()),[,i]=f.useState(0);if(f.useEffect(()=>a(Date.now()),[t,s]),f.useEffect(()=>{if(!s)return;const c=window.setInterval(()=>i(d=>d+1),1e3);return()=>window.clearInterval(c)},[s]),t===null)return null;const o=s?t+(Date.now()-r)/1e3:t,l=Ln(e==null?void 0:e.state.duration);return l?Math.min(o,l):o}function ar(e,t){const s=j(ie);if(!t)return{title:s("noData"),subtitle:null};if(!e.online)return{title:s("offline"),subtitle:null};const r=t.state,a=Re(r.title)??Re(r.app);if(!a||!r.on)return{title:s("idle"),subtitle:null};const o=[r.playback==="paused"?s("paused"):r.playback==="buffering"?s("buffering"):null,Re(r.artist),Re(r.title)?Re(r.app):null].filter(Boolean).join(" · ")||null;return{title:a,subtitle:o}}function Mn(e,t,s){e.send({action:"capability",params:{channel:t,capability:"media",instance:1,...s}})}function Ot({player:e,size:t}){const s=Re(e.state.image),[r,a]=f.useState(!1);return f.useEffect(()=>a(!1),[s]),n.jsx(b,{"aria-hidden":!0,sx:i=>({width:t,height:t,flex:"none",borderRadius:t>80?3:2,overflow:"hidden",display:"grid",placeItems:"center",bgcolor:Q(i.palette.primary.main,.12),color:"primary.main"}),children:s&&!r?n.jsx(b,{component:"img",src:s,alt:"",onError:()=>a(!0),sx:{width:"100%",height:"100%",objectFit:"cover"}}):n.jsx(Tl,{sx:{fontSize:t*.55,opacity:e.state.on?1:.4}})})}function Ze({label:e,onClick:t,disabled:s,children:r,primary:a=!1,size:i=40}){return n.jsx(be,{title:e,children:n.jsx("span",{style:{display:"inline-grid"},children:n.jsx(ve,{"aria-label":e,onClick:t,disabled:s,color:a?"primary":"default",sx:o=>({width:i,height:i,...a&&!s?{bgcolor:Q(o.palette.primary.main,.14),"&:hover":{bgcolor:Q(o.palette.primary.main,.22)}}:{}}),children:r})})})}function Gn({view:e,player:t,size:s=40,compact:r=!1}){const a=j(ie),i=_e(e)&&t.channel.access!=="view"&&t.state.on===!0,o=u=>i&&t.supported.includes(u),l=t.state.playback==="playing"||t.state.playback==="buffering",c=u=>Mn(e,t.channel.index,{action:u,args:{}}),d=l?t.supported.includes("pause")?n.jsx(Ze,{label:a("pause"),onClick:()=>c("pause"),disabled:!i,primary:!0,size:s+4,children:n.jsx(Rs,{})}):n.jsx(Ze,{label:a("stop"),onClick:()=>c("stop"),disabled:!i,primary:!0,size:s+4,children:n.jsx(Fs,{})}):n.jsx(Ze,{label:a("play"),onClick:()=>c("play"),disabled:!i||t.state.playback!=="paused",primary:!0,size:s+4,children:n.jsx(sn,{})});return r?d:n.jsxs(v,{direction:"row",alignItems:"center",gap:.5,children:[n.jsx(Ze,{label:a("previous"),onClick:()=>c("previous"),disabled:!o("previous"),size:s,children:n.jsx(Ya,{})}),d,n.jsx(Ze,{label:a("next"),onClick:()=>c("next"),disabled:!o("next"),size:s,children:n.jsx(Ja,{})})]})}function xn({view:e,channel:t,name:s,dense:r=!1}){var p,y;const a=j(ie),i=Nn(t),o=Ln((p=i==null?void 0:i.state)==null?void 0:p.volume),l=((y=i==null?void 0:i.state)==null?void 0:y.muted)===!0,[c,d]=f.useState(null);f.useEffect(()=>d(null),[o]);const u=_e(e)&&t.access!=="view"&&o!==null;return n.jsxs(v,{direction:"row",alignItems:"center",gap:1,sx:{minWidth:0},children:[n.jsx(Ze,{label:a(l?"unmute":"mute"),disabled:!u,size:r?28:36,onClick:()=>Mn(e,t.index,{set:{muted:!l}}),children:l?n.jsx(jt,{fontSize:"small"}):n.jsx(Xa,{fontSize:"small"})}),n.jsx(Hs,{size:"small",min:0,max:100,value:c??o??0,disabled:!u,"aria-label":a("volume",{name:s}),sx:{flex:1,mx:.5,opacity:l?.5:1,...r?{py:1}:{}},onChange:(m,g)=>d(g),onChangeCommitted:(m,g)=>Mn(e,t.index,{set:{volume:g}})}),n.jsx(h,{variant:"caption",color:"text.secondary",sx:{width:32,textAlign:"right",fontVariantNumeric:"tabular-nums"},children:o===null?"–":`${c??o}%`})]})}function or({player:e,position:t}){const s=j(ie),r=Ln(e.state.duration);return!e.state.on||t===null?null:r?n.jsxs(b,{children:[n.jsx(Cs,{variant:"determinate",value:Math.min(100,t/r*100),"aria-hidden":!0,sx:{height:4,borderRadius:2}}),n.jsxs(v,{direction:"row",justifyContent:"space-between",mt:.5,children:[n.jsx(h,{variant:"caption",color:"text.secondary",sx:{fontVariantNumeric:"tabular-nums"},children:it(t)}),n.jsx(h,{variant:"caption",color:"text.secondary",sx:{fontVariantNumeric:"tabular-nums"},children:it(r)})]})]}):n.jsxs(h,{variant:"caption",color:"text.secondary",children:[s("live")," · ",it(t)]})}function It({view:e,player:t,big:s=!1}){const{title:r,subtitle:a}=ar(e,t);return n.jsxs(b,{sx:{minWidth:0,flex:1},children:[n.jsx(h,{variant:s?"h6":"body2",fontWeight:600,noWrap:!0,title:r,color:e.online&&t.state.on?"text.primary":"text.secondary",children:r}),a&&n.jsx(h,{variant:s?"body2":"caption",color:"text.secondary",noWrap:!0,component:"div",title:a,children:a}),s&&Re(t.state.album)&&n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,component:"div",children:Re(t.state.album)})]})}function ir(){const e=j(ie);return t=>t.name??e("member",{n:t.index-1})}function Cl(e){const t=qe(e.device),{title:s,subtitle:r}=ar(e,t);return t?n.jsxs(v,{direction:"row",alignItems:"center",gap:1,sx:{minWidth:0},children:[n.jsxs(b,{sx:{minWidth:0,flex:1},children:[n.jsx(h,{variant:"body2",fontWeight:600,noWrap:!0,title:s,children:s}),r&&n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,component:"div",children:r})]}),t.state.on===!0&&n.jsx(Gn,{view:e,player:t,size:32,compact:!0})]}):null}function Ol(e){const t=qe(e.device);return t?n.jsxs(v,{gap:.25,children:[n.jsxs(v,{direction:"row",alignItems:"center",gap:1.25,sx:{minWidth:0},children:[n.jsx(Ot,{player:t,size:40}),n.jsx(It,{view:e,player:t}),n.jsx(Gn,{view:e,player:t,size:34})]}),n.jsx(xn,{view:e,channel:t.channel,name:e.device.name,dense:!0})]}):null}function Il(e){const t=j(ie),s=qe(e.device),r=rr(s),a=ir();return s?n.jsxs(v,{gap:1.25,children:[n.jsxs(v,{direction:"row",alignItems:"center",gap:1.5,sx:{minWidth:0},children:[n.jsx(Ot,{player:s,size:88}),n.jsxs(v,{sx:{minWidth:0,flex:1},gap:.75,children:[n.jsx(It,{view:e,player:s,big:!0}),n.jsx(or,{player:s,position:r})]})]}),n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx(Gn,{view:e,player:s}),n.jsx(b,{sx:{flex:1,maxWidth:220},children:n.jsx(xn,{view:e,channel:s.channel,name:e.device.name})})]}),s.members.length>0&&n.jsxs(v,{component:"section","aria-label":t("members"),gap:.25,children:[s.members.slice(0,2).map(i=>n.jsxs(v,{direction:"row",alignItems:"center",gap:1,children:[n.jsx(h,{variant:"caption",noWrap:!0,sx:{width:84,flex:"none"},children:a(i)}),n.jsx(b,{sx:{flex:1,minWidth:0},children:n.jsx(xn,{view:e,channel:i,name:a(i),dense:!0})})]},i.index)),s.members.length>2&&n.jsx(h,{variant:"caption",color:"text.secondary",children:t("moreMembers",{n:s.members.length-2})})]})]}):null}function Dl(e){const t=j(ie),s=qe(e.device),r=rr(s),a=ir();return s?n.jsxs(v,{gap:3,sx:{maxWidth:640},children:[n.jsxs(v,{direction:{xs:"column",sm:"row"},alignItems:{xs:"flex-start",sm:"center"},gap:2.5,children:[n.jsx(Ot,{player:s,size:160}),n.jsxs(v,{sx:{minWidth:0,flex:1,width:"100%"},gap:1.5,children:[n.jsx(It,{view:e,player:s,big:!0}),n.jsx(or,{player:s,position:r}),n.jsx(Gn,{view:e,player:s,size:44})]})]}),n.jsx(xn,{view:e,channel:s.channel,name:e.device.name}),e.readOnly&&n.jsx(h,{variant:"body2",color:"text.secondary",children:t("readOnly")}),n.jsx(Ml,{view:e,player:s}),n.jsx(Rl,{view:e,player:s}),s.members.length>0&&n.jsxs(b,{component:"section","aria-label":t("members"),children:[n.jsx(h,{variant:"subtitle1",fontWeight:600,mb:1,children:t("members")}),n.jsx(v,{gap:1,children:s.members.map(i=>n.jsxs(v,{direction:"row",alignItems:"center",gap:1.5,sx:{p:1,pl:1.5,borderRadius:2,border:1,borderColor:"divider"},children:[n.jsx(Nl,{fontSize:"small",color:"action"}),n.jsx(h,{variant:"body2",noWrap:!0,sx:{width:120,flex:"none"},children:a(i)}),n.jsx(b,{sx:{flex:1,minWidth:0},children:n.jsx(xn,{view:e,channel:i,name:a(i)})})]},i.index))})]})]}):n.jsx(h,{color:"text.secondary",children:t("noData")})}function Rl({view:e,player:t}){const{language:s}=ze(),r=we(e.device),a=t.channel.capabilities.filter(l=>l.type!=="media");if(a.length===0)return null;const i={...r,channels:[{...t.channel,capabilities:a}]},o=l=>({channel:l.channel,capability:l.capability,instance:l.instance??1});return n.jsx(Et,{device:i,size:"full",disabled:!_e(e)||t.channel.access==="view",valueLabels:Hn(e.device.driver,s),onSet:(l,c)=>e.send({action:"capability",params:{...o(l),set:c}}),onAction:(l,c,d)=>e.send({action:"capability",params:{...o(l),action:c,args:d}})})}const hs=/^https?:\/\/\S{1,190}$/,Pl=["doorbell","notify","alarm"];function Ll(e){const t=`george-home:favorites:${e}`,s=()=>{try{return JSON.parse(window.localStorage.getItem(t)??"[]")}catch{return[]}},[r,a]=f.useState(s),i=o=>{a(o);try{window.localStorage.setItem(t,JSON.stringify(o))}catch{}};return{items:r,add:o=>i([o,...r.filter(l=>l.url!==o.url)].slice(0,12)),remove:o=>i(r.filter(l=>l.url!==o))}}function Ml({view:e,player:t}){const s=j(ie),[r,a]=f.useState(""),[i,o]=f.useState(""),[l,c]=f.useState(""),[d,u]=f.useState(""),p=Ll(e.device.id),y=_e(e)&&t.channel.access!=="view",m=hs.test(r.trim()),g=l.trim()===""||hs.test(l.trim()),_=(x,E="",O="")=>Mn(e,t.channel.index,{action:"play_media",args:{url:x,title:E,...O?{image:O}:{}}});return n.jsxs(b,{component:"section","aria-label":s("playSection"),children:[n.jsx(h,{variant:"subtitle1",fontWeight:600,mb:1,children:s("playSection")}),n.jsxs(v,{gap:1.5,children:[n.jsx(v,{direction:"row",gap:1,flexWrap:"wrap","aria-label":s("sounds"),children:Pl.map(x=>n.jsx(U,{variant:"outlined",size:"small",disabled:!y,onClick:()=>_(`chime:${x}`),children:s(x)},x))}),n.jsxs(v,{direction:{xs:"column",sm:"row"},gap:1,component:"form","aria-label":s("announce"),onSubmit:x=>{x.preventDefault(),y&&d.trim()&&_(`say:${d.trim()}`)},children:[n.jsx(ne,{size:"small",label:s("announceText"),helperText:s("announceHint"),value:d,sx:{flex:3},slotProps:{htmlInput:{maxLength:190}},onChange:x=>u(x.target.value.replace(/[\u0000-\u001f]/g," "))}),n.jsx(U,{type:"submit",variant:"outlined",disabled:!y||!d.trim(),sx:{alignSelf:"flex-start"},children:s("announceButton")})]}),n.jsxs(v,{direction:{xs:"column",sm:"row"},gap:1,children:[n.jsx(ne,{size:"small",label:s("url"),placeholder:s("urlHint"),value:r,sx:{flex:2},error:r.trim()!==""&&!m,helperText:r.trim()!==""&&!m?s("badUrl"):void 0,onChange:x=>a(x.target.value)}),n.jsx(ne,{size:"small",label:s("name"),value:i,sx:{flex:1},onChange:x=>o(x.target.value)})]}),n.jsxs(v,{direction:{xs:"column",sm:"row"},gap:1,children:[n.jsx(ne,{size:"small",label:s("image"),placeholder:s("urlHint"),value:l,sx:{flex:2},error:!g,helperText:g?void 0:s("badUrl"),onChange:x=>c(x.target.value)}),n.jsx(U,{variant:"contained",disabled:!y||!m||!g,onClick:()=>_(r.trim(),i.trim(),l.trim()),startIcon:n.jsx(sn,{}),children:s("playUrl")}),n.jsx(U,{disabled:!m||!g,onClick:()=>p.add({url:r.trim(),title:i.trim(),...l.trim()?{image:l.trim()}:{}}),children:s("addFavorite")})]}),p.items.length>0&&n.jsxs(b,{"aria-label":s("favorites"),children:[n.jsxs(h,{variant:"caption",color:"text.secondary",component:"div",mb:.5,children:[s("favorites")," · ",s("favoritesHint")]}),n.jsx(v,{direction:"row",gap:1,flexWrap:"wrap",children:p.items.map(x=>{const E=x.title||x.url.replace(/^https?:\/\//,"").slice(0,40);return n.jsx(ke,{label:E,icon:n.jsx(sn,{}),disabled:!y,onClick:()=>_(x.url,x.title,x.image??""),onDelete:()=>p.remove(x.url),"aria-label":E,title:s("removeFavorite",{name:E})},x.url)})})]})]})]})}const fs=e=>{var t;return((t=qe(e))==null?void 0:t.media.device_class)==="group"},Fl=Oe({kindLabel:{hu:ie.hu.kind,en:ie.en.kind},kindLabelOf:e=>fs(e)?{hu:ie.hu.group,en:ie.en.group}:{hu:ie.hu.kind,en:ie.en.kind},icon:(e,t)=>{var r;const s=t&&((r=qe(e))==null?void 0:r.state.on)===!0;return fs(e)?n.jsx(Al,{color:s?"primary":"disabled"}):s?n.jsx(zl,{color:"primary"}):n.jsx(qa,{color:t?"action":"disabled"})},isActive:e=>{var t;return((t=qe(e))==null?void 0:t.state.playback)==="playing"},defaultSize:"medium",widgets:{small:Cl,medium:Ol,large:Il},FullView:Dl,hardware:{protocols:["google_cast"],title:{hu:"Hogyan beszél vele a vezérlő?",en:"How does the controller talk to it?"},paragraphs:[{hu:"A Google Cast eszköz (hangszóró, Chromecast, Nest Hub vagy hangszórócsoport) a helyi hálózaton hirdeti magát, és a vezérlő tartós, titkosított kapcsolatot tart vele, felhő és párosítás nélkül. Minden változást az eszköz maga jelez, akkor is, ha telefonról indítottak rajta valamit: ezért látszik azonnal, mi szól, és mekkora a hangerő.",en:"The Google Cast device (a speaker, a Chromecast, a Nest Hub or a speaker group) announces itself on the home network, and the controller keeps a lasting, encrypted link to it, with no cloud and no pairing. The device itself tells every change, even when something was started on it from a phone: that is why what plays and the volume show at once."}]}}),Ce=ye({hu:{kind:"Lámpák",lamp:"{n}. lámpa",onCount:"{on}/{all} világít",allOff:"Mind kikapcsolva",allOn:"Mind be",allOffAction:"Mind ki",noLights:"Nincs lámpa a jelentésben",more:"+{n} további lámpa a teljes nézetben",brightness:"{name}: fényerő",pendingShort:"folyamatban"},en:{kind:"Lights",lamp:"Lamp {n}",onCount:"{on}/{all} on",allOff:"All off",allOn:"All on",allOffAction:"All off",noLights:"No lights reported",more:"+{n} more lights in the full view",brightness:"{name}: brightness",pendingShort:"in progress"}}),pt=e=>e.capabilities.find(t=>t.type==="light");function qn(e){const t=j(Ce),[s,r]=f.useState({});f.useEffect(()=>{e.pending||r({})},[e.pending]);const a=we(e.device),i=a.channels.filter(l=>pt(l)).map(l=>{const c=pt(l);return{index:l.index,name:l.name??t("lamp",{n:l.index}),viewOnly:l.access==="view",light:l.index in s?{...c,state:{...c.state,...s[l.index]}}:c}});return{model:a,lamps:i,set:(l,c)=>{r(d=>({...d,[l]:{...d[l]??{},...c}})),e.send({action:"capability",params:{channel:l,capability:"light",instance:1,set:c}})},enabled:_e(e)}}function Hl(e){const t=e.state;return t.on!==!0?null:t.color_mode==="rgb"&&typeof t.color=="string"?t.color:t.color_mode==="color_temp"&&typeof t.color_temp=="number"?t.color_temp<3500?"#ffc477":"#f4f1ff":"#ffd27a"}function Vl({light:e}){const t=Hl(e);return n.jsx(b,{"aria-hidden":!0,sx:{width:12,height:12,borderRadius:"50%",flexShrink:0,border:1,borderColor:t?"transparent":"divider",bgcolor:t??"transparent",boxShadow:t?`0 0 8px ${t}`:"none"}})}function Yn({props:e,lamps:t}){const s=j(Ce),r=j(Ue),a=t.filter(o=>o.light.state.on===!0).length,i=a?s("onCount",{on:a,all:t.length}):s("allOff");return n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,children:e.online?i:r("lastState",{state:i})})}function lr({lamps:e,set:t,enabled:s}){const r=j(Ce),a=e.filter(o=>!o.viewOnly),i=o=>a.filter(l=>l.light.state.on!==o).forEach(l=>t(l.index,{on:o}));return n.jsxs(v,{direction:"row",gap:.5,children:[n.jsx(U,{size:"small",variant:"outlined",disabled:!s||!a.length,onClick:()=>i(!0),children:r("allOn")}),n.jsx(U,{size:"small",disabled:!s||!a.length,onClick:()=>i(!1),children:r("allOffAction")})]})}function cr({lamp:e,set:t,enabled:s,slider:r=!1}){const a=j(Ce),i=j(Ue),o=typeof e.light.state.brightness=="number"?e.light.state.brightness:null,[l,c]=f.useState(null);f.useEffect(()=>c(null),[o]);const d=!s||e.viewOnly;return n.jsxs(b,{"data-channel":e.index,sx:{minWidth:0},children:[n.jsxs(v,{direction:"row",alignItems:"center",gap:1,children:[n.jsx(Vl,{light:e.light}),n.jsx(h,{variant:"body2",noWrap:!0,sx:{flex:1,minWidth:0},title:e.name,children:e.name}),o!==null&&e.light.state.on===!0&&n.jsxs(h,{variant:"caption",color:"text.secondary",sx:{fontVariantNumeric:"tabular-nums"},children:[l??o,"%"]}),n.jsx(Wn,{size:"small",checked:e.light.state.on===!0,disabled:d,sx:{my:0},inputProps:{"aria-label":i("switchLabel",{name:e.name})},onChange:(u,p)=>t(e.index,{on:p})})]}),r&&o!==null&&n.jsx(Hs,{size:"small",min:1,max:100,value:l??o,disabled:d,"aria-label":a("brightness",{name:e.name}),sx:{mt:-.75,ml:2.5,width:"calc(100% - 20px)"},onChange:(u,p)=>c(p),onChangeCommitted:(u,p)=>t(e.index,{brightness:p})})]})}function Wl(e){const t=j(Ce),{lamps:s,set:r,enabled:a}=qn(e);if(!s.length)return n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noLights")});const i=s.some(o=>o.light.state.on===!0);return n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx(Yn,{props:e,lamps:s}),n.jsx(Wn,{checked:i,disabled:!a,inputProps:{"aria-label":t(i?"allOffAction":"allOn")},onChange:(o,l)=>s.filter(c=>!c.viewOnly&&c.light.state.on!==l).forEach(c=>r(c.index,{on:l}))})]})}function Ul(e){const t=j(Ce),{lamps:s,set:r,enabled:a}=qn(e);return s.length?n.jsxs(v,{gap:0,children:[n.jsx(Yn,{props:e,lamps:s}),s.slice(0,2).map(i=>n.jsx(cr,{lamp:i,set:r,enabled:a},i.index))]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noLights")})}function Bl(e){const t=j(Ce),{lamps:s,set:r,enabled:a}=qn(e);if(!s.length)return n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noLights")});const i=s.slice(0,s.length>4?3:4);return n.jsxs(v,{gap:.5,children:[n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx(Yn,{props:e,lamps:s}),n.jsx(lr,{lamps:s,set:r,enabled:a})]}),i.map(o=>n.jsx(cr,{lamp:o,set:r,enabled:a,slider:!0},o.index)),s.length>i.length&&n.jsx(h,{variant:"caption",color:"text.secondary",noWrap:!0,children:t("more",{n:s.length-i.length})})]})}function dr(e){const{model:t,lamps:s,set:r,enabled:a}=qn(e),{language:i}=ze();return n.jsxs(v,{gap:2.5,children:[n.jsx(bn,{hero:!0,children:n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:2,flexWrap:"wrap",children:[n.jsx(Yn,{props:e,lamps:s}),n.jsx(lr,{lamps:s,set:r,enabled:a})]})}),n.jsx(Et,{device:t,size:"full",disabled:!a,valueLabels:Hn(e.device.driver,i),onSet:(o,l)=>o.capability==="light"&&(o.instance??1)===1?r(o.channel,l):e.send({action:"capability",params:{channel:o.channel,capability:o.capability,instance:o.instance??1,set:l}}),onAction:(o,l,c)=>e.send({action:"capability",params:{channel:o.channel,capability:o.capability,instance:o.instance??1,action:l,args:c}})})]})}dr.panels=!0;const gs=e=>we(e).channels.some(t=>{var s;return((s=pt(t))==null?void 0:s.state.on)===!0}),$l=Oe({kindLabel:{hu:Ce.hu.kind,en:Ce.en.kind},icon:(e,t)=>t&&gs(e)?n.jsx(Xs,{sx:{color:"warning.main"}}):n.jsx(Qs,{color:"disabled"}),isActive:gs,defaultSize:"medium",widgets:{small:Wl,medium:Ul,large:Bl},FullView:dr,analytics:{stats:[{key:"on_seconds_total",label:{hu:"Bekapcsolt idő",en:"Time on"},unit:"duration"},{key:"switch_ons",label:{hu:"Bekapcsolások",en:"Times switched on"},unit:"count"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},unit:"percent"}],charts:[{key:"on_seconds",label:{hu:"Bekapcsolt idő (bármelyik lámpa)",en:"Time on (any lamp)"},type:"bar",unit:"duration",color:"orange"}]},hardware:{protocols:["hue_bridge"],title:{hu:"Hogyan vezérli a vezérlő?",en:"How does the controller control it?"},paragraphs:[{hu:"A lámpák egy hídon (pl. Philips Hue Bridge) keresztül érhetők el a helyi hálózaton, felhő nélkül. A vezérlő a híd gombjának egyszeri megnyomásával kap hozzáférést, és tartós kapcsolatot tart vele: minden változást (a gyártói alkalmazásból vagy egy fali kapcsolóról is) a híd azonnal jelez.",en:"The lamps are reached through a bridge (e.g. a Philips Hue Bridge) on the home network, with no cloud. The controller gets access with one press of the bridge’s button and keeps a lasting link: the bridge tells every change at once (from the maker’s app or a wall switch too)."}]}}),ur=z(n.jsx("path",{d:"M22 11h-4.17l3.24-3.24-1.41-1.42L15 11h-2V9l4.66-4.66-1.42-1.41L13 6.17V2h-2v4.17L7.76 2.93 6.34 4.34 11 9v2H9L4.34 6.34 2.93 7.76 6.17 11H2v2h4.17l-3.24 3.24 1.41 1.42L9 13h2v2l-4.66 4.66 1.42 1.41L11 17.83V22h2v-4.17l3.24 3.24 1.42-1.41L13 15v-2h2l4.66 4.66 1.41-1.42L17.83 13H22z"}),"AcUnit"),Kl=z(n.jsx("path",{d:"M14.5 17c0 1.65-1.35 3-3 3s-3-1.35-3-3h2c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1H2v-2h9.5c1.65 0 3 1.35 3 3M19 6.5C19 4.57 17.43 3 15.5 3S12 4.57 12 6.5h2c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S16.33 8 15.5 8H2v2h13.5c1.93 0 3.5-1.57 3.5-3.5m-.5 4.5H2v2h16.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5v2c1.93 0 3.5-1.57 3.5-3.5S20.43 11 18.5 11"}),"Air"),dn=z([n.jsx("path",{d:"M19.03 3.56c-1.67-1.39-3.74-2.3-6.03-2.51v2.01c1.73.19 3.31.88 4.61 1.92zM11 3.06V1.05c-2.29.2-4.36 1.12-6.03 2.51l1.42 1.42C7.69 3.94 9.27 3.25 11 3.06M4.98 6.39 3.56 4.97C2.17 6.64 1.26 8.71 1.05 11h2.01c.19-1.73.88-3.31 1.92-4.61M20.94 11h2.01c-.21-2.29-1.12-4.36-2.51-6.03l-1.42 1.42c1.04 1.3 1.73 2.88 1.92 4.61M7 12l3.44 1.56L12 17l1.56-3.44L17 12l-3.44-1.56L12 7l-1.56 3.44z"},"0"),n.jsx("path",{d:"M12 21c-3.11 0-5.85-1.59-7.46-4H7v-2H1v6h2v-2.7c1.99 2.84 5.27 4.7 9 4.7 4.87 0 9-3.17 10.44-7.56l-1.96-.45C19.25 18.48 15.92 21 12 21"},"1")],"AutoMode"),Gl=z(n.jsx("path",{d:"M12.34 2.02C6.59 1.82 2 6.42 2 12c0 5.52 4.48 10 10 10 3.71 0 6.93-2.02 8.66-5.02-7.51-.25-12.09-8.43-8.32-14.96"}),"Bedtime"),ql=z(n.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m5 11H7v-2h10z"}),"DoNotDisturbOn"),Yl=z(n.jsx("path",{d:"M12 3c-4.8 0-9 3.86-9 9 0 2.12.74 4.07 1.97 5.61L3 19.59 4.41 21l1.97-1.97C7.93 20.26 9.88 21 12 21c2.3 0 4.61-.88 6.36-2.64C20.12 16.61 21 14.3 21 12V3zm3.83 9.26-5.16 4.63c-.16.15-.41.14-.56-.01-.14-.14-.16-.36-.04-.52l2.44-3.33-4.05-.4c-.44-.04-.63-.59-.3-.89l5.16-4.63c.16-.15.41-.14.56.01.14.14.16.36.04.52l-2.44 3.33 4.05.4c.45.04.63.59.3.89"}),"EnergySavingsLeaf"),Jl=z(n.jsx("path",{d:"M21.94 4.88c-.18-.53-.69-.88-1.26-.88H19.6l-.31-.97C19.15 2.43 18.61 2 18 2s-1.15.43-1.29 1.04L16.4 4h-1.07c-.57 0-1.08.35-1.26.88-.19.56.04 1.17.56 1.48l.87.52-.4 1.24c-.23.58-.04 1.25.45 1.62.23.17.51.26.78.26.31 0 .61-.11.86-.32l.81-.7.81.7c.25.21.55.32.86.32.27 0 .55-.09.78-.26.5-.37.68-1.04.45-1.62l-.39-1.24.87-.52c.51-.31.74-.92.56-1.48M18 7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m-4.51 3.51c-.43-.43-.94-.73-1.49-.93V8h-1v1.38c-.11-.01-.23-.03-.34-.03-1.02 0-2.05.39-2.83 1.17-.16.16-.3.34-.43.53L6 10.52c-1.56-.55-3.28.27-3.83 1.82-.27.75-.23 1.57.12 2.29.23.48.58.87 1 1.16-.38 1.35-.06 2.85 1 3.91s2.57 1.38 3.91 1c.29.42.68.77 1.16 1q.63.3 1.29.3c.34 0 .68-.06 1.01-.17 1.56-.55 2.38-2.27 1.82-3.85l-.52-1.37c.18-.13.36-.27.53-.43.87-.87 1.24-2.04 1.14-3.17H16v-1h-1.59c-.19-.55-.49-1.06-.92-1.5m-8.82 3.78c-.25-.09-.45-.27-.57-.51s-.13-.51-.04-.76c.19-.52.76-.79 1.26-.61l3.16 1.19c-1.15.6-2.63 1.11-3.81.69m6.32 5.65c-.25.09-.52.08-.76-.04-.24-.11-.42-.32-.51-.57-.42-1.18.09-2.65.7-3.8l1.18 3.13c.18.52-.09 1.1-.61 1.28m1.21-5.34-.61-1.61c0-.01-.01-.02-.02-.03l-.06-.12c-.02-.04-.04-.07-.07-.11l-.09-.09-.09-.09c-.03-.03-.07-.05-.11-.07s-.07-.05-.12-.06c-.01 0-.02-.01-.03-.02l-1.6-.6c.36-.29.79-.46 1.26-.46.53 0 1.04.21 1.41.59.73.73.77 1.88.13 2.67"}),"EmojiNature"),Xl=z([n.jsx("path",{d:"M21 8c-1.45 0-2.26 1.44-1.93 2.51l-3.55 3.56c-.3-.09-.74-.09-1.04 0l-2.55-2.55C12.27 10.45 11.46 9 10 9c-1.45 0-2.27 1.44-1.93 2.52l-4.56 4.55C2.44 15.74 1 16.55 1 18c0 1.1.9 2 2 2 1.45 0 2.26-1.44 1.93-2.51l4.55-4.56c.3.09.74.09 1.04 0l2.55 2.55C12.73 16.55 13.54 18 15 18c1.45 0 2.27-1.44 1.93-2.52l3.56-3.55c1.07.33 2.51-.48 2.51-1.93 0-1.1-.9-2-2-2"},"0"),n.jsx("path",{d:"m15 9 .94-2.07L18 6l-2.06-.93L15 3l-.92 2.07L12 6l2.08.93zM3.5 11 4 9l2-.5L4 8l-.5-2L3 8l-2 .5L3 9z"},"1")],"Insights"),Ql=z(n.jsx("path",{d:"M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5M2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1m18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1M11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1m0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1M5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0z"}),"LightMode"),Zl=z(n.jsx("path",{d:"M17 12h2L12 2 5.05 12H7l-3.9 6h6.92v4h3.96v-4H21z"}),"Park"),ec=z(n.jsx("path",{d:"M9.19 6.35c-2.04 2.29-3.44 5.58-3.57 5.89L2 10.69l4.05-4.05c.47-.47 1.15-.68 1.81-.55zM11.17 17s3.74-1.55 5.89-3.7c5.4-5.4 4.5-9.62 4.21-10.57-.95-.3-5.17-1.19-10.57 4.21C8.55 9.09 7 12.83 7 12.83zm6.48-2.19c-2.29 2.04-5.58 3.44-5.89 3.57L13.31 22l4.05-4.05c.47-.47.68-1.15.55-1.81zM9 18c0 .83-.34 1.58-.88 2.12C6.94 21.3 2 22 2 22s.7-4.94 1.88-6.12C4.42 15.34 5.17 15 6 15c1.66 0 3 1.34 3 3m4-9c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2"}),"RocketLaunch"),nc=z(n.jsx("path",{d:"m12 10.41 4-4L14.59 5 12 7.59V4h-2v3.59L7.41 5 6 6.41l4 4V12H8.41l-4-4L3 9.41 5.59 12H2v2h3.59L3 16.59 4.41 18l4-4H10v1.59l-4 4L7.41 21 10 18.41V22h2v-3.59L14.59 21 16 19.59l-4-4V14h1.59l4 4L19 16.59 16.41 14H20v-2h-8zM19 2h2v5h-2zm0 6h2v2h-2z"}),"SevereCold"),tc=z([n.jsx("path",{d:"M8.55 12c-1.07-.71-2.25-1.27-3.53-1.61 1.28.34 2.46.9 3.53 1.61m10.43-1.61c-1.29.34-2.49.91-3.57 1.64 1.08-.73 2.28-1.3 3.57-1.64"},"0"),n.jsx("path",{d:"M15.49 9.63c-.18-2.79-1.31-5.51-3.43-7.63-2.14 2.14-3.32 4.86-3.55 7.63 1.28.68 2.46 1.56 3.49 2.63 1.03-1.06 2.21-1.94 3.49-2.63m-6.5 2.65c-.14-.1-.3-.19-.45-.29.15.11.31.19.45.29m6.42-.25c-.13.09-.27.16-.4.26.13-.1.27-.17.4-.26M12 15.45C9.85 12.17 6.18 10 2 10c0 5.32 3.36 9.82 8.03 11.49.63.23 1.29.4 1.97.51.68-.12 1.33-.29 1.97-.51C18.64 19.82 22 15.32 22 10c-4.18 0-7.85 2.17-10 5.45"},"1")],"Spa"),sc=z(n.jsx("path",{d:"M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8M7.83 14c.37 0 .67.26.74.62.41 2.22 2.28 2.98 3.64 2.87.43-.02.79.32.79.75 0 .4-.32.73-.72.75-2.13.13-4.62-1.09-5.19-4.12-.08-.45.28-.87.74-.87"}),"WaterDrop"),rc=z(n.jsx("path",{d:"m6.76 4.84-1.8-1.79-1.41 1.41 1.79 1.79zM4 10.5H1v2h3zm9-9.95h-2V3.5h2zm7.45 3.91-1.41-1.41-1.79 1.79 1.41 1.41zm-3.21 13.7 1.79 1.8 1.41-1.41-1.8-1.79zM20 10.5v2h3v-2zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6m-1 16.95h2V19.5h-2zm-7.45-3.91 1.41 1.41 1.79-1.8-1.41-1.41z"}),"WbSunny"),ac=z([n.jsx("path",{d:"M4 3h6v2H4zM1 7h5v2H1zm2 12h5v2H3zm10.73-8.39c.75.23 1.3.78 1.57 1.46l4.27-7.11c.65-1.08.3-2.48-.78-3.13-.87-.52-1.99-.41-2.73.29l-3.43 3.21c-.4.37-.63.9-.63 1.45v3.93c.36-.15.98-.33 1.73-.1m-3.12 1.66c.16-.52.48-.96.89-1.27H3.28C2.02 11 1 12.02 1 13.28c0 1.02.67 1.91 1.65 2.19l4.51 1.29c.53.15 1.1.08 1.58-.21l2.69-1.61c-.77-.62-1.13-1.67-.82-2.67m11.6 6.34-2.28-4.1c-.27-.48-.73-.83-1.26-.97l-3.18-.8c.03.32 0 .66-.1.99-.32 1.06-1.28 1.77-2.39 1.77-.61 0-.99-.22-1-.22V21c-1.1 0-2 .9-2 2h6c0-1.1-.9-2-2-2v-4.28l4.61 4.61c.89.89 2.33.89 3.22 0 .72-.72.88-1.83.38-2.72"},"0"),n.jsx("path",{d:"M12.56 14.43c.79.24 1.63-.2 1.87-1 .24-.79-.2-1.63-1-1.87-.79-.24-1.63.2-1.87 1-.24.79.21 1.63 1 1.87"},"1")],"WindPower"),Ye=ye({hu:{kind:"Klíma",room:"Szoba",target:"Beállítva",mode:"Üzemmód",fan:"Ventilátor",power:"{name} be/ki",lower:"Hűvösebb",higher:"Melegebb",noClimate:"Ez az eszköz nem jelent klímát.",unknown:"–",swing:"Függőleges lamella",swingHorizontal:"Vízszintes lamella",presets:"Program",switches:"Funkciók",pickerHint:"Amit nem jelölsz ki, az nem változik. Egy kapcsoló koppintásra: be → ki → nem változik.",switchOn:"be",switchOff:"ki",switchKeep:"nem változik",mode_off:"Kikapcsolva",mode_auto:"Automata",mode_cool:"Hűtés",mode_dry:"Párátlanítás",mode_fan_only:"Ventilátor",mode_heat:"Fűtés",fan_auto:"Automata",fan_low:"1",fan_medium_low:"2",fan_medium:"3",fan_medium_high:"4",fan_high:"5",fan_quiet:"Csendes",fan_turbo:"Turbó",hint_low:"Halk",hint_medium:"Közepes",hint_high:"Erős",swing_default:"Alapállás",swing_full_swing:"Teljes lengés",swing_fixed_upper:"Fent",swing_fixed_upper_middle:"Középen fent",swing_fixed_middle:"Középen",swing_fixed_lower_middle:"Középen lent",swing_fixed_lower:"Lent",swing_swing_upper:"Lengés fent",swing_swing_upper_middle:"Lengés középen fent",swing_swing_middle:"Lengés középen",swing_swing_lower_middle:"Lengés középen lent",swing_swing_lower:"Lengés lent",swing_left:"Balra",swing_left_center:"Balra középen",swing_center:"Középen",swing_right_center:"Jobbra középen",swing_right:"Jobbra",preset_none:"Nincs program",preset_eco:"Eco",preset_away:"Fagyvédelem 8 °C",preset_boost:"Turbó",preset_sleep:"Alvás",preset_comfort:"Komfort",preset_ieco:"iECO",switch_display_light:"Kijelző",switch_quiet:"Csendes",switch_fresh_air:"Friss levegő",switch_xfan:"X-Fan",switch_ionizer:"Ionizáló",hint_eco:"Takarékos üzem",hint_away:"Távollétben 8 °C-on tartja (fagyvédelem)",hint_boost:"Teljes erővel, gyorsan",hint_sleep:"Éjszakára lassan igazítja a hőmérsékletet",hint_xfan:"Kikapcsolás után kiszárítja a belső egységet",hint_display_light:"A beltéri egység kijelzője",hint_quiet:"Halkabb működés",hint_fresh_air:"Friss levegő beszívása",hint_ionizer:"Ionizálás (egészség mód)",hint_comfort:"Kellemes hőérzetre igazítja a működést",hint_ieco:"Okos takarékos üzem: a kompresszort a terheléshez igazítja"},en:{kind:"Air conditioner",room:"Room",target:"Set to",mode:"Mode",fan:"Fan",power:"{name} on/off",lower:"Cooler",higher:"Warmer",noClimate:"This device reports no climate.",unknown:"–",swing:"Vertical louvres",swingHorizontal:"Horizontal louvres",presets:"Programme",switches:"Features",pickerHint:"What you leave unselected stays as it is. A switch goes on → off → unchanged with each tap.",switchOn:"on",switchOff:"off",switchKeep:"unchanged",mode_off:"Off",mode_auto:"Auto",mode_cool:"Cool",mode_dry:"Dry",mode_fan_only:"Fan only",mode_heat:"Heat",fan_auto:"Auto",fan_low:"1",fan_medium_low:"2",fan_medium:"3",fan_medium_high:"4",fan_high:"5",fan_quiet:"Quiet",fan_turbo:"Turbo",hint_low:"Low",hint_medium:"Medium",hint_high:"High",swing_default:"Default",swing_full_swing:"Full swing",swing_fixed_upper:"Top",swing_fixed_upper_middle:"Upper middle",swing_fixed_middle:"Middle",swing_fixed_lower_middle:"Lower middle",swing_fixed_lower:"Bottom",swing_swing_upper:"Swing top",swing_swing_upper_middle:"Swing upper middle",swing_swing_middle:"Swing middle",swing_swing_lower_middle:"Swing lower middle",swing_swing_lower:"Swing bottom",swing_left:"Left",swing_left_center:"Left centre",swing_center:"Centre",swing_right_center:"Right centre",swing_right:"Right",preset_none:"No programme",preset_eco:"Eco",preset_away:"Frost guard 8 °C",preset_boost:"Turbo",preset_sleep:"Sleep",preset_comfort:"Comfort",preset_ieco:"iECO",switch_display_light:"Display",switch_quiet:"Quiet",switch_fresh_air:"Fresh air",switch_xfan:"X-Fan",switch_ionizer:"Ioniser",hint_eco:"Energy saving",hint_away:"Keeps 8 °C while you are away (frost guard)",hint_boost:"Full power, fast",hint_sleep:"Eases the temperature for the night",hint_xfan:"Dries the indoor unit after it is switched off",hint_display_light:"The indoor unit’s display",hint_quiet:"Quieter running",hint_fresh_air:"Takes in fresh air",hint_ionizer:"Ionising (health mode)",hint_comfort:"Runs for a pleasant feel",hint_ieco:"Smart energy saving: the compressor follows the load"}}),oc=e=>e in Ye.hu,xe=(e,t,s)=>oc(t)?e(t):s,ic=["display_light","quiet","fresh_air","xfan","ionizer"],lc={auto:n.jsx(dn,{}),cool:n.jsx(ur,{}),dry:n.jsx(sc,{}),fan_only:n.jsx(Kl,{}),heat:n.jsx(rc,{})},pr={cool:"#1e88e5",heat:"#ef6c00",dry:"#00897b",fan_only:"#5e6ad2",auto:"#6d4c41"},cc={none:n.jsx(ql,{}),eco:n.jsx(Yl,{}),away:n.jsx(nc,{}),boost:n.jsx(ec,{}),sleep:n.jsx(Gl,{}),comfort:n.jsx(Jl,{}),ieco:n.jsx(Xl,{})},dc={display_light:n.jsx(Ql,{}),quiet:n.jsx(jt,{}),fresh_air:n.jsx(Zl,{}),xfan:n.jsx(ac,{}),ionizer:n.jsx(tc,{})};function uc({level:e}){return n.jsx(rn,{viewBox:"0 0 24 24",children:[1,2,3,4,5].map(t=>n.jsx("rect",{x:2+(t-1)*4.2,y:20-t*3.2,width:3,height:t*3.2+1,rx:1,opacity:t<=e?1:.25},t))})}const pc={fixed_upper:8,fixed_upper_middle:24,fixed_middle:40,fixed_lower_middle:56,fixed_lower:72,swing_upper:[4,28],swing_upper_middle:[18,44],swing_middle:[32,58],swing_lower_middle:[46,72],swing_lower:[60,86],full_swing:[4,86]},mc={left:-60,left_center:-30,center:0,right_center:30,right:60,full_swing:[-70,70]};function hc({position:e,horizontal:t}){const s=(t?mc:pc)[e];if(s===void 0)return n.jsx(dn,{});const r=t?[12,21]:[4,5],a=(m,g)=>{const _=m*Math.PI/180,[x,E]=t?[r[0]+g*Math.sin(_),r[1]-g*Math.cos(_)]:[r[0]+g*Math.cos(_),r[1]+g*Math.sin(_)];return[Number(x.toFixed(1)),Number(E.toFixed(1))]},i=t?"M5 21.5h14":"M3.5 2v6";if(typeof s=="number"){const[m,g]=a(s,15);return n.jsxs(rn,{viewBox:"0 0 24 24",children:[n.jsx("path",{d:i,stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",fill:"none"}),n.jsx("path",{d:`M${r[0]} ${r[1]}L${m} ${g}`,stroke:"currentColor",strokeWidth:2.4,strokeLinecap:"round",fill:"none"}),n.jsx("circle",{cx:m,cy:g,r:2.2})]})}const[o,l]=s,[c,d]=a(o,16),[u,p]=a(l,16),y=Math.abs(l-o)>180?1:0;return n.jsxs(rn,{viewBox:"0 0 24 24",children:[n.jsx("path",{d:i,stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",fill:"none"}),n.jsx("path",{d:`M${r[0]} ${r[1]}L${c} ${d}A16 16 0 ${y} 1 ${u} ${p}Z`,fill:"currentColor",opacity:.35}),n.jsx("path",{d:`M${c} ${d}L${r[0]} ${r[1]}L${u} ${p}`,stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round",fill:"none"}),n.jsx("path",{d:`M${c} ${d}A16 16 0 ${y} 1 ${u} ${p}`,stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",fill:"none"})]})}const fc=(e,t)=>t.filter(s=>s!=="off").map(s=>({value:s,icon:lc[s]??n.jsx(dn,{}),label:xe(e,`mode_${s}`,s),color:pr[s]})),gc=(e,t)=>{const s=t.filter(r=>r!=="auto");return t.map(r=>({value:r,icon:r==="auto"?n.jsx(dn,{}):n.jsx(uc,{level:Math.round((s.indexOf(r)+1)*5/s.length)}),label:xe(e,`fan_${r}`,r),hint:xe(e,`hint_${r}`,"")}))},vs=(e,t,s)=>t.map(r=>({value:r,icon:n.jsx(hc,{position:r,horizontal:s}),label:xe(e,`swing_${r}`,r)})),vc=(e,t,s)=>t.filter(r=>r!=="none").map(r=>({value:r,icon:cc[r]??n.jsx(dn,{}),label:xe(e,`preset_${r}`,r),hint:xe(e,`hint_${r}`,"")})),yc=(e,t)=>({value:t,icon:dc[t]??n.jsx(dn,{}),label:xe(e,`switch_${t}`,t),hint:xe(e,`hint_${t}`,"")});function _c({state:e,options:t,enabled:s,set:r,t:a,optional:i=!1}){const o=t.swing_modes??[],l=t.swing_horizontal_modes??[],c=u=>p=>r({[u]:p}),d=[o.filter(u=>!u.startsWith("fixed_")&&!u.startsWith("swing_")),o.filter(u=>u.startsWith("fixed_")),o.filter(u=>u.startsWith("swing_"))].filter(u=>u.length);return n.jsxs(n.Fragment,{children:[d.length>0&&n.jsxs(b,{component:"section","aria-label":a("swing"),children:[n.jsx(h,{variant:"overline",color:"text.secondary",component:"h3",sx:{lineHeight:2},children:a("swing")}),n.jsx(v,{gap:.5,children:d.map(u=>n.jsx(me,{choices:vs(a,u,!1),value:e.swing_mode,disabled:!s,onChange:c("swing_mode"),optional:i,size:38},u[0]))})]}),l.length>0&&n.jsx(me,{title:a("swingHorizontal"),choices:vs(a,l,!0),value:e.swing_horizontal_mode,disabled:!s,onChange:c("swing_horizontal_mode"),optional:i,size:38})]})}function mr(e){for(const t of we(e).channels){const s=t.capabilities.find(r=>r.type==="climate");if(s)return{channel:t.index,item:s,viewOnly:t.access==="view"}}return null}const hr=(e,t)=>typeof e=="number"?`${(Math.round(e*10)/10).toLocaleString(Ls(),{maximumFractionDigits:1})} °C`:t("unknown");function Jn(e){const[t,s]=f.useState({});f.useEffect(()=>{e.pending||s({})},[e.pending]);const r=mr(e.device),a=r?{...r.item,state:{...r.item.state,...t}}:null,i=(r==null?void 0:r.item.options)??{};return{found:r,item:a,options:i,set:l=>{r&&(s(c=>({...c,...l,..."mode"in l?{on:l.mode!=="off"}:{}})),e.send({action:"capability",params:{channel:r.channel,capability:"climate",instance:1,set:l}}))},enabled:_e(e)&&!(r!=null&&r.viewOnly)}}const fr=e=>e.on===!0||e.on!==!1&&e.mode!=null&&e.mode!=="off",ys=e=>{var t;return fr(((t=mr(e))==null?void 0:t.item.state)??{})};function Xn({item:e,t,big:s=!1}){const r=e.state;return n.jsxs(b,{children:[n.jsx(h,{variant:s?"h3":"h5",component:"p",sx:{fontVariantNumeric:"tabular-nums",lineHeight:1.1,fontWeight:600},children:hr(r.current_temperature,t)}),n.jsxs(h,{variant:"caption",color:"text.secondary",children:[t("room")," · ",xe(t,`mode_${r.on===!1?"off":String(r.mode)}`,t("unknown"))]})]})}function Qn({props:e,item:t,enabled:s,set:r,t:a,size:i=44}){const o=jn(),l=fr(t.state),c=pr[String(t.state.mode)]??o.palette.primary.main;return n.jsx(ve,{"aria-label":a("power",{name:e.device.name}),"aria-pressed":l,disabled:!s||t.state.on==null,onClick:()=>r({on:!l}),sx:{width:i,height:i,bgcolor:l?c:Q(o.palette.text.primary,.06),color:l?"#fff":"text.secondary","&:hover":{bgcolor:l?Q(c,.85):Q(o.palette.text.primary,.12)}},children:n.jsx(wt,{})})}function Dt({item:e,options:t,enabled:s,set:r,t:a,big:i=!1}){const o=e.state.target_temperature,l=t.step??1,c=t.min??16,d=t.max??30,u=y=>typeof o=="number"&&r({target_temperature:Math.min(d,Math.max(c,o+y))}),p=s&&typeof o=="number"&&e.state.on!==!1;return n.jsxs(v,{direction:"row",alignItems:"center",gap:i?1.5:.5,children:[n.jsx(ve,{size:i?"medium":"small","aria-label":a("lower"),disabled:!p||o<=c,onClick:()=>u(-l),sx:{border:1,borderColor:"divider"},children:n.jsx(Ys,{})}),n.jsxs(b,{sx:{minWidth:i?88:64,textAlign:"center"},children:[n.jsx(h,{variant:i?"h4":"h6",component:"p",sx:{fontVariantNumeric:"tabular-nums",lineHeight:1.1},children:hr(o,a)}),n.jsx(h,{variant:"caption",color:"text.secondary",children:a("target")})]}),n.jsx(ve,{size:i?"medium":"small","aria-label":a("higher"),disabled:!p||o>=d,onClick:()=>u(l),sx:{border:1,borderColor:"divider"},children:n.jsx(qs,{})})]})}function bc(e){const t=j(Ye),{item:s,set:r,enabled:a}=Jn(e);return s?n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx(Xn,{item:s,t}),n.jsx(Qn,{props:e,item:s,enabled:a,set:r,t,size:36})]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noClimate")})}function kc(e){const t=j(Ye),{item:s,options:r,set:a,enabled:i}=Jn(e);return s?n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx(Xn,{item:s,t}),n.jsx(Dt,{item:s,options:r,enabled:i,set:a,t}),n.jsx(Qn,{props:e,item:s,enabled:i,set:a,t,size:36})]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noClimate")})}function gr({item:e,options:t,enabled:s,set:r,t:a,compact:i=!1}){const o=s&&e.state.on!==!1;return n.jsxs(n.Fragment,{children:[n.jsx(me,{title:i?void 0:a("mode"),choices:fc(a,t.modes??[]),value:e.state.on===!1?null:e.state.mode,disabled:!s,onChange:l=>l&&r({mode:l}),size:i?34:44,caption:!i}),n.jsx(me,{title:i?void 0:a("fan"),choices:gc(a,t.fan_modes??[]),value:e.state.fan_mode,disabled:!o,onChange:l=>l&&r({fan_mode:l}),size:i?34:40,caption:!i}),i&&e.state.on!==!1&&n.jsxs(h,{variant:"caption",color:"text.secondary",noWrap:!0,"data-testid":"climate-chosen",children:[xe(a,`mode_${String(e.state.mode)}`,String(e.state.mode??"")),e.state.fan_mode?` · ${a("fan")}: ${xe(a,`fan_${String(e.state.fan_mode)}`,String(e.state.fan_mode))}`:""]})]})}function xc(e){const t=j(Ye),{item:s,options:r,set:a,enabled:i}=Jn(e);return s?n.jsxs(v,{gap:1,children:[n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx(Xn,{item:s,t}),n.jsx(Qn,{props:e,item:s,enabled:i,set:a,t})]}),n.jsx(Dt,{item:s,options:r,enabled:i,set:a,t}),n.jsx(gr,{item:s,options:r,enabled:i,set:a,t,compact:!0})]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noClimate")})}function wc({state:e,options:t,enabled:s,set:r,t:a}){const i=ic.filter(o=>e[o]!==null&&e[o]!==void 0);return n.jsxs(n.Fragment,{children:[e.preset_mode!=null&&n.jsx(me,{title:a("presets"),choices:vc(a,t.preset_modes??[]),value:e.preset_mode,disabled:!s,optional:!0,onChange:o=>r({preset_mode:o??"none"})}),i.length>0&&n.jsxs(b,{component:"section","aria-label":a("switches"),children:[n.jsx(h,{variant:"overline",color:"text.secondary",component:"h3",sx:{lineHeight:2},children:a("switches")}),n.jsx(v,{direction:"row",gap:.5,flexWrap:"wrap",useFlexGap:!0,children:i.map(o=>n.jsx(Vs,{choice:yc(a,o),selected:e[o]===!0,disabled:!s,onClick:()=>r({[o]:e[o]!==!0})},o))})]})]})}const jc=Qa(["climate"]);function vr(e){return n.jsxs(v,{gap:2.5,children:[n.jsx(bn,{children:n.jsx(Ec,{...e})}),n.jsx(jc,{...e})]})}vr.panels=!0;function Ec(e){const t=j(Ye),{item:s,options:r,set:a,enabled:i}=Jn(e);if(!s)return n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noClimate")});const o=i&&s.state.on!==!1;return n.jsxs(v,{gap:2,children:[n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:2,flexWrap:"wrap",children:[n.jsx(Xn,{item:s,t,big:!0}),n.jsx(Dt,{item:s,options:r,enabled:i,set:a,t,big:!0}),n.jsx(Qn,{props:e,item:s,enabled:i,set:a,t,size:56})]}),n.jsxs(b,{sx:{display:"grid",gridTemplateColumns:{xs:"1fr",md:"1fr 1fr"},columnGap:4,rowGap:2,alignItems:"start"},children:[n.jsxs(v,{gap:2,children:[n.jsx(gr,{item:s,options:r,enabled:i,set:a,t}),n.jsx(wc,{state:s.state,options:r,enabled:o,set:a,t})]}),n.jsx(v,{gap:2,children:n.jsx(_c,{state:s.state,options:r,enabled:o,set:a,t})})]})]})}const Sc=Oe({kindLabel:{hu:Ye.hu.kind,en:Ye.en.kind},icon:(e,t)=>n.jsx(ur,{color:t&&ys(e)?"info":"disabled"}),isActive:ys,defaultSize:"medium",widgets:{small:bc,medium:kc,large:xc},FullView:vr,analytics:{stats:[{key:"on_seconds_total",label:{hu:"Bekapcsolt idő",en:"Time on"},unit:"duration"},{key:"switch_ons",label:{hu:"Bekapcsolások",en:"Times switched on"},unit:"count"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},unit:"percent"}],charts:[{key:"on_seconds",label:{hu:"Bekapcsolt idő",en:"Time on"},type:"bar",unit:"duration",color:"blue"}]},hardware:{protocols:["gree_local"],title:{hu:"Hogyan vezérli a vezérlő?",en:"How does the controller control it?"},paragraphs:[{hu:"A klíma Wi-Fi-modulja a helyi hálózaton, felhő és fiók nélkül fogadja a parancsokat (Gree-protokoll, UDP). A vezérlő magától megtalálja a hálózaton, párosításkor saját kulcsot kér tőle, utána néhány másodpercenként lekérdezi az állapotát: a távirányítóval vagy a gyártói appal tett változás így pár másodpercen belül látszik.",en:"The unit’s Wi-Fi module takes commands on the local network, without a cloud or account (the Gree protocol, UDP). The controller finds it on the network by itself, asks it for a key of its own when pairing, then reads its state every few seconds: a change made with the remote or the maker’s app shows within seconds."}]}}),Tc=z(n.jsx("path",{d:"M13 2v8h8c0-4.42-3.58-8-8-8m6.32 13.89C20.37 14.54 21 12.84 21 11H6.44l-.95-2H2v2h2.22s1.89 4.07 2.12 4.42c-1.1.59-1.84 1.75-1.84 3.08C4.5 20.43 6.07 22 8 22c1.76 0 3.22-1.3 3.46-3h2.08c.24 1.7 1.7 3 3.46 3 1.93 0 3.5-1.57 3.5-3.5 0-1.04-.46-1.97-1.18-2.61M8 20c-.83 0-1.5-.67-1.5-1.5S7.17 17 8 17s1.5.67 1.5 1.5S8.83 20 8 20m9 0c-.83 0-1.5-.67-1.5-1.5S16.17 17 17 17s1.5.67 1.5 1.5S17.83 20 17 20"}),"ChildFriendly"),zc=z(n.jsx("path",{d:"M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3z"}),"MusicNote"),Nc=z(n.jsx("path",{d:"M4.27 3 3 4.27l9 9v.28c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4v-1.73L19.73 21 21 19.73zM14 7h4V3h-6v5.18l2 2z"}),"MusicOff"),Ac=z(n.jsx("path",{d:"M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5z"}),"Shield"),Cc=z(n.jsx("path",{d:"M9 1h6v2H9zm10.03 6.39 1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61M13 14h-2V8h2z"}),"Timer"),Oc=z(n.jsx("path",{d:"M9 1h6v2H9zm4 7v2.17l6.98 6.98C20.63 15.91 21 14.5 21 13c0-2.12-.74-4.07-1.97-5.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-1.5 0-2.91.37-4.15 1.02L10.83 8zM2.81 2.81 1.39 4.22l3.4 3.4C3.67 9.12 3 10.98 3 13c0 4.97 4.02 9 9 9 2.02 0 3.88-.67 5.38-1.79l2.4 2.4 1.41-1.41z"}),"TimerOff"),wn=ye({hu:{kind:"Babahinta",noSwing:"Ez az eszköz nem jelent hintát.",unknown:"–",standby:"Készenlétben",standing:"Áll",moving:"Hintázik",stopping:"Megáll…",offline:"Nem elérhető",power:"{name} be/ki",start:"Indítás",stop:"Megállítás",confirmStart:"Koppints újra az indításhoz",pattern:"Mozgás",speed:"Sebesség",sound:"Hang",soundOn:"Hang be",soundOff:"Hang ki",track:"Hangsáv",volume:"Hangerő",timer:"Időzítő (erre a hintázásra)",timerOff:"Nincs (4 óra)",minutes:"{n} perc",autoOff:"Magától leáll {n} perc múlva",timerHint:"Ennyi perc múlva megáll (csak mozgás közben)",safety:"Biztonsági okból automatizálás nem kapcsolhatja be a hintát és nem indíthatja el a mozgását – ezt szándékosan nem engedjük. Ha a hinta már megy, minden más beállítása automatizálható.",pickerHint:"Csak akkor fut, ha a hinta már megy. Amit nem jelölsz ki, az nem változik.",stopMotion:"Mozgás leállítása",keepMotion:"Mozgás: nem változik",patternN:"Mozgás {n}",trackN:"Hang {n}"},en:{kind:"Baby swing",noSwing:"This device reports no swing.",unknown:"–",standby:"Standing by",standing:"Still",moving:"Swinging",stopping:"Stopping…",offline:"Not reachable",power:"{name} on/off",start:"Start",stop:"Stop",confirmStart:"Tap again to start",pattern:"Motion",speed:"Speed",sound:"Sound",soundOn:"Sound on",soundOff:"Sound off",track:"Sound track",volume:"Volume",timer:"Timer (this run)",timerOff:"None (4 h)",minutes:"{n} min",autoOff:"Stops by itself in {n} min",timerHint:"Stops after this many minutes (while it moves)",safety:"For safety, automations may not switch the swing on or start its motion – this is on purpose. While it runs, every other setting can be automated.",pickerHint:"Runs only while the swing is already running. What you leave unselected stays as it is.",stopMotion:"Stop the motion",keepMotion:"Motion: unchanged",patternN:"Motion {n}",trackN:"Sound {n}"}}),on=e=>{var t;return Number(((t=/_(\d+)$/.exec(e))==null?void 0:t[1])??NaN)},_s={1:"M4 9.5 a8 3.6 0 1 0 16 0 a8 3.6 0 1 0 -16 0",2:"M2.5 13 q2.6 -10 5.2 0 q2.6 -10 5.2 0 q2.6 -10 5.2 0",3:"M4.5 3.5 Q12 21 19.5 3.5",4:"M12 9.5 C9.5 4.5 3.5 4.5 3.5 9.5 C3.5 14.5 9.5 14.5 12 9.5 C14.5 4.5 20.5 4.5 20.5 9.5 C20.5 14.5 14.5 14.5 12 9.5",5:"M1.5 9.5 q2.6 -6 5.25 0 t5.25 0 t5.25 0 t5.25 0"};function yr({n:e,kind:t}){const s=Number.isFinite(e)?e:"?";return t==="motion"&&_s[e]?n.jsxs(rn,{viewBox:"0 0 24 24",children:[n.jsx("path",{d:_s[e],fill:"none",stroke:"currentColor",strokeWidth:1.9,strokeLinecap:"round",strokeLinejoin:"round"}),n.jsx("text",{x:12,y:23.2,textAnchor:"middle",fontSize:7.5,fontWeight:700,fontFamily:"inherit",fill:"currentColor",children:s})]}):n.jsxs(rn,{viewBox:"0 0 24 24",children:[t==="motion"?n.jsx("path",{d:"M4 7.5 Q12 1.5 20 7.5",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round"}):n.jsx("path",{d:"M10 1.5 v5.2 a1.9 1.9 0 1 1 -1.2 -1.75 V1.5 h4.2 v1.6 H10z"}),n.jsx("text",{x:12,y:21.5,textAnchor:"middle",fontSize:13,fontWeight:700,fontFamily:"inherit",fill:"currentColor",children:s})]})}const Ic=[0,15,30,60,120],Je="#7e57c2";function Dc({level:e}){return n.jsx(rn,{viewBox:"0 0 24 24",children:[1,2,3,4,5].map(t=>n.jsx("rect",{x:2+(t-1)*4.2,y:20-t*3.2,width:3,height:t*3.2+1,rx:1,opacity:t<=e?1:.25},t))})}const _r=(e,t)=>Number.isFinite(on(t))?e("patternN",{n:on(t)}):t,br=(e,t)=>Number.isFinite(on(t))?e("trackN",{n:on(t)}):t,kr=(e,t)=>t.map(s=>({value:s,icon:n.jsx(yr,{n:on(s),kind:"motion"}),label:_r(e,s),color:Je})),Rc=(e,t)=>t.map(s=>({value:s,icon:n.jsx(yr,{n:on(s),kind:"sound"}),label:br(e,s),color:Je})),mt=()=>[1,2,3,4,5].map(e=>({value:String(e),icon:n.jsx(Dc,{level:e}),label:String(e)})),xr=e=>Ic.map(t=>({value:String(t),icon:t?n.jsx(Cc,{}):n.jsx(Oc,{}),label:t?e("minutes",{n:t}):e("timerOff")}));function wr(e){for(const t of we(e).channels){const s=t.capabilities.find(r=>r.type==="swing");if(s)return{channel:t.index,item:s,viewOnly:t.access==="view"}}return null}function Rt(e){const[t,s]=f.useState({});f.useEffect(()=>{e.pending||s({})},[e.pending]);const r=wr(e.device),a=r?{...r.item,state:{...r.item.state,...t}}:null,i=(r==null?void 0:r.item.options)??{};return{item:a,options:i,set:l=>{r&&(s(c=>({...c,...l,...l.moving===!0?{on:!0}:{},...l.on===!1?{moving:!1,sound:!1}:{}})),e.send({action:"capability",params:{channel:r.channel,capability:"swing",instance:1,set:l}}))},enabled:_e(e)&&!(r!=null&&r.viewOnly),online:e.device.online!==!1}}const bs=e=>{var t;return((t=wr(e))==null?void 0:t.item.state.moving)===!0};function lt(e,t,s){return!s||t.on==null?e("offline"):t.on?t.stopping?e("stopping"):t.moving?e("moving"):e("standing"):e("standby")}function Pt({state:e,enabled:t,set:s,t:r,size:a=56,compact:i=!1}){const o=jn(),[l,c]=f.useState(!1),d=f.useRef(null);f.useEffect(()=>()=>{d.current&&window.clearTimeout(d.current)},[]);const u=e.moving===!0&&!e.stopping,p=()=>{if(u){s({moving:!1});return}if(!l){c(!0),d.current=window.setTimeout(()=>c(!1),4e3);return}d.current&&window.clearTimeout(d.current),c(!1),s({moving:!0})},y=u?o.palette.error.main:Je,m=r(u?"stop":l?"confirmStart":"start");return n.jsxs(v,{alignItems:"center",gap:.5,children:[n.jsx(be,{title:m,open:i&&l?!0:void 0,children:n.jsx("span",{children:n.jsx(ve,{"aria-label":m,onClick:p,disabled:!t||e.on==null,sx:{width:a,height:a,color:"#fff",bgcolor:l?Q(y,.65):y,boxShadow:l?`inset 0 0 0 3px ${Q("#fff",.75)}`:"none",animation:l?"swingArmed 1s ease-in-out infinite":"none","@keyframes swingArmed":{"50%":{opacity:.7}},"&:hover":{bgcolor:Q(y,.85)}},children:u?n.jsx(Fs,{}):n.jsx(sn,{})})})}),l&&!i&&n.jsx(h,{variant:"caption",color:"text.secondary",sx:{textAlign:"center",maxWidth:110,lineHeight:1.2},children:r("confirmStart")})]})}function Lt({props:e,state:t,enabled:s,set:r,t:a,size:i=40}){const o=jn(),l=t.on===!0;return n.jsx(ve,{"aria-label":a("power",{name:e.device.name}),"aria-pressed":l,disabled:!s||t.on==null,onClick:()=>r({on:!l}),sx:{width:i,height:i,bgcolor:l?Je:Q(o.palette.text.primary,.06),color:l?"#fff":"text.secondary","&:hover":{bgcolor:l?Q(Je,.85):Q(o.palette.text.primary,.12)}},children:n.jsx(wt,{})})}function Mt({state:e,online:t,t:s,big:r=!1,stacked:a=!1}){const i=e.on===!0?[e.moving?_r(s,String(e.pattern)):null,e.sound?br(s,String(e.track)):null].filter(Boolean).join(" · "):"";return a?n.jsxs(b,{sx:{minWidth:0},children:[n.jsx(h,{variant:"caption",component:"p",noWrap:!0,sx:{fontWeight:600},children:lt(s,e,t)}),i&&n.jsx(h,{variant:"caption",color:"text.secondary",component:"p",noWrap:!0,children:i})]}):r?n.jsxs(b,{sx:{minWidth:0},children:[n.jsx(h,{variant:"h4",component:"p",sx:{fontWeight:600,lineHeight:1.15},children:lt(s,e,t)}),i&&n.jsx(h,{variant:"caption",color:"text.secondary",children:i})]}):n.jsxs(h,{variant:"caption",color:"text.secondary",component:"p",noWrap:!0,sx:{minWidth:0},children:[n.jsx(b,{component:"span",sx:{fontWeight:600,color:"text.primary"},children:lt(s,e,t)}),i&&` · ${i}`]})}function Pc(e){const t=j(wn),{item:s,set:r,enabled:a,online:i}=Rt(e);return s?n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:.75,children:[n.jsx(Mt,{state:s.state,online:i,t,stacked:!0}),n.jsxs(v,{direction:"row",alignItems:"center",gap:.75,sx:{flexShrink:0},children:[n.jsx(Lt,{props:e,state:s.state,enabled:a,set:r,t,size:30}),n.jsx(Pt,{state:s.state,enabled:a,set:r,t,size:30,compact:!0})]})]}):n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noSwing")})}function Lc({state:e,enabled:t,set:s,t:r,caption:a=!0,size:i=44}){const o=e.sound===!0;return n.jsx(Vs,{choice:{value:"sound",icon:o?n.jsx(zc,{}):n.jsx(Nc,{}),label:r(o?"soundOn":"soundOff"),color:Je},selected:o,disabled:!t,onClick:()=>s({sound:!o}),caption:a,size:i})}function Mc(e){const t=j(wn),{item:s,options:r,set:a,enabled:i,online:o}=Rt(e);if(!s)return n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noSwing")});const l=i&&s.state.on===!0;return n.jsxs(v,{gap:.5,children:[n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:1,children:[n.jsx(Mt,{state:s.state,online:o,t}),n.jsxs(v,{direction:"row",alignItems:"center",gap:1,sx:{flexShrink:0},children:[n.jsx(Lt,{props:e,state:s.state,enabled:i,set:a,t,size:36}),n.jsx(Pt,{state:s.state,enabled:i,set:a,t,size:36,compact:!0})]})]}),n.jsx(me,{title:t("pattern"),choices:kr(t,r.patterns??[]),value:s.state.pattern,caption:!1,size:32,disabled:!l,onChange:c=>c&&a({pattern:c})}),n.jsx(me,{title:t("speed"),choices:mt(),value:String(s.state.speed),caption:!1,size:32,disabled:!l,onChange:c=>c&&a({speed:Number(c)})}),n.jsx(me,{choices:xr(t),value:String(s.state.timer??0),caption:!1,size:32,disabled:!l||s.state.moving!==!0,onChange:c=>c!==null&&a({timer:Number(c)})})]})}function Fc({t:e}){return n.jsxs(v,{direction:"row",gap:1,alignItems:"flex-start",sx:{p:1.5,borderRadius:2,bgcolor:t=>Q(t.palette.info.main,.08)},children:[n.jsx(Ac,{color:"info",fontSize:"small",sx:{mt:.25}}),n.jsx(h,{variant:"body2",color:"text.secondary",children:e("safety")})]})}function Hc(e){const t=j(wn),{item:s,options:r,set:a,enabled:i,online:o}=Rt(e);if(!s)return n.jsx(h,{variant:"body2",color:"text.secondary",children:t("noSwing")});const l=s.state,c=i&&l.on===!0;return n.jsxs(v,{gap:2,children:[n.jsxs(v,{direction:"row",alignItems:"center",justifyContent:"space-between",gap:2,flexWrap:"wrap",children:[n.jsxs(b,{children:[n.jsx(Mt,{state:l,online:o,t,big:!0}),typeof l.auto_off=="number"&&l.moving===!0&&n.jsx(h,{variant:"caption",color:"text.secondary",component:"p",children:t("autoOff",{n:l.auto_off})})]}),n.jsxs(v,{direction:"row",alignItems:"center",gap:2,children:[n.jsx(Pt,{state:l,enabled:i,set:a,t,size:64}),n.jsx(Lt,{props:e,state:l,enabled:i,set:a,t})]})]}),n.jsxs(b,{sx:{display:"grid",gridTemplateColumns:{xs:"1fr",md:"1fr 1fr"},columnGap:4,rowGap:2,alignItems:"start"},children:[n.jsxs(v,{gap:2,children:[n.jsx(me,{title:t("pattern"),choices:kr(t,r.patterns??[]),value:l.pattern,disabled:!c,onChange:d=>d&&a({pattern:d})}),n.jsx(me,{title:t("speed"),choices:mt(),value:String(l.speed),disabled:!c,onChange:d=>d&&a({speed:Number(d)}),size:40}),n.jsx(me,{title:t("timer"),choices:xr(t),value:String(l.timer??0),disabled:!c||l.moving!==!0,onChange:d=>d!==null&&a({timer:Number(d)}),size:40})]}),n.jsxs(v,{gap:2,children:[n.jsxs(b,{children:[n.jsx(h,{variant:"overline",color:"text.secondary",component:"h3",sx:{lineHeight:2},children:t("sound")}),n.jsx(Lc,{state:l,enabled:c,set:a,t})]}),n.jsx(me,{title:t("track"),choices:Rc(t,r.tracks??[]),value:l.sound?l.track:null,disabled:!c,onChange:d=>d&&a({track:d,...l.sound?{}:{sound:!0}})}),n.jsx(me,{title:t("volume"),choices:mt(),value:String(l.volume),disabled:!c,onChange:d=>d&&a({volume:Number(d)}),size:40})]})]}),n.jsx(Fc,{t})]})}const Vc=Oe({kindLabel:{hu:wn.hu.kind,en:wn.en.kind},icon:(e,t)=>n.jsx(Tc,{sx:{color:t&&bs(e)?Je:"action.disabled"}}),isActive:bs,defaultSize:"large",widgets:{small:Pc,large:Mc},FullView:Hc,analytics:{stats:[{key:"on_seconds_total",label:{hu:"Bekapcsolt idő",en:"Time on"},unit:"duration"},{key:"switch_ons",label:{hu:"Bekapcsolások",en:"Times switched on"},unit:"count"},{key:"availability_pct",label:{hu:"Elérhetőség",en:"Availability"},unit:"percent"}],charts:[{key:"on_seconds",label:{hu:"Bekapcsolt idő",en:"Time on"},type:"bar",unit:"duration",color:"blue"}]},hardware:{protocols:["bluetooth_le"],title:{hu:"Hogyan vezérli a vezérlő?",en:"How does the controller control it?"},paragraphs:[{hu:"A hinta Bluetooth-on, helyben kapcsolódik a vezérlőhöz: felhő, fiók és párosítás nélkül. A hinta másodpercenként magától jelenti az állapotát, így a paneljén tett változás is azonnal látszik. A vezérlőnek a hinta közelében kell lennie (Bluetooth-hatótáv).",en:"The swing connects to the controller locally over Bluetooth: no cloud, account or pairing. It reports its state every second by itself, so a change made on its panel shows at once. The controller must be near the swing (Bluetooth range)."}]}}),Wc={"capability:light":cl,"capability:switch":Wi,"capability:switches":gl,"capability:media":nl,"capability:sensors":Sl,"capability:player":Fl,"capability:lights":$l,"capability:climate":Sc,"capability:swing":Vc},Uc=[[/must be a list of ids/,"err.ids"],[/unknown options/,"err.options"],[/device class/,"err.deviceClass"],[/id must be lower case/,"err.id"],[/twice/,"err.twice"],[/min|max|step|range/,"err.range"]];function Bc(e,t){var s;return e(((s=Uc.find(([r])=>r.test(t)))==null?void 0:s[1])??"err.other")}function $c(e,t){const s=`refusal.${t}`;return s in Kc?e(s):e("refusal.other")}const Kc=Object.fromEntries(["invalid_value","unsupported","protocol_error","unreachable"].map(e=>[`refusal.${e}`,!0]));function Gc({problem:e}){const t=j(cn);return n.jsxs(ee,{severity:"error",children:[Bc(t,e),n.jsxs(h,{variant:"caption",component:"div",color:"text.secondary",mt:.5,children:[t("original"),": ",e]})]})}const Ft=e=>e.channels;function ks(e,t,s,r){const a=qc(e,eo(e.driver,t,r),s);return no({edges:[{devices:[a]}]},r).edges[0].devices[0]}function qc(e,t,s){const r=e.channels.length>1,a=e.channels.map(c=>({...c,...c.name?{name:c.name}:r?{name:c.label??s(c.index)}:{}})),i=a.flatMap(c=>c.capabilities),o=i.map(c=>{var d;return(d=c.state)==null?void 0:d.on}).find(c=>typeof c=="boolean"),l=i.some(c=>c.type==="light");return{id:e.id,name:t,kind:l?"lamp":"switch",driver:e.driver,online:e.online??!0,...typeof o=="boolean"?{on:o}:{},channels:a}}function Yc(e,t){const{action:s,params:r}=t,a=Ft(e);if(s==="capability"&&r)return{channel:Number(r.channel),capability:String(r.capability),instance:Number(r.instance??1),command:r.action?{action:r.action,args:r.args??{}}:{set:r.set??{}}};if(typeof t.on=="boolean")for(const i of a){const o=i.capabilities.find(l=>"on"in l.state);if(o)return{channel:i.index,capability:o.type,instance:o.instance??1,command:{set:{on:t.on}}}}for(const i of a){const o=i.capabilities.find(l=>{var c,d;return s&&((d=(c=oo.capabilities[l.type.split(":")[0]])==null?void 0:c.actions)==null?void 0:d[s])});if(o&&s)return{channel:i.index,capability:o.type,instance:o.instance??1,command:{action:s,args:r??{}}}}return null}function Jc(e,t){const s=to(Wc,e);if(s!==Xt)return{...s,kindLabel:t};const r=Ft(e),a=r.reduce((o,l)=>o+l.capabilities.length,0),i=r.some(o=>o.capabilities.filter(l=>(l.category??"main")==="main").length>1);return{...so(Xt),kindLabel:t,defaultSize:i||a>2?"large":"medium"}}const ht=["manifest.json","models.json","protocol.py","connection.py","driver.py","mock.py","fixtures/state.json","strings.hu.json","diagnostics.py","__main__.py","__init__.py","NOTES.md"];function xs(e,t){const s=e instanceof Error?e.message:String(e),r=s.trim().split(`
`),a=[...s.matchAll(new RegExp(`File "[^"]*/drivers/${t}/([^"]+)", line (\\d+)`,"g"))],i=a[a.length-1],l=s.match(new RegExp(`File "[^"]*/drivers/${t}/([^"]+)", line (\\d+)\\n[\\s\\S]*SyntaxError`))??i;return{summary:r[r.length-1],trace:s,...l?{file:l[1],line:Number(l[2])}:{}}}function Xc(e,t){const s={};for(const r of["manifest.json","models.json"]){if(!(r in t))return`${r}: missing`;try{s[r]=JSON.parse(t[r])}catch(a){return`${r}: not JSON (${a.message})`}}return e.validate(s["manifest.json"],s["models.json"])}function jr(e,t,s){return`vscode://file/${e.replace(/\\/g,"/").replace(/\/$/,"")}/${t}${s?`:${s}`:""}`}function Qc(e){return[...ht.filter(t=>t in e),...Object.keys(e).filter(t=>!ht.includes(t)).sort()]}function Zc({python:e,driverId:t,files:s,name:r,kindLabel:a,keepState:i=!1,model:o}){const l=j(cn),{language:c}=ze(),d=f.useMemo(()=>Xc(e,s),[e,s]);f.useMemo(()=>{let N=null;try{N=JSON.parse(s["strings.hu.json"])}catch{}Za(t,N)},[t,s]);const u=N=>l("channelTitle",{number:N}),[p,y]=f.useState(null),[m,g]=f.useState(null),[_,x]=f.useState([]),[E,O]=f.useState(0),S=f.useRef(!1),k=f.useRef(void 0);f.useEffect(()=>{if(d===null)try{const N=S.current&&k.current===o,R=e.start(t,s,i&&N,o);k.current=o,y(ks(R.device,r,u,c)),g(null),S.current=!0}catch(N){g(xs(N,t))}},[e,t,s,r,d,i,E,c,o]);const A=N=>{if(!p)return;const R=Yc(p,N);if(!R){x(K=>[{text:`? ${JSON.stringify(N)}`,ok:!1},...K].slice(0,50));return}let B;try{B=e.command(R.channel,R.capability,R.instance,R.command)}catch(K){g(xs(K,t));return}const q=`${R.capability}${R.instance>1?`#${R.instance}`:""} ${JSON.stringify(R.command)}`,Y=B.messages.map(K=>({ok:!0,text:`→ ${JSON.stringify(K)}`}));B.ok&&y(ks(B.device,r,u,c));const W=B.ok?{ok:!0,text:`✓ ${q} · ${l("accepted")}`}:{ok:!1,text:`✗ ${q} · ${l("refused")}: ${$c(l,B.error)} (${B.detail})`};x(K=>[W,...Y.reverse(),...K].slice(0,50))},P=p?Jc(p,a):null,I=p&&Ft(p).some(N=>N.capabilities.some(R=>R.type==="camera"))?{snapshot:async()=>e.snapshot(),events:async()=>e.eventPictures(),eventPicture:async N=>e.eventPicture(N)}:void 0,M=p?{device:p,online:p.online!==!1,pending:!1,send:A,camera:I}:null;return{problem:d,failure:m,device:p,definition:P,view:M,log:_,reset:()=>{S.current=!1,x([]),O(N=>N+1)}}}function ed({run:e}){const t=j(cn),[s,r]=f.useState(null),[a,i]=f.useState(!1),{device:o,definition:l,view:c}=e;return!o||!l||!c?null:n.jsxs(n.Fragment,{children:[n.jsx(b,{sx:{"& > section":{mb:0},opacity:e.failure||e.problem?.5:1},children:n.jsx(mi,{title:t("simulatedController"),controllerId:"sim-controller",online:!0,children:n.jsx(ro,{size:s??l.defaultSize,children:n.jsx(ao,{definition:l,view:c,name:o.name,size:s??l.defaultSize,onSizeChange:r,onOpen:()=>i(!0)})})})}),n.jsx(Vn,{fullScreen:!0,open:a,onClose:()=>i(!1),children:n.jsx(b,{sx:{p:{xs:2,sm:3},bgcolor:"background.default",minHeight:"100%"},children:n.jsx(Ri,{definition:l,name:o.name,locationName:t("simulatedController"),view:c,onBack:()=>i(!1)})})})]})}function nd({log:e,height:t}){const s=j(cn);return n.jsx(b,{component:"pre",sx:{m:0,p:1.5,height:t,boxSizing:"border-box",fontSize:12,borderRadius:1,bgcolor:"action.hover",overflow:"auto",whiteSpace:"pre-wrap",wordBreak:"break-word"},children:e.length?e.map((r,a)=>n.jsx(b,{component:"span",sx:{display:"block",color:r.ok?r.text.startsWith("→")?"text.secondary":"text.primary":"error.main"},children:r.text},a)):s("logEmpty")})}function td({failure:e,folder:t,action:s}){const r=j(cn),a=e.file&&e.line?r("where",{file:e.file,line:e.line}):null;return n.jsxs(ee,{severity:"error",icon:n.jsx(Ws,{}),action:s,children:[n.jsxs(h,{fontWeight:650,children:[r("pythonError"),a?` · ${a}`:""]}),n.jsx(h,{variant:"body2",sx:{fontFamily:"monospace"},children:e.summary}),t&&e.file&&n.jsx(Cn,{href:jr(t,e.file,e.line),variant:"body2",children:r("openInVSCode")}),n.jsxs(b,{component:"details",sx:{mt:1},children:[n.jsx("summary",{style:{cursor:"pointer"},children:r("trace")}),n.jsx(b,{component:"pre",sx:{m:0,mt:1,fontSize:11.5,whiteSpace:"pre-wrap"},children:e.trace})]})]})}function Vd({python:e,driverId:t,files:s,name:r,kindLabel:a,folder:i,actions:o,keepState:l=!1}){const c=j(cn),d=f.useMemo(()=>{try{return JSON.parse(s["models.json"]).models.map(O=>O.name).filter(O=>typeof O=="string")}catch{return[]}},[s]),[u,p]=f.useState(null),y=u&&d.includes(u)?u:d[0],m=Zc({python:e,driverId:t,files:s,name:y??r,kindLabel:a,keepState:l,model:y}),[g,_]=f.useState(ht[0]),x=Qc(s),E=x.includes(g)?g:x[0];return n.jsxs(v,{gap:3,children:[m.problem!==null&&n.jsx(Gc,{problem:m.problem}),m.failure&&n.jsx(td,{failure:m.failure,folder:i}),m.device&&n.jsxs(n.Fragment,{children:[n.jsxs(v,{direction:{xs:"column",sm:"row"},gap:2,alignItems:{sm:"center"},children:[d.length>1&&n.jsx(ne,{select:!0,size:"small",label:c("modelPick"),value:y,sx:{minWidth:280},onChange:O=>p(O.target.value),children:d.map(O=>n.jsx(De,{value:O,children:O},O))}),n.jsx(h,{color:"text.secondary",children:c("simulatedHint")})]}),n.jsxs(b,{sx:{display:"grid",gap:2,gridTemplateColumns:{xs:"1fr",md:"2fr 1fr"},alignItems:"start"},children:[n.jsx(ed,{run:m}),n.jsxs(b,{sx:{minWidth:0},children:[n.jsxs(v,{direction:"row",alignItems:"center",mb:1,children:[n.jsx(h,{variant:"subtitle2",sx:{flex:1},children:c("log")}),l&&n.jsx(U,{size:"small",onClick:m.reset,children:c("reset")})]}),n.jsx(nd,{log:m.log,height:160}),n.jsx(h,{variant:"caption",color:"text.secondary",display:"block",mt:1,children:c("pythonReady",{version:e.version,seconds:e.seconds.toFixed(1)})})]})]})]}),n.jsxs(b,{sx:{minWidth:0},children:[n.jsxs(v,{direction:"row",alignItems:"center",gap:1,mb:.5,flexWrap:"wrap",useFlexGap:!0,children:[n.jsx(h,{variant:"subtitle1",fontWeight:650,children:c("files")}),m.problem===null?n.jsx(ke,{size:"small",color:"success",variant:"outlined",icon:n.jsx(fi,{}),label:c("valid")}):n.jsx(ke,{size:"small",color:"error",variant:"outlined",icon:n.jsx(Ws,{}),label:c("invalid")}),n.jsx(b,{sx:{flex:1}}),o]}),n.jsx(h,{variant:"body2",color:"text.secondary",mb:1,children:c("filesHint")}),n.jsx(Is,{value:E,onChange:(O,S)=>_(S),variant:"scrollable",scrollButtons:"auto",sx:{borderBottom:1,borderColor:"divider",minHeight:36,"& .MuiTab-root":{minHeight:36,textTransform:"none",fontFamily:"monospace",fontSize:12.5}},children:x.map(O=>n.jsx(Ds,{value:O,label:O},O))}),n.jsxs(v,{direction:"row",alignItems:"center",gap:1,mt:1,children:[n.jsxs(h,{variant:"caption",color:"text.secondary",sx:{flex:1},children:["drivers/",t,"/",E]}),i&&E&&n.jsx(Cn,{href:jr(i,E),variant:"caption",children:c("openInVSCode")})]}),n.jsx(b,{component:"pre",sx:{m:0,p:1.5,fontSize:12,borderRadius:1,bgcolor:"action.hover",overflow:"auto",maxHeight:420},children:E?s[E]:""})]})]})}const sd=`"""Drivers of real devices: how a controller finds, reads and switches a device of one make."""
`,rd=`"""The common base of every driver: catalogue, address, device model, errors, base classes, mock base, schema.

See docs/driver-standard.md.
"""
`,ad=`"""The structured address of one capability (or one of its properties): device -> channel -> capability.

The text form (\`d-123/2/switch\`, \`d-123/2/switch/on\`, \`d-9/1/sensor:temperature#2/value\`) is only for display
and URLs; code passes \`Address\` objects or their dict form and never parses names apart.
"""

import builtins
import re
from dataclasses import dataclass

DEVICE_ID = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]{0,63}")
CAPABILITY = re.compile(r"[a-z][a-z_]{0,31}(:[a-z][a-z0-9_]{0,31})?")
PROPERTY = re.compile(r"[a-z][a-z0-9_]{0,31}")
# A Hue Bridge: lights by number, rooms from 1000, sensors from 2000, the bridge 3000, MotionAware areas from 4001,
# a gradient light's points from 5000.
MAX_CHANNEL = 8192
MAX_INSTANCE = 1024


@dataclass(frozen=True)
class Address:
    device: str
    channel: int
    capability: str
    instance: int = 1
    property: str | None = None

    def __post_init__(self):
        if not isinstance(self.device, str) or not DEVICE_ID.fullmatch(self.device):
            raise ValueError("Invalid device id in address")
        if type(self.channel) is not int or not 1 <= self.channel <= MAX_CHANNEL:
            raise ValueError("Invalid channel in address")
        if not isinstance(self.capability, str) or not CAPABILITY.fullmatch(self.capability):
            raise ValueError("Invalid capability in address")
        if type(self.instance) is not int or not 1 <= self.instance <= MAX_INSTANCE:
            raise ValueError("Invalid capability instance in address")
        if self.property is not None and (not isinstance(self.property, str) or not PROPERTY.fullmatch(self.property)):
            raise ValueError("Invalid property in address")

    @builtins.property  # (the field \`property\` hides the built-in here)
    def base(self):
        """The catalogue type of the capability: \`sensor\` for \`sensor:temperature\`."""
        return self.capability.split(":", 1)[0]

    def capability_address(self):
        """The same address without the property."""
        return Address(self.device, self.channel, self.capability, self.instance)

    def with_property(self, name):
        return Address(self.device, self.channel, self.capability, self.instance, name)

    def __str__(self):
        capability = self.capability if self.instance == 1 else "%s#%d" % (self.capability, self.instance)
        text = "%s/%d/%s" % (self.device, self.channel, capability)
        return text + "/" + self.property if self.property else text

    def to_dict(self):
        value = {"device": self.device, "channel": self.channel, "capability": self.capability}
        if self.instance != 1:
            value["instance"] = self.instance
        if self.property:
            value["property"] = self.property
        return value

    @classmethod
    def from_dict(cls, value):
        if not isinstance(value, dict) or not set(value) <= {"device", "channel", "capability", "instance", "property"}:
            raise ValueError("Invalid address")
        return cls(value.get("device"), value.get("channel"), value.get("capability"), value.get("instance", 1),
                   value.get("property"))

    @classmethod
    def parse(cls, text):
        """The text form back into an address (only for URLs and display input)."""
        if not isinstance(text, str) or len(text) > 200:
            raise ValueError("Invalid address")
        parts = text.split("/")
        if len(parts) not in (3, 4) or not parts[1].isdigit() or parts[1].startswith("0"):
            raise ValueError("Invalid address")
        capability, _, instance = parts[2].partition("#")
        if instance and (not instance.isdigit() or instance.startswith("0")):
            raise ValueError("Invalid address")
        return cls(parts[0], int(parts[1]), capability, int(instance) if instance else 1,
                   parts[3] if len(parts) == 4 else None)
`,od=`"""Bluetooth through an ESPHome Bluetooth proxy: a small ESP32 near the device that the controller reaches over the
network (the way Home Assistant reaches far Bluetooth devices). Nothing to install: the ESPHome native API is spoken
here (plaintext, or encrypted with the device's API key: Noise_NNpsk0_25519_ChaChaPoly_SHA256 on the \`cryptography\`
package the controller already has).

- \`NoiseHandshake\`: the Noise pattern, both sides (the simulated proxy answers with the responder).
- \`ProxyLink\`: one lasting connection to one proxy (a reader thread): what it hears (advertisements), its free
  connection slots, and the GATT calls of an active connection through it (connect, services, write, notify).
- The routes: every connected proxy link is registered here; \`route(address)\` names the proxy that heard a
  Bluetooth address lately (the strongest), \`heard()\` lists what the proxies hear (for the shared discovery).
- \`ProxyBleClient\`: the part of bleak's BleakClient the Bluetooth drivers use (connect, services, write_gatt_char,
  start_notify, stop_notify, disconnect), through a proxy link, for an asyncio loop.

Protocol knowledge from ESPHome's api.proto and aioesphomeapi / bleak-esphome (read only, nothing copied):
messages are framed as 0x00 <varint size> <varint type> <protobuf> (plaintext) or 0x01 <u16 size> <encrypted
<u16 type> <u16 size> <protobuf>> (Noise). See drivers/esphome_proxy/NOTES.md.
"""

import asyncio
import base64
import binascii
import hashlib
import hmac
import socket
import threading
import time

from drivers._core import protobuf
from drivers._core.errors import DriverError

PORT = 6053
CLIENT_INFO = "Perecix Home"
API_VERSION = (1, 10)
NOISE_NAME = b"Noise_NNpsk0_25519_ChaChaPoly_SHA256"
NOISE_PROLOGUE = b"NoiseAPIInit\\x00\\x00"
CONNECT_SECONDS = 10       # the TCP connection, the handshake and the hello
REQUEST_SECONDS = 10       # an answer to one request
BLE_CONNECT_SECONDS = 20   # a Bluetooth connection through the proxy
PING_SECONDS = 20          # a ping when nothing came for this long (the proxy drops a silent client)
HEARD_SECONDS = 300        # an advertisement heard this long ago still routes its address through the proxy

# Message types (api.proto \`option (id)\`).
HELLO_REQUEST, HELLO_RESPONSE, AUTH_REQUEST, AUTH_RESPONSE = 1, 2, 3, 4
DISCONNECT_REQUEST, DISCONNECT_RESPONSE, PING_REQUEST, PING_RESPONSE = 5, 6, 7, 8
DEVICE_INFO_REQUEST, DEVICE_INFO_RESPONSE = 9, 10
SUBSCRIBE_ADVERTISEMENTS, ADVERTISEMENT, DEVICE_REQUEST, DEVICE_CONNECTION = 66, 67, 68, 69
GET_SERVICES, SERVICES, SERVICES_DONE, READ, READ_RESPONSE, WRITE = 70, 71, 72, 73, 74, 75
WRITE_DESCRIPTOR, NOTIFY, NOTIFY_DATA, SUBSCRIBE_FREE, FREE, GATT_ERROR = 77, 78, 79, 80, 81, 82
WRITE_RESPONSE, NOTIFY_RESPONSE, UNSUBSCRIBE_ADVERTISEMENTS, RAW_ADVERTISEMENTS = 83, 84, 87, 93
# BluetoothProxyFeature bits (DeviceInfoResponse.bluetooth_proxy_feature_flags).
FEATURE_PASSIVE_SCAN, FEATURE_ACTIVE_CONNECTIONS, FEATURE_REMOTE_CACHING = 1, 2, 4
FEATURE_RAW_ADVERTISEMENTS = 32
SUBSCRIBE_RAW = 1  # BluetoothProxySubscriptionFlag.RAW_ADVERTISEMENTS
# BluetoothDeviceRequestType.
REQUEST_DISCONNECT, REQUEST_CONNECT_V3_WITH_CACHE, REQUEST_CONNECT_V3_WITHOUT_CACHE = 1, 4, 5
# GATT characteristic properties (Bluetooth Core) -> bleak's names.
PROPERTIES = ((0x01, "broadcast"), (0x02, "read"), (0x04, "write-without-response"), (0x08, "write"),
              (0x10, "notify"), (0x20, "indicate"), (0x40, "authenticated-signed-writes"), (0x80, "extended-properties"))
CCCD = "00002902-0000-1000-8000-00805f9b34fb"
BASE_UUID = "-0000-1000-8000-00805f9b34fb"


# ---- protobuf as ESPHome uses it ---------------------------------------------------------------------------------

def _varint(value):
    value &= (1 << 64) - 1  # a negative int32 / int64 as protobuf writes it (ten bytes)
    out = bytearray()
    while True:
        byte = value & 0x7F
        value >>= 7
        out.append(byte | (0x80 if value else 0))
        if not value:
            return bytes(out)


def zigzag(value):
    return (value << 1) ^ (value >> 63)


def unzigzag(value):
    return (value >> 1) ^ -(value & 1)


def signed32(value):
    value &= 0xFFFFFFFF
    return value - (1 << 32) if value & 0x80000000 else value


def encode(fields):
    """[(field number, int | bool | str | bytes)] -> protobuf bytes (in the order given; ints as varints)."""
    out = bytearray()
    for number, value in fields:
        if isinstance(value, (bool, int)):
            out += _varint(number << 3) + _varint(int(value))
        else:
            data = value.encode("utf-8") if isinstance(value, str) else bytes(value)
            out += _varint(number << 3 | 2) + _varint(len(data)) + data
    return bytes(out)


def numbers(values):
    """A repeated integer field's values: each one written alone, or packed into one byte string (proto3's default)."""
    found = []
    for value in values or []:
        if isinstance(value, int):
            found.append(value)
            continue
        offset = 0
        while offset < len(value):
            number = shift = 0
            while True:
                byte = value[offset]
                offset += 1
                number |= (byte & 0x7F) << shift
                shift += 7
                if not byte & 0x80:
                    break
            found.append(number)
    return found


def mac_text(address):
    """A 48-bit address (uint64) -> "AA:BB:CC:DD:EE:FF"."""
    return ":".join("%02X" % ((address >> shift) & 0xFF) for shift in range(40, -8, -8))


def mac_number(text):
    """"AA:BB:CC:DD:EE:FF" (or with dashes) -> the uint64 the proxy takes; ValueError for anything else."""
    parts = text.replace("-", ":").split(":")
    if len(parts) != 6:
        raise ValueError("not a Bluetooth address: %r" % (text,))
    return int("".join("%02x" % int(part, 16) for part in parts), 16)


def uuid_text(longs, short):
    """A GATT UUID as ESPHome sends it (two uint64s, or a 16/32-bit short one) -> its lower-case text."""
    if short:
        return ("%04x" % short if short <= 0xFFFF else "%08x" % short).rjust(8, "0") + BASE_UUID
    if len(longs) == 2:
        value = "%016x%016x" % (longs[0], longs[1])
        return "%s-%s-%s-%s-%s" % (value[:8], value[8:12], value[12:16], value[16:20], value[20:])
    return None


def uuid_longs(text):
    """The other way (the simulated proxy): a UUID's text -> its two uint64s."""
    value = text.replace("-", "")
    return [int(value[:16], 16), int(value[16:], 16)]


def local_name(data):
    """A raw advertisement's (or scan response's) AD structures -> its complete or shortened local name, or None."""
    name, offset = None, 0
    while offset + 1 < len(data):
        size = data[offset]
        if size == 0:
            break
        kind, value = data[offset + 1], data[offset + 2:offset + 1 + size]
        if kind == 0x09:
            return value.decode("utf-8", "replace")
        if kind == 0x08:
            name = value.decode("utf-8", "replace")
        offset += 1 + size
    return name


def advertisement_data(name):
    """The simulated proxy's side: flags and a complete local name as AD structures."""
    raw = name.encode("utf-8")[:29]
    return bytes([2, 0x01, 0x06, len(raw) + 1, 0x09]) + raw


def device_info(fields):
    """DeviceInfoResponse -> {"name", "mac", "esphome_version", "model", "manufacturer", "friendly_name",
    "features", "bluetooth_mac"}."""
    text = lambda number: protobuf.text(protobuf.first(fields, number, b"")) or None  # noqa: E731
    return {"name": text(2), "mac": text(3), "esphome_version": text(4), "model": text(6), "manufacturer": text(12),
            "friendly_name": text(13), "features": protobuf.first(fields, 15, 0) or 0, "bluetooth_mac": text(18)}


def services(fields_list):
    """BluetoothGATTGetServicesResponse messages -> [{"uuid", "handle", "characteristics": [{"uuid", "handle",
    "properties": [names], "descriptors": [{"uuid", "handle"}]}]}]."""
    found = []
    for fields in fields_list:
        for raw in fields.get(2, []):
            service = protobuf.decode(raw)
            item = {"uuid": uuid_text(numbers(service.get(1)), protobuf.first(service, 4, 0)),
                    "handle": protobuf.first(service, 2, 0), "characteristics": []}
            for raw_char in service.get(3, []):
                char = protobuf.decode(raw_char)
                bits = protobuf.first(char, 3, 0)
                item["characteristics"].append({
                    "uuid": uuid_text(numbers(char.get(1)), protobuf.first(char, 5, 0)),
                    "handle": protobuf.first(char, 2, 0),
                    "properties": [name for bit, name in PROPERTIES if bits & bit],
                    "descriptors": [{"uuid": uuid_text(numbers(desc.get(1)), protobuf.first(desc, 3, 0)),
                                     "handle": protobuf.first(desc, 2, 0)}
                                    for desc in map(protobuf.decode, char.get(4, []))]})
            found.append(item)
    return found


# ---- Noise_NNpsk0_25519_ChaChaPoly_SHA256 ------------------------------------------------------------------------

def decode_key(text):
    """The API encryption key as ESPHome shows it (base64 of 32 bytes) -> its bytes; ValueError when it is not one."""
    try:
        raw = binascii.a2b_base64((text or "").strip())
    except (binascii.Error, ValueError):
        raise ValueError("not a base64 key")
    if len(raw) != 32:
        raise ValueError("the key is not 32 bytes")
    return raw


def _hmac(key, data):
    return hmac.new(key, data, hashlib.sha256).digest()


def _hkdf(chaining_key, material, count):
    temp = _hmac(chaining_key, material)
    out, last = [], b""
    for index in range(1, count + 1):
        last = _hmac(temp, last + bytes([index]))
        out.append(last)
    return out


def _nonce(number):
    return b"\\x00\\x00\\x00\\x00" + number.to_bytes(8, "little")


class CipherState:
    """One direction's ChaCha20-Poly1305 key and its counter."""

    def __init__(self, key):
        from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
        self.cipher, self.n = ChaCha20Poly1305(key), 0

    def encrypt(self, data, ad=b""):
        out = self.cipher.encrypt(_nonce(self.n), bytes(data), ad or None)
        self.n += 1
        return out

    def decrypt(self, data, ad=b""):
        from cryptography.exceptions import InvalidTag
        try:
            out = self.cipher.decrypt(_nonce(self.n), bytes(data), ad or None)
        except InvalidTag:
            raise DriverError("auth_failed", "the encrypted message does not open with this key")
        self.n += 1
        return out


class NoiseHandshake:
    """The NNpsk0 handshake (-> psk, e; <- e, ee), as the initiator (the controller) or the responder (the simulated
    proxy). \`ephemeral\`: a fixed private key (the test vectors), else a new one."""

    def __init__(self, psk, initiator=True, prologue=NOISE_PROLOGUE, ephemeral=None):
        from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
        self.initiator, self.psk = initiator, psk
        self.h = NOISE_NAME.ljust(32, b"\\x00") if len(NOISE_NAME) <= 32 else hashlib.sha256(NOISE_NAME).digest()
        self.ck, self.k, self.n = self.h, None, 0
        self.e = X25519PrivateKey.from_private_bytes(ephemeral) if ephemeral else X25519PrivateKey.generate()
        self.re = None
        self._mix_hash(prologue)

    def _public(self):
        from cryptography.hazmat.primitives import serialization
        return self.e.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)

    def _mix_hash(self, data):
        self.h = hashlib.sha256(self.h + bytes(data)).digest()

    def _mix_key(self, material):
        self.ck, key = _hkdf(self.ck, material, 2)
        self.k, self.n = key, 0

    def _mix_key_and_hash(self, material):
        self.ck, temp_h, key = _hkdf(self.ck, material, 3)
        self._mix_hash(temp_h)
        self.k, self.n = key, 0

    def _cipher(self):
        state = CipherState(self.k)
        state.n = self.n
        return state

    def _encrypt_and_hash(self, payload):
        if self.k is None:
            out = bytes(payload)
        else:
            state = self._cipher()
            out = state.encrypt(payload, self.h)
            self.n = state.n
        self._mix_hash(out)
        return out

    def _decrypt_and_hash(self, data):
        if self.k is None:
            out = bytes(data)
        else:
            state = self._cipher()
            out = state.decrypt(data, self.h)
            self.n = state.n
        self._mix_hash(data)
        return out

    def _ephemeral(self, public):
        self._mix_hash(public)
        self._mix_key(public)  # a PSK handshake mixes its ephemeral keys into the key too

    def _dh(self):
        from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PublicKey
        return self.e.exchange(X25519PublicKey.from_public_bytes(self.re))

    def write_first(self, payload=b""):
        """The initiator's message: psk, e (and the payload, encrypted)."""
        self._mix_key_and_hash(self.psk)
        public = self._public()
        self._ephemeral(public)
        return public + self._encrypt_and_hash(payload)

    def read_first(self, message):
        """The responder reads the initiator's message -> its payload; DriverError("auth_failed") for another key."""
        if len(message) < 48:
            raise DriverError("protocol_error", "the handshake's first message is too short")
        self._mix_key_and_hash(self.psk)
        self.re = bytes(message[:32])
        self._ephemeral(self.re)
        return self._decrypt_and_hash(message[32:])

    def write_second(self, payload=b""):
        """The responder's message: e, ee (and the payload, encrypted)."""
        public = self._public()
        self._ephemeral(public)
        self._mix_key(self._dh())
        return public + self._encrypt_and_hash(payload)

    def read_second(self, message):
        """The initiator reads the responder's message -> its payload; DriverError("auth_failed") for another key."""
        if len(message) < 48:
            raise DriverError("protocol_error", "the handshake's second message is too short")
        self.re = bytes(message[:32])
        self._ephemeral(self.re)
        self._mix_key(self._dh())
        return self._decrypt_and_hash(message[32:])

    def split(self):
        """The two transport ciphers -> (sending, receiving) for this side."""
        first, second = _hkdf(self.ck, b"", 2)
        first, second = CipherState(first), CipherState(second)
        return (first, second) if self.initiator else (second, first)


# ---- the frames --------------------------------------------------------------------------------------------------

def _recv_exact(sock, size):
    data = bytearray()
    while len(data) < size:
        chunk = sock.recv(size - len(data))
        if not chunk:
            raise ConnectionError("the proxy closed the connection")
        data += chunk
    return bytes(data)


def _recv_varint(sock):
    value = shift = 0
    while True:
        byte = _recv_exact(sock, 1)[0]
        value |= (byte & 0x7F) << shift
        if not byte & 0x80:
            return value
        shift += 7
        if shift > 63:
            raise DriverError("protocol_error", "a varint too long")


def plain_frame(kind, payload):
    return b"\\x00" + _varint(len(payload)) + _varint(kind) + payload


def read_plain(sock, first=None):
    """One plaintext message -> (type, payload); \`first\`: its preamble byte, already read."""
    preamble = first if first is not None else _recv_exact(sock, 1)[0]
    if preamble != 0x00:
        raise DriverError("auth_failed" if preamble == 0x01 else "protocol_error",
                          "the proxy speaks encrypted: its API key is needed" if preamble == 0x01 else "a frame marker %r" % preamble)
    size = _recv_varint(sock)
    kind = _recv_varint(sock)
    return kind, _recv_exact(sock, size)


def noise_frame(payload):
    if len(payload) > 0xFFFF:
        raise DriverError("protocol_error", "a frame too long")
    return bytes([0x01, len(payload) >> 8, len(payload) & 0xFF]) + payload


def read_noise_frame(sock):
    header = _recv_exact(sock, 3)
    if header[0] != 0x01:
        raise DriverError("auth_failed" if header[0] == 0x00 else "protocol_error",
                          "the proxy speaks plaintext: leave its API key empty" if header[0] == 0x00 else "a frame marker")
    return _recv_exact(sock, header[1] << 8 | header[2])


def noise_message(sender, kind, payload):
    return noise_frame(sender.encrypt(bytes([kind >> 8, kind & 0xFF, len(payload) >> 8, len(payload) & 0xFF]) + payload))


def open_noise_message(receiver, frame):
    data = receiver.decrypt(frame)
    if len(data) < 4:
        raise DriverError("protocol_error", "an encrypted message too short")
    return data[0] << 8 | data[1], data[4:4 + (data[2] << 8 | data[3])]


# ---- one proxy ---------------------------------------------------------------------------------------------------

class ProxyLink:
    """One lasting connection to one ESPHome Bluetooth proxy (host, port, its API key or "" for a plaintext one).
    \`connect()\` opens it (again, after it dropped); the GATT calls connect it first. \`socket_factory(host, port)\` ->
    a connected socket (the simulated proxy's)."""

    def __init__(self, host, port=PORT, key="", log=None, socket_factory=None):
        self.host, self.port, self.key = host, int(port or PORT), key or ""
        self.log = log or (lambda *args: None)
        self._factory = socket_factory
        self._sock = None
        self._send_lock, self._connect_lock = threading.Lock(), threading.Lock()
        self._cond = threading.Condition()
        self._inbox = []             # (sequence, type, fields) of the answers not taken yet
        self._seq = 0
        self._sender = self._receiver = None
        self.connected = False
        self.error = None            # the last failure's code, None while connected
        self.info = {}               # device_info()
        self.free = self.limit = None
        self._heard = {}             # address -> {"address", "local_name", "rssi", "address_type", "at"}
        self._ble = {}               # address (int) -> {"connected", "mtu", "notify": {handle: callback}}
        self._last_in = 0.0
        self.on_heard = None         # on_heard([items]) when an address is heard the first time (or by a new name)
        self.on_state = None         # on_state() when it connected, dropped or its free slots changed

    @property
    def name(self):
        return self.info.get("friendly_name") or self.info.get("name") or self.host

    # ---- connecting ----

    def connect(self):
        with self._connect_lock:
            if self.connected:
                return
            self._close_socket()
            try:
                self._open()
            except DriverError as error:
                self.error = error.code
                self._close_socket()
                raise
            except (OSError, ConnectionError) as error:
                self.error = "unreachable"
                self._close_socket()
                raise DriverError("unreachable", "%s:%s: %s" % (self.host, self.port, error))
            self.error = None
            register(self)
        self._changed()

    def _open(self):
        sock = self._factory(self.host, self.port) if self._factory else socket.create_connection(
            (self.host, self.port), timeout=CONNECT_SECONDS)
        sock.settimeout(CONNECT_SECONDS)
        self._sock = sock
        if self.key:
            try:
                psk = decode_key(self.key)
            except ValueError as error:
                raise DriverError("auth_failed", "the API key: %s" % error)
            noise = NoiseHandshake(psk, initiator=True)
            first = noise.write_first()
            sock.sendall(b"\\x01\\x00\\x00" + noise_frame(b"\\x00" + first))  # the client hello, then the handshake
            hello = read_noise_frame(sock)
            if not hello or hello[0] != 0x01:
                raise DriverError("protocol_error", "the proxy chose no known protocol")
            answer = read_noise_frame(sock)
            if not answer or answer[0] != 0x00:
                reason = answer[1:].decode("utf-8", "replace") if answer else ""
                raise DriverError("auth_failed" if "MAC failure" in reason else "protocol_error",
                                  "handshake: %s" % (reason or "refused"))
            noise.read_second(answer[1:])
            self._sender, self._receiver = noise.split()
        else:
            self._sender = self._receiver = None
        self.connected = True  # the reader may start: requests go through it from now on
        self._last_in = time.time()
        threading.Thread(target=self._read_loop, args=(sock,), daemon=True, name="ble-proxy-%s" % self.host).start()
        try:
            kind, fields = self.request(HELLO_REQUEST, encode([(1, CLIENT_INFO), (2, API_VERSION[0]), (3, API_VERSION[1])]),
                                        (HELLO_RESPONSE,))
            if protobuf.first(fields, 1, 0) > 1:
                raise DriverError("unsupported", "the proxy speaks API version %s" % protobuf.first(fields, 1, 0))
            self._send(AUTH_REQUEST, b"")  # as Home Assistant: no password (older firmware wants it, newer ignores it)
            _, fields = self.request(DEVICE_INFO_REQUEST, b"", (DEVICE_INFO_RESPONSE,))
            self.info = device_info(fields)
            if not self.info["features"] & FEATURE_ACTIVE_CONNECTIONS:
                raise DriverError("unsupported", "this ESPHome device is no Bluetooth proxy with active connections")
            raw = self.info["features"] & FEATURE_RAW_ADVERTISEMENTS
            self._send(SUBSCRIBE_ADVERTISEMENTS, encode([(1, SUBSCRIBE_RAW)]) if raw else b"")
            self._send(SUBSCRIBE_FREE, b"")
        except DriverError:
            self.connected = False
            raise

    def close(self):
        """Leaves the proxy (its Bluetooth connections through it end with it)."""
        with self._connect_lock:
            if self.connected:
                try:
                    self._send(DISCONNECT_REQUEST, b"")
                except DriverError:
                    pass
            self.connected = False
            self._close_socket()
            unregister(self)
        self._changed()

    def _close_socket(self):
        sock, self._sock = self._sock, None
        if sock is not None:
            try:
                sock.close()
            except OSError:
                pass
        with self._cond:
            for state in self._ble.values():
                state["connected"] = False
            self._cond.notify_all()

    def _changed(self):
        if self.on_state:
            try:
                self.on_state()
            except Exception as error:  # the controller's trouble must not stop the reader
                self.log("ble proxy %s: %s" % (self.host, error))

    # ---- messages ----

    def _send(self, kind, payload):
        sock = self._sock
        if sock is None:
            raise DriverError("unreachable", "not connected to the proxy")
        frame = noise_message(self._sender, kind, payload) if self._sender else plain_frame(kind, payload)
        try:
            with self._send_lock:
                sock.sendall(frame)
        except OSError as error:
            self._dropped("send: %s" % error)
            raise DriverError("unreachable", "the proxy connection dropped")

    def request(self, kind, payload, answers, match=None, timeout=REQUEST_SECONDS):
        """Sends one message and waits for its answer: one of \`answers\` (types) that \`match(fields)\` takes ->
        (type, fields); a GATT error for the same address -> DriverError."""
        with self._cond:
            since = self._seq
        self._send(kind, payload)
        return self._wait(answers, match, timeout, since)

    def _wait(self, answers, match=None, timeout=REQUEST_SECONDS, since=0):
        """The first answer that came after \`since\` (a sequence number) of the given types that \`match\` takes."""
        deadline = time.time() + timeout
        with self._cond:
            while True:
                for index, (seq, kind, fields) in enumerate(self._inbox):
                    if seq <= since:
                        continue
                    if kind in answers and (match is None or match(fields)):
                        del self._inbox[index]
                        return kind, fields
                    if kind == GATT_ERROR and match is not None and match(fields):
                        del self._inbox[index]
                        raise DriverError("protocol_error", "GATT error %d" % signed32(protobuf.first(fields, 3, 0)))
                if not self.connected:
                    raise DriverError(self.error or "unreachable", "the proxy connection dropped")
                left = deadline - time.time()
                if left <= 0:
                    raise DriverError("timeout", "the proxy did not answer")
                self._cond.wait(min(left, 1.0))

    def _read_loop(self, sock):
        sock.settimeout(1.0)
        while self._sock is sock:
            try:
                if self._receiver:
                    kind, payload = open_noise_message(self._receiver, read_noise_frame(sock))
                else:
                    kind, payload = read_plain(sock)
            except socket.timeout:
                if time.time() - self._last_in > PING_SECONDS:
                    self._last_in = time.time()
                    try:
                        self._send(PING_REQUEST, b"")
                    except DriverError:
                        return
                continue
            except (OSError, ConnectionError, DriverError) as error:
                if self._sock is sock:
                    self._dropped(str(error), getattr(error, "code", None) or "unreachable")
                return
            self._last_in = time.time()
            self._handle(kind, payload)

    def _dropped(self, why, code="unreachable"):
        if not self.connected:
            return
        self.log("ble proxy %s: connection lost (%s)" % (self.host, why))
        self.connected, self.error = False, code
        self._close_socket()
        unregister(self)
        self._changed()

    def _handle(self, kind, payload):
        fields = protobuf.decode(payload)
        if kind == PING_REQUEST:
            try:
                self._send(PING_RESPONSE, b"")
            except DriverError:
                pass
        elif kind == DISCONNECT_REQUEST:
            try:
                self._send(DISCONNECT_RESPONSE, b"")
            except DriverError:
                pass
            self._dropped("the proxy said goodbye")
        elif kind == RAW_ADVERTISEMENTS:
            self._heard_items([(protobuf.first(item, 1, 0), unzigzag(protobuf.first(item, 2, 0)), protobuf.first(item, 3, 0),
                                local_name(protobuf.first(item, 4, b"")))
                               for item in map(protobuf.decode, fields.get(1, []))])
        elif kind == ADVERTISEMENT:  # the older, parsed form
            self._heard_items([(protobuf.first(fields, 1, 0), unzigzag(protobuf.first(fields, 3, 0)),
                                protobuf.first(fields, 7, 0), protobuf.text(protobuf.first(fields, 2, b"")) or None)])
        elif kind == NOTIFY_DATA:
            state = self._ble.get(protobuf.first(fields, 1, 0)) or {}
            callback = (state.get("notify") or {}).get(protobuf.first(fields, 2, 0))
            if callback:
                try:
                    callback(protobuf.first(fields, 2, 0), protobuf.first(fields, 3, b""))
                except Exception as error:  # a driver's callback must not stop the reader
                    self.log("ble proxy %s: notify callback failed (%s)" % (self.host, error))
        elif kind == FREE:
            self.free, self.limit = protobuf.first(fields, 1, 0), protobuf.first(fields, 2, 0)
            self._changed()
        else:
            if kind == DEVICE_CONNECTION and not protobuf.first(fields, 2, 0):
                state = self._ble.get(protobuf.first(fields, 1, 0))
                if state is not None:
                    state["connected"] = False
                    state["notify"] = {}
            with self._cond:
                self._seq += 1
                self._inbox.append((self._seq, kind, fields))
                del self._inbox[:-200]
                self._cond.notify_all()

    def _heard_items(self, items):
        new = []
        now = time.time()
        for address, rssi, address_type, name in items:
            if not address:
                continue
            text = mac_text(address)
            known = self._heard.get(text)
            entry = {"address": text, "local_name": name or (known or {}).get("local_name"), "rssi": rssi,
                     "address_type": address_type, "at": now}
            if known is None or (name and name != known.get("local_name")):
                new.append(entry)
            self._heard[text] = entry
        if new and self.on_heard:
            try:
                self.on_heard([dict(item, via=self.name) for item in new if item["local_name"]])
            except Exception as error:
                self.log("ble proxy %s: %s" % (self.host, error))
        announce([dict(item, via=self.name) for item in new if item["local_name"]])

    def heard(self, seconds=HEARD_SECONDS):
        """What it heard lately: [{"address", "local_name", "rssi", "address_type", "at"}]."""
        now = time.time()
        return [dict(item) for item in list(self._heard.values()) if now - item["at"] < seconds]

    def hears(self, address, seconds=HEARD_SECONDS):
        item = self._heard.get(address.upper())
        return item if item and time.time() - item["at"] < seconds else None

    # ---- a Bluetooth connection through it ----

    def ble_connect(self, address, timeout=BLE_CONNECT_SECONDS):
        """Connects the proxy to a Bluetooth device it heard -> its MTU; DriverError when it does not."""
        self.connect()
        heard = self.hears(address)
        number = mac_number(address)
        self._ble[number] = {"connected": False, "mtu": None, "notify": {}}
        cached = self.info["features"] & FEATURE_REMOTE_CACHING
        request = encode([(1, number), (2, REQUEST_CONNECT_V3_WITHOUT_CACHE if cached else 0), (3, True),
                          (4, (heard or {}).get("address_type") or 0)])
        _, fields = self.request(DEVICE_REQUEST, request, (DEVICE_CONNECTION,),
                                 lambda answer: protobuf.first(answer, 1) == number, timeout)
        if not protobuf.first(fields, 2, 0):
            raise DriverError("unreachable", "the proxy could not connect to %s (error %d)"
                              % (address, signed32(protobuf.first(fields, 4, 0))))
        self._ble[number].update(connected=True, mtu=protobuf.first(fields, 3, 0))
        return self._ble[number]["mtu"]

    def ble_connected(self, address):
        state = self._ble.get(mac_number(address))
        return bool(self.connected and state and state["connected"])

    def ble_services(self, address):
        number = mac_number(address)
        with self._cond:
            since = self._seq
        self._send(GET_SERVICES, encode([(1, number)]))
        parts = []
        same = lambda fields: protobuf.first(fields, 1) == number  # noqa: E731
        while True:
            kind, fields = self._wait((SERVICES, SERVICES_DONE), same, REQUEST_SECONDS, since)
            if kind == SERVICES_DONE:
                return services(parts)
            parts.append(fields)

    def ble_write(self, address, handle, data, response=False):
        number = mac_number(address)
        payload = encode([(1, number), (2, handle), (3, bool(response)), (4, bytes(data))])
        if response:
            self.request(WRITE, payload, (WRITE_RESPONSE,), lambda fields: protobuf.first(fields, 1) == number
                         and protobuf.first(fields, 2) == handle)
        else:
            self._send(WRITE, payload)

    def ble_notify(self, address, handle, callback, cccd=None, indicate=False):
        """Turns notifications on (\`callback(handle, data)\` on the reader thread) or off (callback None). With
        REMOTE_CACHING the client writes the descriptor itself (the proxy did not read the descriptors)."""
        number = mac_number(address)
        state = self._ble.setdefault(number, {"connected": True, "mtu": None, "notify": {}})
        if callback:
            state["notify"][handle] = callback
        else:
            state["notify"].pop(handle, None)
        self.request(NOTIFY, encode([(1, number), (2, handle), (3, bool(callback))]), (NOTIFY_RESPONSE,),
                     lambda fields: protobuf.first(fields, 1) == number and protobuf.first(fields, 2) == handle)
        if callback and cccd is not None and self.info["features"] & FEATURE_REMOTE_CACHING:
            self.request(WRITE_DESCRIPTOR, encode([(1, number), (2, cccd), (3, b"\\x02\\x00" if indicate else b"\\x01\\x00")]),
                         (WRITE_RESPONSE,), lambda fields: protobuf.first(fields, 1) == number
                         and protobuf.first(fields, 2) == cccd)

    def ble_disconnect(self, address):
        number = mac_number(address)
        state = self._ble.pop(number, None)
        if state is None or not self.connected:
            return
        try:
            self.request(DEVICE_REQUEST, encode([(1, number), (2, REQUEST_DISCONNECT)]), (DEVICE_CONNECTION,),
                         lambda fields: protobuf.first(fields, 1) == number, 5)
        except DriverError:
            pass

    def state(self):
        """For the proxy's own device view: connected, what it is, its free slots, how many it hears."""
        return {"connected": self.connected, "error": self.error, "info": dict(self.info), "free": self.free,
                "limit": self.limit, "heard": len(self.heard())}


# ---- the routes: which proxy reaches which address -------------------------------------------------------------

_LOCK = threading.Lock()
_LINKS = []
_LISTENERS = []


def register(link):
    with _LOCK:
        if link not in _LINKS:
            _LINKS.append(link)


def unregister(link):
    with _LOCK:
        if link in _LINKS:
            _LINKS.remove(link)


def links():
    with _LOCK:
        return [link for link in _LINKS if link.connected]


def route(address):
    """The connected proxy that heard this Bluetooth address lately (the strongest signal), or None."""
    best = None
    for link in links():
        item = link.hears(address)
        if item and (best is None or (item.get("rssi") or -999) > (best[1].get("rssi") or -999)):
            best = (link, item)
    return best[0] if best else None


def heard():
    """What every connected proxy hears now, for the shared discovery: [{"address", "local_name", "rssi", "via"}]
    ("simulated": a simulated proxy's)."""
    found = {}
    for link in links():
        for item in link.heard():
            if item.get("local_name") and (item["address"] not in found or (item["rssi"] or -999) > (found[item["address"]]["rssi"] or -999)):
                found[item["address"]] = {"address": item["address"], "local_name": item["local_name"],
                                          "rssi": item["rssi"], "via": link.name,
                                          **({"simulated": True} if getattr(link, "simulated", False) else {})}
    return list(found.values())


def listen(callback):
    """callback([items]) when a proxy hears a new address (the discovery takes it at once, not at its next scan)."""
    with _LOCK:
        _LISTENERS.append(callback)


def announce(items):
    """New addresses a proxy hears ([{"address", "local_name", "rssi", "via"}]) to every listener."""
    if not items:
        return
    with _LOCK:
        listeners = list(_LISTENERS)
    for callback in listeners:
        try:
            callback(items)
        except Exception:  # a listener's trouble is its own
            pass


# ---- a bleak-like client through a proxy -----------------------------------------------------------------------

class _Characteristic:
    def __init__(self, item):
        self.uuid, self.handle, self.properties = item["uuid"], item["handle"], list(item["properties"])
        self.descriptors = [dict(descriptor) for descriptor in item["descriptors"]]

    def cccd(self):
        return next((item["handle"] for item in self.descriptors if item["uuid"] == CCCD), None)


class _Service:
    def __init__(self, item):
        self.uuid, self.handle = item["uuid"], item["handle"]
        self.characteristics = [_Characteristic(char) for char in item["characteristics"]]


class ProxyBleClient:
    """The calls of bleak's BleakClient the Bluetooth drivers use, through a proxy link (the blocking calls run in the
    loop's executor; notifications come back on the loop)."""

    def __init__(self, link, address):
        self.link, self.address = link, address
        self.services = []
        self._by_uuid = {}

    @property
    def is_connected(self):
        return self.link.ble_connected(self.address)

    async def _call(self, function, *args):
        return await asyncio.get_running_loop().run_in_executor(None, function, *args)

    async def connect(self):
        await self._call(self.link.ble_connect, self.address)
        self.services = [_Service(item) for item in await self._call(self.link.ble_services, self.address)]
        self._by_uuid = {char.uuid: char for service in self.services for char in service.characteristics}
        return True

    def _char(self, uuid):
        found = self._by_uuid.get(str(uuid).lower())
        if found is None:
            raise DriverError("unsupported", "no characteristic %s" % uuid)
        return found

    async def write_gatt_char(self, uuid, data, response=False):
        char = self._char(uuid)
        await self._call(self.link.ble_write, self.address, char.handle, bytes(data), bool(response))

    async def start_notify(self, uuid, callback):
        char = self._char(uuid)
        loop = asyncio.get_running_loop()

        def heard(_handle, data):
            loop.call_soon_threadsafe(callback, char, bytearray(data))
        await self._call(self.link.ble_notify, self.address, char.handle, heard, char.cccd(),
                         "notify" not in char.properties)

    async def stop_notify(self, uuid):
        char = self._char(uuid)
        await self._call(self.link.ble_notify, self.address, char.handle, None)

    async def disconnect(self):
        await self._call(self.link.ble_disconnect, self.address)
        return True


def new_key():
    """A new API key as ESPHome writes it (base64 of 32 random bytes), for a simulated proxy."""
    import os
    return base64.b64encode(os.urandom(32)).decode("ascii")
`,id=`"""What every camera driver shares (docs: "Kamera – induló funkciókészlet"): the camera event registry, the kept
George-side settings, the event pictures kept on the controller, and a drawn scene for the simulated cameras.

A camera driver never sends pictures through the device model: its state says what the camera can do (the \`camera\`
capability's \`supported\` list) and the controller asks the driver for a picture when one is wanted
(\`Driver.snapshot(device)\` -> (bytes, content type)). Pure Python only (the browser's Python runs it too).
"""

import json
import os
import struct
import threading
import time
import zlib

# A camera with more lenses (channels) is one camera per lens for the stream gateway, its recordings and settings.
CHANNEL_MARK = "~"


def camera_key(device_id, channel=1):
    """A camera's key: the device's id for its first (or only) lens, "<device id>~<channel>" for another."""
    channel = int(channel or 1)
    return device_id if channel == 1 else "%s%s%d" % (device_id, CHANNEL_MARK, channel)


def split_key(key):
    """(device id, channel) of a camera's key; channel 1 when it names no lens."""
    device_id, mark, channel = str(key).rpartition(CHANNEL_MARK)
    if mark and device_id and channel.isdigit() and 1 < int(channel) <= 64:
        return device_id, int(channel)
    return str(key), 1

# Every event a camera may report (the \`event\` capability's values on a camera's channel). A new kind is a new id
# here (and its English and Hungarian name in the UI's capability messages), never a change of an old one.
EVENTS = ("motion", "person", "vehicle", "animal", "package", "face", "license_plate",
          "line_cross", "intrusion", "loitering", "object_left", "object_removed",
          "sound", "cry", "glass_break", "smoke_alarm", "co_alarm", "siren", "car_alarm", "bark", "speak",
          "doorbell", "known_person", "access_granted", "access_denied",
          "tamper", "io_input", "storage_failure")

# What a kept picture may be: a camera event's, or one taken on purpose (the \`snapshot\` action, an automation).
PICTURE_KINDS = EVENTS + ("snapshot",)

# What the \`camera\` capability's \`supported\` option may name.
SUPPORTED = ("on_off", "snapshot", "snapshot_at", "mjpeg", "stream", "webrtc", "talk", "privacy", "motion_detection",
             "record", "refresh", "wake", "sleep", "save_clips", "playback")  # playback: the camera's own recordings

KEPT_EVENTS = 50                 # event pictures kept per camera
KEPT_EVENT_BYTES = 20 * 1024 * 1024  # and at most this much per camera
KEPT_EVENT_DAYS = 7


def picture_type(data):
    """The content type of a picture by its first bytes (JPEG or PNG), or None."""
    if data[:3] == b"\\xff\\xd8\\xff":
        return "image/jpeg"
    if data[:8] == b"\\x89PNG\\r\\n\\x1a\\n":
        return "image/png"
    return None


# ---- George-side settings ----------------------------------------------------------------------------------------

class SettingsStore:
    """Per-device settings kept by the controller, not on the camera (switched off, privacy mode, motion detection
    for a camera that cannot do these itself; the picture's orientation). A file in the controller's data folder;
    in memory when there is none (simulated devices, the browser)."""

    def __init__(self, data_dir=None, name="camera-settings.json"):
        self.path = os.path.join(data_dir, name) if data_dir else None
        self.lock = threading.Lock()
        self.values = {}
        if self.path and os.path.exists(self.path):
            try:
                with open(self.path, encoding="utf-8") as source:
                    loaded = json.load(source)
                self.values = loaded if isinstance(loaded, dict) else {}
            except (OSError, ValueError):
                self.values = {}

    def get(self, device_id, name, default=None):
        with self.lock:
            return (self.values.get(device_id) or {}).get(name, default)

    def set(self, device_id, name, value):
        with self.lock:
            self.values.setdefault(device_id, {})[name] = value
            if self.path:
                temporary = self.path + ".tmp"
                with open(temporary, "w", encoding="utf-8") as target:
                    json.dump(self.values, target)
                os.replace(temporary, self.path)

    def forget(self, device_id):
        with self.lock:
            if self.values.pop(device_id, None) is not None and self.path:
                with open(self.path, "w", encoding="utf-8") as target:
                    json.dump(self.values, target)


# ---- event pictures ----------------------------------------------------------------------------------------------

class EventPictures:
    """The pictures taken at a camera's events, kept on the controller (as Home Assistant's Nest integration keeps
    its event media): the newest KEPT_EVENTS, at most KEPT_EVENT_BYTES and KEPT_EVENT_DAYS per camera. In memory
    when there is no data folder."""

    def __init__(self, data_dir=None, folder="camera-events"):
        self.root = os.path.join(data_dir, folder) if data_dir else None
        self.lock = threading.Lock()
        self.memory = {}  # device id -> [{"id", "at", "event", "type", "data"}] (newest last)

    def _folder(self, device_id):
        return os.path.join(self.root, "".join(char for char in device_id if char.isalnum() or char in "-_"))

    def add(self, device_id, event, data, at=None):
        kind = picture_type(data)
        if kind is None:
            return None
        at = time.time() if at is None else at
        entry = {"id": "%d-%s" % (int(at * 1000), event), "at": at, "event": event, "type": kind}
        with self.lock:
            if self.root is None:
                self.memory.setdefault(device_id, []).append(dict(entry, data=data))
                self._trim_memory(device_id)
            else:
                folder = self._folder(device_id)
                os.makedirs(folder, exist_ok=True)
                with open(os.path.join(folder, entry["id"] + (".jpg" if kind == "image/jpeg" else ".png")), "wb") as target:
                    target.write(data)
                self._trim_folder(folder)
        return entry

    def _trim_memory(self, device_id):
        items = self.memory[device_id]
        cutoff = time.time() - KEPT_EVENT_DAYS * 86400
        items[:] = [item for item in items if item["at"] >= cutoff][-KEPT_EVENTS:]
        while sum(len(item["data"]) for item in items) > KEPT_EVENT_BYTES and len(items) > 1:
            items.pop(0)

    def _files(self, folder):
        found = []
        for name in os.listdir(folder) if os.path.isdir(folder) else []:
            stem, _, extension = name.rpartition(".")
            millis, _, event = stem.partition("-")
            if extension in ("jpg", "png") and millis.isdigit() and event in PICTURE_KINDS:
                found.append((int(millis) / 1000, event, name))
        return sorted(found)

    def _trim_folder(self, folder):
        files = self._files(folder)
        cutoff = time.time() - KEPT_EVENT_DAYS * 86400
        keep = [item for item in files if item[0] >= cutoff][-KEPT_EVENTS:]
        sizes = {name: os.path.getsize(os.path.join(folder, name)) for _, _, name in keep}
        while sum(sizes[name] for _, _, name in keep) > KEPT_EVENT_BYTES and len(keep) > 1:
            keep.pop(0)
        kept = {name for _, _, name in keep}
        for _, _, name in files:
            if name not in kept:
                try:
                    os.remove(os.path.join(folder, name))
                except OSError:
                    pass

    def list(self, device_id):
        """[{"id", "at", "event"}], newest first."""
        with self.lock:
            if self.root is None:
                return [{key: item[key] for key in ("id", "at", "event")} for item in reversed(self.memory.get(device_id, []))]
            return [{"id": name.rpartition(".")[0], "at": at, "event": event}
                    for at, event, name in reversed(self._files(self._folder(device_id)))]

    def get(self, device_id, picture_id):
        """(bytes, content type) of one kept picture, or None."""
        with self.lock:
            if self.root is None:
                for item in self.memory.get(device_id, []):
                    if item["id"] == picture_id:
                        return item["data"], item["type"]
                return None
            for _, _, name in self._files(self._folder(device_id)):
                if name.rpartition(".")[0] == picture_id:
                    with open(os.path.join(self._folder(device_id), name), "rb") as source:
                        data = source.read()
                    return data, picture_type(data)
        return None

    def forget(self, device_id):
        with self.lock:
            self.memory.pop(device_id, None)
            if self.root is not None:
                folder = self._folder(device_id)
                for _, _, name in self._files(folder):
                    try:
                        os.remove(os.path.join(folder, name))
                    except OSError:
                        pass


# ---- a drawn scene (simulated cameras) ---------------------------------------------------------------------------

def png(width, height, palette, pixels):
    """A palette PNG (colour type 3) from \`pixels\` (bytes, one palette index per pixel, rows top down)."""
    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)
    rows = b"".join(b"\\x00" + bytes(pixels[row * width:(row + 1) * width]) for row in range(height))
    return (b"\\x89PNG\\r\\n\\x1a\\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 3, 0, 0, 0))
            + chunk(b"PLTE", b"".join(bytes(colour) for colour in palette)) + chunk(b"IDAT", zlib.compress(rows, 1))
            + chunk(b"IEND", b""))


# A 3x5 font for the clock and the labels on the drawn picture.
FONT = {
    "0": "111101101101111", "1": "010110010010111", "2": "111001111100111", "3": "111001111001111",
    "4": "101101111001001", "5": "111100111001111", "6": "111100111101111", "7": "111001001001001",
    "8": "111101111101111", "9": "111101111001111", ":": "000010000010000", "-": "000000111000000",
    " ": "000000000000000", ".": "000000000000010", "%": "101001010100101",
    "A": "010101111101101", "B": "110101110101110", "C": "011100100100011", "D": "110101101101110",
    "E": "111100110100111", "F": "111100110100100", "G": "011100101101011", "H": "101101111101101",
    "I": "111010010010111", "J": "001001001101010", "K": "101101110101101", "L": "100100100100111",
    "M": "101111111101101", "N": "110101101101101", "O": "010101101101010", "P": "110101110100100",
    "Q": "010101101110011", "R": "110101110101101", "S": "011100010001110", "T": "111010010010010",
    "U": "101101101101111", "V": "101101101101010", "W": "101101111111101", "X": "101101010101101",
    "Y": "101101010010010", "Z": "111001010100111",
}

# Palette: day colours, then night (grey-green infrared) colours at the same places + NIGHT.
DAY = [(135, 190, 235), (120, 170, 90), (90, 140, 70), (200, 80, 60), (235, 225, 205), (120, 80, 50), (60, 120, 50),
       (250, 220, 90), (40, 40, 40), (255, 255, 255), (30, 30, 30), (245, 160, 40), (80, 80, 200), (110, 110, 110)]
SKY, GRASS, FAR, ROOF, WALL, DOOR, TREE, SUN, PERSON, TEXT, SHADE, BOX, CAR, ROAD = range(len(DAY))
NIGHT_OF = lambda colour: (lambda grey: (grey // 2, grey, grey // 2))((colour[0] * 30 + colour[1] * 59 + colour[2] * 11) // 140)
PALETTE = DAY + [NIGHT_OF(colour) for colour in DAY]
NIGHT = len(DAY)

WORLD_W, WORLD_H = 1280, 480     # the whole scene; the view is a window of it (pan, tilt, zoom)


class Canvas:
    def __init__(self, width, height, fill):
        self.width, self.height = width, height
        self.pixels = bytearray([fill]) * (width * height)

    def rect(self, x0, y0, x1, y1, colour):
        x0, x1 = max(0, int(x0)), min(self.width, int(x1))
        if x1 <= x0:
            return
        row = bytes([colour]) * (x1 - x0)
        for y in range(max(0, int(y0)), min(self.height, int(y1))):
            self.pixels[y * self.width + x0:y * self.width + x1] = row

    def disc(self, cx, cy, radius, colour):
        for y in range(int(cy - radius), int(cy + radius) + 1):
            half = (radius * radius - (y - cy) ** 2) ** 0.5 if abs(y - cy) <= radius else -1
            if half >= 0:
                self.rect(cx - half, y, cx + half + 1, y + 1, colour)

    def triangle_up(self, x0, x1, top, bottom, colour):
        """A roof: its base x0..x1 at \`bottom\`, its tip at the middle at \`top\`."""
        height = max(1, bottom - top)
        for y in range(int(top), int(bottom)):
            half = (x1 - x0) / 2 * (y - top) / height
            middle = (x0 + x1) / 2
            self.rect(middle - half, y, middle + half + 1, y + 1, colour)

    def text(self, x, y, words, colour, size=2):
        for index, char in enumerate(words.upper()):
            glyph = FONT.get(char, FONT[" "])
            for bit, on in enumerate(glyph):
                if on == "1":
                    gx, gy = bit % 3, bit // 3
                    self.rect(x + index * 4 * size + gx * size, y + gy * size, x + index * 4 * size + (gx + 1) * size,
                              y + (gy + 1) * size, colour)


def draw_scene(width=320, height=180, **scene):
    """A simulated camera's picture (PNG bytes): see scene_canvas."""
    canvas = scene_canvas(width, height, **scene)
    return png(width, height, PALETTE, canvas.pixels)


def scene_canvas(width=320, height=180, pan=0.0, tilt=0.0, zoom=0.0, when=None, night=False, privacy=False,
                 visitor=None, car=False, covered=False, name="", label="SIMULATED"):
    """A simulated camera's picture as palette pixels (PALETTE): a house with a gate, trees and a sun; a clock and
    the camera's name in the corner. pan/tilt (-1..1) move the window over the scene and zoom (0..1) narrows it, so
    a PTZ move shows; \`visitor\` (0..1) is a person walking past the gate, \`car\` a car in the drive; privacy and a
    covered lens are black; at night the colours turn infrared grey-green. The video of a simulated camera is made
    from the same pixels (video.planes_from_palette)."""
    shift = NIGHT if night else 0
    canvas = Canvas(width, height, 10 + shift if privacy or covered else SKY + shift)
    if not privacy and not covered:
        view_w = WORLD_W / 2 * (1 - 0.7 * max(0.0, min(1.0, zoom)))
        view_h = view_w * height / width
        cx = WORLD_W / 2 + max(-1.0, min(1.0, pan)) * (WORLD_W - view_w) / 2
        cy = WORLD_H / 2 - max(-1.0, min(1.0, tilt)) * (WORLD_H - view_h) / 2
        scale = width / view_w
        X = lambda x: (x - (cx - view_w / 2)) * scale
        Y = lambda y: (y - (cy - view_h / 2)) * scale
        c = lambda colour: colour + shift
        canvas.disc(X(1050), Y(80), 30 * scale, c(SUN))
        canvas.rect(X(0), Y(300), X(WORLD_W), Y(WORLD_H), c(GRASS))
        canvas.rect(X(0), Y(300), X(WORLD_W), Y(310), c(FAR))
        canvas.rect(X(560), Y(380), X(720), Y(WORLD_H), c(ROAD))
        for x in (120, 260, 980, 1160):
            canvas.rect(X(x - 8), Y(240), X(x + 8), Y(320), c(DOOR))
            canvas.disc(X(x), Y(220), 45 * scale, c(TREE))
        canvas.triangle_up(X(440), X(840), Y(110), Y(200), c(ROOF))
        canvas.rect(X(470), Y(200), X(810), Y(380), c(WALL))
        canvas.rect(X(610), Y(280), X(670), Y(380), c(DOOR))
        canvas.rect(X(500), Y(230), X(570), Y(280), c(BOX))
        canvas.rect(X(710), Y(230), X(780), Y(280), c(BOX))
        if car:
            canvas.rect(X(580), Y(400), X(700), Y(440), c(CAR))
            canvas.disc(X(600), Y(442), 10 * scale, c(SHADE))
            canvas.disc(X(680), Y(442), 10 * scale, c(SHADE))
        if visitor is not None:
            px = 300 + 700 * max(0.0, min(1.0, visitor))
            canvas.disc(X(px), Y(330), 11 * scale, c(PERSON))
            canvas.rect(X(px - 9), Y(340), X(px + 9), Y(390), c(PERSON))
            canvas.rect(X(px - 9), Y(390), X(px - 3), Y(420), c(PERSON))
            canvas.rect(X(px + 3), Y(390), X(px + 9), Y(420), c(PERSON))
    clock = time.strftime("%Y-%m-%d %H:%M:%S", time.localtime(time.time() if when is None else when))
    canvas.rect(0, height - 16, width, height, SHADE + shift)
    canvas.text(4, height - 13, clock, TEXT + shift)
    if name:
        canvas.text(4, 4, name[:24], TEXT + shift)
    if label:
        canvas.text(width - 4 - len(label) * 8, 4, label, BOX + shift)
    if privacy:
        canvas.text(width // 2 - 7 * 8 // 2 * 1, height // 2 - 5, "PRIVACY", TEXT + shift)
    return canvas
`,ld=`{
  "version": 1,
  "description": "The capability catalogue: every driver picks its capabilities from here. \\"ai\\": what an AI may do with it by default (allow / confirm / deny; read, write, off = switching off, stopping, closing, picture = a camera's picture; per device class under classes; a driver may override it with its capability option \\"ai\\", an admin per device: server/ai_policy.py). It may only grow (new capability, new optional property); renaming or removing means deprecating first and dropping at a MAJOR version.",
  "capabilities": {
    "switch": {
      "ai": {"read": "allow", "write": "allow", "reason": "switch", "classes": {"outlet": {"write": "confirm", "reason": "general_output"}, "generic": {"write": "confirm", "reason": "general_output"}, "heater": {"write": "confirm", "off": "allow", "reason": "heat"}}},
      "device_classes": ["outlet", "light", "fan", "heater", "generic"],
      "properties": {
        "on": {"type": "bool", "access": ["read", "write"]}
      }
    },
    "light": {
      "ai": {"read": "allow", "write": "allow", "reason": "light"},
      "options": {"color_modes": "list", "effects": "list"},
      "properties": {
        "on": {"type": "bool", "access": ["read", "write"]},
        "brightness": {"type": "number", "min": 1, "max": 100, "step": 1, "unit": "%", "access": ["read", "write"], "live": true},
        "color_mode": {"type": "enum", "values": ["onoff", "brightness", "rgb", "color_temp", "rgbw", "rgbww", "white"], "access": ["read"]}, "white": {"type": "number", "min": 0, "max": 100, "step": 1, "unit": "%", "access": ["read", "write"], "live": true},
        "color": {"type": "color", "access": ["read", "write"], "live": true},
        "color_temp": {"type": "number", "min": 1500, "max": 9000, "step": 50, "unit": "K", "access": ["read", "write"], "live": true},
        "effect": {"type": "enum", "values_from": "effects", "nullable": true, "access": ["read", "write"], "live": true},
        "effect_speed": {"type": "number", "min": 1, "max": 100, "step": 1, "unit": "%", "access": ["read", "write"], "live": true}
      }
    },
    "media": {
      "ai": {"read": "allow", "write": "allow", "reason": "media"},
      "device_classes": ["tv", "speaker", "receiver", "display", "group", "generic"],
      "options": {"apps": "list", "keys": "list", "supported": "list"},
      "properties": {
        "on": {"type": "bool", "access": ["read", "write"]},
        "volume": {"type": "number", "min": 0, "max": 100, "step": 1, "unit": "%", "access": ["read", "write"], "live": true},
        "muted": {"type": "bool", "access": ["read", "write"]},
        "app": {"type": "text", "nullable": true, "access": ["read"]},
        "source": {"type": "text", "nullable": true, "access": ["read"]},
        "playback": {"type": "enum", "values": ["playing", "paused", "buffering", "idle"], "nullable": true, "access": ["read"]},
        "title": {"type": "text", "nullable": true, "access": ["read"]},
        "artist": {"type": "text", "nullable": true, "access": ["read"]},
        "album": {"type": "text", "nullable": true, "access": ["read"]},
        "image": {"type": "text", "nullable": true, "access": ["read"]},
        "position": {"type": "number", "min": 0, "max": 1000000, "unit": "s", "nullable": true, "access": ["read"]},
        "duration": {"type": "number", "min": 0, "max": 1000000, "unit": "s", "nullable": true, "access": ["read"]}
      },
      "actions": {
        "key": {"args": {"key": {"type": "enum", "values_from": "keys"}}},
        "launch": {"args": {"app": {"type": "enum", "values_from": "apps"}}},
        "play": {"args": {}},
        "pause": {"args": {}},
        "stop": {"args": {}},
        "next": {"args": {}},
        "previous": {"args": {}},
        "seek": {"args": {"position": {"type": "number"}}},
        "play_media": {"args": {"url": {"type": "text"}, "title": {"type": "text"}, "image": {"type": "text", "optional": true}}}, "press": {"args": {"key": {"type": "text"}, "direction": {"type": "enum", "values": ["short", "start_long", "end_long"]}}}, "text": {"args": {"text": {"type": "text"}}}, "open": {"args": {"app": {"type": "text"}}}, "channel": {"args": {"number": {"type": "number", "min": 1, "max": 9999, "step": 1}}}, "repeat": {"args": {"key": {"type": "text"}, "times": {"type": "number", "min": 1, "max": 50, "step": 1}, "delay": {"type": "number", "min": 0, "max": 10, "step": 0.1}}}
      }
    },
    "power_meter": {
      "ai": {"read": "allow", "write": "deny", "reason": "reading"},
      "properties": {
        "power": {"type": "number", "unit": "W", "access": ["read"], "nullable": true},
        "energy": {"type": "number", "unit": "kWh", "access": ["read"], "nullable": true},
        "voltage": {"type": "number", "unit": "V", "access": ["read"], "nullable": true},
        "current": {"type": "number", "unit": "A", "access": ["read"], "nullable": true},
        "power_factor": {"type": "number", "min": -1, "max": 1, "access": ["read"], "nullable": true},
        "frequency": {"type": "number", "unit": "Hz", "access": ["read"], "nullable": true},
        "returned_energy": {"type": "number", "unit": "kWh", "access": ["read"], "nullable": true},
        "apparent_power": {"type": "number", "unit": "VA", "access": ["read"], "nullable": true}
      }
    },
    "climate": {
      "ai": {"read": "allow", "write": "allow", "reason": "climate"},
      "options": {"modes": "list", "fan_modes": "list", "min": "number", "max": "number", "step": "number",
                  "swing_modes": "list", "swing_horizontal_modes": "list", "preset_modes": "list"},
      "properties": {
        "on": {"type": "bool", "access": ["read", "write"]},
        "mode": {"type": "enum", "values_from": "modes", "access": ["read", "write"]},
        "target_temperature": {"type": "number", "min": 5, "max": 35, "step": 0.5, "unit": "°C", "access": ["read", "write"], "live": true, "range_from_options": true},
        "current_temperature": {"type": "number", "unit": "°C", "access": ["read"], "nullable": true},
        "fan_mode": {"type": "enum", "values_from": "fan_modes", "access": ["read", "write"]},
        "swing_mode": {"type": "enum", "values_from": "swing_modes", "access": ["read", "write"], "nullable": true},
        "swing_horizontal_mode": {"type": "enum", "values_from": "swing_horizontal_modes", "access": ["read", "write"], "nullable": true},
        "preset_mode": {"type": "enum", "values_from": "preset_modes", "access": ["read", "write"], "nullable": true},
        "display_light": {"type": "bool", "access": ["read", "write"], "nullable": true},
        "quiet": {"type": "bool", "access": ["read", "write"], "nullable": true},
        "fresh_air": {"type": "bool", "access": ["read", "write"], "nullable": true},
        "xfan": {"type": "bool", "access": ["read", "write"], "nullable": true},
        "ionizer": {"type": "bool", "access": ["read", "write"], "nullable": true}
      }
    },
    "swing": {
      "ai": {"read": "allow", "write": "deny", "off": "allow", "reason": "baby"},
      "options": {"patterns": "list", "tracks": "list"},
      "properties": {
        "on": {"type": "bool", "access": ["read", "write"]},
        "moving": {"type": "bool", "access": ["read", "write"]},
        "pattern": {"type": "enum", "values_from": "patterns", "access": ["read", "write"]},
        "speed": {"type": "number", "min": 1, "max": 5, "step": 1, "access": ["read", "write"]},
        "sound": {"type": "bool", "access": ["read", "write"]},
        "track": {"type": "enum", "values_from": "tracks", "access": ["read", "write"], "nullable": true},
        "volume": {"type": "number", "min": 1, "max": 5, "step": 1, "access": ["read", "write"]},
        "timer": {"type": "number", "min": 0, "max": 240, "step": 1, "unit": "min", "access": ["read", "write"], "nullable": true},
        "stopping": {"type": "bool", "access": ["read"]},
        "auto_off": {"type": "number", "min": 0, "max": 240, "unit": "min", "access": ["read"], "nullable": true}
      }
    },
    "event": {
      "ai": {"read": "allow", "write": "deny", "reason": "reading"},
      "options": {"events": "list", "label": "label"},
      "properties": {
        "event": {"type": "enum", "values_from": "events", "access": ["read"], "nullable": true},
        "count": {"type": "number", "min": 0, "access": ["read"]},
        "at": {"type": "number", "min": 0, "unit": "s", "access": ["read"], "nullable": true}
      }
    },
    "cover": {
      "ai": {"read": "allow", "write": "allow", "reason": "cover", "classes": {"garage": {"write": "confirm", "off": "allow", "reason": "entrance"}, "gate": {"write": "confirm", "off": "allow", "reason": "entrance"}}},
      "device_classes": ["shutter", "blind", "curtain", "garage", "gate"],
      "properties": {
        "position": {"type": "number", "min": 0, "max": 100, "step": 1, "unit": "%", "access": ["read", "write"], "live": true, "nullable": true},
        "state": {"type": "enum", "values": ["open", "closed", "opening", "closing", "stopped", "calibrating"], "access": ["read"]},
        "tilt": {"type": "number", "min": 0, "max": 100, "step": 1, "unit": "%", "access": ["read", "write"], "live": true, "nullable": true}
      },
      "actions": {"open": {"args": {}}, "close": {"args": {}}, "stop": {"args": {}}}
    },
    "sensor": {
      "ai": {"read": "allow", "write": "deny", "reason": "reading"},
      "classes": {
        "temperature": {"type": "number", "unit": "°C"},
        "humidity": {"type": "number", "unit": "%"},
        "pressure": {"type": "number", "unit": "hPa"},
        "illuminance": {"type": "number", "unit": "lx"},
        "co2": {"type": "number", "unit": "ppm"},
        "wind_speed": {"type": "number", "unit": "km/h"},
        "wind_direction": {"type": "number", "unit": "°"},
        "rainfall": {"type": "number", "unit": "mm/h"},
        "wind_gust": {"type": "number", "unit": "km/h"},
        "precipitation": {"type": "number", "unit": "mm"},
        "irradiance": {"type": "number", "unit": "W/m²"},
        "uv_index": {"type": "number"},
        "soil_moisture": {"type": "number", "unit": "%"},
        "leaf_wetness": {"type": "number", "unit": "%"},
        "pm25": {"type": "number", "unit": "µg/m³"},
        "pm10": {"type": "number", "unit": "µg/m³"},
        "lightning_distance": {"type": "number", "unit": "km"},
        "lightning_count": {"type": "number"},
        "leak": {"type": "bool"},
        "battery_low": {"type": "bool"},
        "battery": {"type": "number", "unit": "%"},
        "signal": {"type": "number", "unit": "dBm"},
        "motion": {"type": "bool"},
        "contact": {"type": "bool"},
        "smoke": {"type": "bool"},
        "voltage": {"type": "number", "unit": "V"},
        "uptime": {"type": "number", "unit": "s"},
        "percent": {"type": "number", "unit": "%"},
        "gas": {"type": "bool"},
        "gas_concentration": {"type": "number", "unit": "ppm"},
        "valve_position": {"type": "number", "unit": "%"}
      },
      "properties": {
        "value": {"type": "from_class", "access": ["read"], "nullable": true}
      }
    },
    "appliance": {
      "ai": {"read": "allow", "write": "confirm", "off": "allow", "reason": "appliance"},
      "device_classes": ["washer", "dryer", "dishwasher", "oven", "generic"],
      "properties": {
        "state": {"type": "enum", "values": ["idle", "running", "paused", "finished", "error"], "access": ["read"]},
        "program": {"type": "text", "nullable": true, "access": ["read"]},
        "remaining": {"type": "number", "unit": "min", "nullable": true, "access": ["read"]}
      },
      "actions": {"start": {"args": {}}, "pause": {"args": {}}}
    },
    "vacuum": {
      "ai": {"read": "allow", "write": "allow", "reason": "vacuum"},
      "options": {"fan_speeds": "list", "modes": "list", "supported": "list", "note": "text"},
      "properties": {
        "activity": {"type": "enum", "values": ["cleaning", "docked", "idle", "paused", "returning", "error"], "nullable": true, "access": ["read"]},
        "fan_speed": {"type": "enum", "values_from": "fan_speeds", "nullable": true, "access": ["read", "write"]},
        "mode": {"type": "enum", "values_from": "modes", "nullable": true, "access": ["read", "write"]},
        "error": {"type": "text", "nullable": true, "access": ["read"]}
      },
      "actions": {"start": {"args": {}}, "pause": {"args": {}}, "stop": {"args": {}}, "return_home": {"args": {}},
                  "clean_spot": {"args": {}}, "locate": {"args": {}}}
    },
    "camera": {
      "ai": {"read": "allow", "write": "confirm", "picture": "deny", "reason": "camera"},
      "device_classes": ["camera", "doorbell", "generic"],
      "options": {"supported": "list", "streams": "titles", "mode": "label", "events": "list", "note": "text"},
      "properties": {
        "on": {"type": "bool", "access": ["read", "write"]},
        "state": {"type": "enum", "values": ["idle", "streaming", "recording", "sleeping", "busy"], "nullable": true, "access": ["read"]},
        "privacy": {"type": "bool", "nullable": true, "access": ["read", "write"]},
        "motion_detection": {"type": "bool", "nullable": true, "access": ["read", "write"]},
        "recording": {"type": "enum", "values": ["off", "events", "continuous"], "nullable": true, "access": ["read", "write"]},
        "recording_trigger": {"type": "enum", "values": ["any", "person"], "nullable": true, "access": ["read", "write"]},
        "record_after": {"type": "number", "min": 5, "max": 300, "step": 5, "unit": "s", "nullable": true, "access": ["read", "write"]},
        "last_event_at": {"type": "number", "min": 0, "unit": "s", "nullable": true, "access": ["read"]},
        "rotation": {"type": "enum", "values": ["0", "90", "180", "270"], "access": ["read", "write"]},
        "mirror": {"type": "bool", "nullable": true, "access": ["read", "write"]},
        "preload": {"type": "bool", "nullable": true, "access": ["read", "write"]}
      },
      "actions": {"snapshot": {"args": {}}, "snapshot_at": {"args": {"at": {"type": "number", "min": 0}}},
                  "record": {"args": {"duration": {"type": "number", "min": 1, "max": 3600}, "lookback": {"type": "number", "min": 0, "max": 60}}},
                  "refresh": {"args": {}}, "wake": {"args": {}}, "sleep": {"args": {}}, "save_clips": {"args": {}}}
    },
    "ptz": {
      "ai": {"read": "allow", "write": "confirm", "reason": "camera"},
      "options": {"supported": "list", "presets": "list", "preset_titles": "titles", "steps": "pan_tilt"},
      "properties": {
        "preset": {"type": "enum", "values_from": "presets", "nullable": true, "access": ["read"]},
        "pan": {"type": "number", "min": -1, "max": 1, "nullable": true, "access": ["read"]},
        "tilt": {"type": "number", "min": -1, "max": 1, "nullable": true, "access": ["read"]},
        "zoom": {"type": "number", "min": 0, "max": 1, "nullable": true, "access": ["read"]},
        "patrol": {"type": "bool", "nullable": true, "access": ["read", "write"]},
        "tracking": {"type": "bool", "nullable": true, "access": ["read", "write"]}
      },
      "actions": {"move": {"args": {"mode": {"type": "enum", "values": ["continuous", "relative", "absolute"]},
                                    "pan": {"type": "number", "min": -1, "max": 1}, "tilt": {"type": "number", "min": -1, "max": 1},
                                    "zoom": {"type": "number", "min": -1, "max": 1}, "speed": {"type": "number", "min": 0, "max": 1}}},
                  "stop": {"args": {}}, "home": {"args": {}},
                  "goto_preset": {"args": {"preset": {"type": "enum", "values_from": "presets"}}},
                  "save_preset": {"args": {"name": {"type": "text"}}},
                  "delete_preset": {"args": {"preset": {"type": "enum", "values_from": "presets"}}},
                  "calibrate": {"args": {}}}
    },
    "binary": {
      "ai": {"read": "allow", "write": "confirm", "reason": "setting"},
      "generic": true,
      "options": {"installer": "flag"},
      "properties": {"value": {"type": "bool", "access": "from_options"}}
    },
    "number": {
      "ai": {"read": "allow", "write": "confirm", "reason": "setting"},
      "generic": true,
      "options": {"installer": "flag"},
      "properties": {"value": {"type": "number", "range_from_options": true, "access": "from_options"}}
    },
    "enum": {
      "ai": {"read": "allow", "write": "confirm", "reason": "setting"},
      "generic": true,
      "options": {"values": "list", "titles": "titles", "installer": "flag"},
      "properties": {"value": {"type": "enum", "values_from": "values", "access": "from_options"}}
    },
    "text": {
      "ai": {"read": "allow", "write": "confirm", "reason": "setting"},
      "generic": true,
      "options": {"installer": "flag", "time": "flag"},
      "properties": {"value": {"type": "text", "nullable": true, "access": "from_options"}}
    },
    "button": {
      "ai": {"read": "allow", "write": "confirm", "reason": "setting"},
      "generic": true,
      "options": {"confirm": "flag", "installer": "flag"},
      "properties": {"available": {"type": "bool", "nullable": true, "access": ["read"]}},
      "actions": {"press": {"args": {}}}
    }
  }
}
`,cd=`"""The capability catalogue (catalog.json) and the one place that checks values against it.

The central and the controllers validate every command and live value here, so drivers never write their own
range or type checks.
"""

import json
import math
import os
import re

from drivers._core.errors import DriverError
from drivers._core.model import CATEGORIES

CATALOG_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "catalog.json")
COLOR = re.compile(r"#[0-9a-fA-F]{6}")
ENUM_VALUE = re.compile(r"[A-Za-z0-9_.:-]{1,64}")
TIME_OF_DAY = re.compile(r"([01][0-9]|2[0-3]):[0-5][0-9]")  # a text capability with the "time" option: HH:MM
VALUE_TYPES = ("bool", "number", "enum", "color", "text")
ACCESS = ("read", "write", "poll")
MAX_TEXT = 200


class Catalog:
    def __init__(self, data=None):
        if data is None:
            with open(CATALOG_FILE, encoding="utf-8") as source:
                data = json.load(source)
        self.version = data["version"]
        self.capabilities = data["capabilities"]

    def spec(self, capability):
        """The catalogue entry of \`light\` or \`sensor:temperature\`; unknown -> DriverError("unsupported")."""
        base, _, sensor_class = capability.partition(":")
        spec = self.capabilities.get(base)
        if spec is None or bool(sensor_class) != ("classes" in spec) or sensor_class and sensor_class not in spec["classes"]:
            raise DriverError("unsupported", "unknown capability %r" % capability)
        return spec

    def check_instance(self, item):
        """A driver's capability instance is well formed (type, class, category, options)."""
        spec = self.spec(item.type)
        if item.device_class is not None and item.device_class not in spec.get("device_classes", ()):
            raise DriverError("unsupported", "device class %r for %s" % (item.device_class, item.type))
        if item.category not in CATEGORIES or type(item.instance) is not int or item.instance < 1 \\
                or type(item.assumed) is not bool or not isinstance(item.options, dict):
            raise DriverError("invalid_value", "malformed capability instance %s" % item.type)
        allowed = set(spec.get("options", {}))
        if spec.get("generic"):
            allowed |= {"access", "min", "max", "step", "unit", "live", "label", "tile", "group"}
            if "tile" in item.options and type(item.options["tile"]) is not bool:
                raise DriverError("invalid_value", "option tile of %s must be true or false" % item.type)
            group = item.options.get("group")  # the settings' own panel in the full view ("Motion detection")
            if group is not None and not (isinstance(group, str) and 0 < len(group) <= 80):
                raise DriverError("invalid_value", "option group of %s must be a short text" % item.type)
        allowed.add("ai")  # what an AI may do with it, the driver's own (over the catalogue's "ai")
        if "ai" in item.options:
            check_ai(item.options["ai"], item.type)
        unknown = set(item.options) - allowed
        if unknown:
            raise DriverError("invalid_value", "unknown options %s for %s" % (sorted(unknown), item.type))
        for key, kind in spec.get("options", {}).items():
            if key in item.options and kind == "number" and type(item.options[key]) not in (int, float):
                raise DriverError("invalid_value", "option %s of %s must be a number" % (key, item.type))
            if key in item.options and kind == "text" and not (isinstance(item.options[key], str) and 0 < len(item.options[key]) <= 400):
                raise DriverError("invalid_value", "option %s of %s must be a text (at most 400 characters)" % (key, item.type))
            if key in item.options and kind == "flag" and type(item.options[key]) is not bool:
                raise DriverError("invalid_value", "option %s of %s must be true or false" % (key, item.type))
            if key in item.options and kind == "label" and not (isinstance(item.options[key], str) and 0 < len(item.options[key]) <= 80):
                raise DriverError("invalid_value", "option %s of %s must be a short text" % (key, item.type))
            if key in item.options and kind == "titles" and (not isinstance(item.options[key], dict) or not all(
                    isinstance(value, str) and ENUM_VALUE.fullmatch(value) and isinstance(title, str) and 0 < len(title) <= 80
                    for value, title in item.options[key].items())):
                raise DriverError("invalid_value", "option %s of %s must name values ({id: text})" % (key, item.type))
            if key in item.options and kind == "list" and (not isinstance(item.options[key], (list, tuple)) or not all(
                    isinstance(value, str) and ENUM_VALUE.fullmatch(value) for value in item.options[key])):
                raise DriverError("invalid_value", "option %s of %s must be a list of ids" % (key, item.type))
            if key in item.options and kind == "pan_tilt" and (not isinstance(item.options[key], dict) or not all(
                    axis in ("pan", "tilt") and type(value) in (int, float) and 0 < value <= 1
                    for axis, value in item.options[key].items())):
                raise DriverError("invalid_value", "option %s of %s must be {pan, tilt} in (0, 1]" % (key, item.type))
        for name in spec["properties"]:
            self.property(item, name)  # every property resolves (e.g. a generic number has its range)

    def property(self, item, name):
        """The resolved description of one property of a capability instance (type, range, values, access...)."""
        spec = self.spec(item.type)
        raw = spec["properties"].get(name)
        if raw is None:
            raise DriverError("unsupported", "%s has no property %r" % (item.type, name))
        resolved = {key: value for key, value in raw.items() if key not in ("values_from", "range_from_options")}
        if raw["type"] == "from_class":
            resolved.update(spec["classes"][item.type.partition(":")[2]])
        if "values_from" in raw:
            resolved["values"] = list(item.options.get(raw["values_from"]) or ())
            resolved["open"] = raw["values_from"] not in item.options  # list unknown: any well-formed id
        if raw.get("range_from_options"):
            for key in ("min", "max", "step", "unit"):
                if key in item.options:
                    resolved[key] = item.options[key]
        if raw.get("access") == "from_options":
            resolved["access"] = list(item.options.get("access", ["read"]))
        if resolved["type"] == "text" and item.options.get("time"):
            resolved["time"] = True
        if raw.get("live") is None and spec.get("generic") and item.options.get("live"):
            resolved["live"] = True
        if resolved["type"] not in VALUE_TYPES or not set(resolved["access"]) <= set(ACCESS):
            raise DriverError("invalid_value", "bad property description %s.%s" % (item.type, name))
        return resolved

    def check_value(self, item, name, value):
        """A value for one property, normalised (colour in lower case); raises DriverError("invalid_value")."""
        spec = self.property(item, name)
        if value is None:
            if spec.get("nullable"):
                return None
            raise DriverError("invalid_value", "%s.%s cannot be empty" % (item.type, name))
        kind = spec["type"]
        if kind == "bool" and type(value) is bool:
            return value
        if kind == "color" and isinstance(value, str) and COLOR.fullmatch(value):
            return value.lower()
        if kind == "text" and isinstance(value, str) and len(value) <= MAX_TEXT and (
                not spec.get("time") or TIME_OF_DAY.fullmatch(value)):
            return value
        if kind == "enum" and isinstance(value, str) and (
                value in spec["values"] or spec.get("open") and ENUM_VALUE.fullmatch(value)):
            return value
        if kind == "number" and type(value) in (int, float) and math.isfinite(value) and self._in_range(spec, value):
            return value
        raise DriverError("invalid_value", "%r is not a valid %s.%s" % (value, item.type, name))

    @staticmethod
    def _in_range(spec, value):
        low, high, step = spec.get("min"), spec.get("max"), spec.get("step")
        if low is not None and value < low or high is not None and value > high:
            return False
        if step is None:
            return True
        if float(step).is_integer() and (low is None or float(low).is_integer()):
            return type(value) is int and (value - (low or 0)) % int(step) == 0
        steps = (value - (low or 0)) / step
        return abs(steps - round(steps)) < 1e-9

    def check_set(self, item, values, live=False):
        """A command that sets properties ({"brightness": 40}); live values may only touch live properties."""
        if not isinstance(values, dict) or not values:
            raise DriverError("invalid_value", "nothing to set")
        clean = {}
        for name, value in values.items():
            spec = self.property(item, name)
            if "write" not in spec["access"]:
                raise DriverError("unsupported", "%s.%s cannot be set" % (item.type, name))
            if live and not spec.get("live"):
                raise DriverError("unsupported", "%s.%s cannot be set live" % (item.type, name))
            clean[name] = self.check_value(item, name, value)
        return clean

    def check_action(self, item, action, args):
        """An action with its arguments ({"key": "home"} for media.key)."""
        spec = self.spec(item.type).get("actions", {}).get(action)
        if spec is None:
            raise DriverError("unsupported", "%s has no action %r" % (item.type, action))
        # An argument marked "optional" (one added later: what was saved before stays valid) may be left out.
        required = {name for name, raw in spec["args"].items() if not raw.get("optional")}
        if not isinstance(args, dict) or not required <= set(args) <= set(spec["args"]):
            given = set(args) if isinstance(args, dict) else set()
            raise DriverError("invalid_value", "wrong arguments for %s.%s: it takes %s%s%s" % (
                item.type, action, ", ".join(spec["args"]) or "none",
                "; missing: " + ", ".join(sorted(required - given)) if required - given else "",
                "; unknown: " + ", ".join(sorted(given - set(spec["args"]))) if given - set(spec["args"]) else ""))
        clean = {}
        for name, raw in spec["args"].items():
            if name not in args:  # an optional one left out: empty, so a driver always finds it
                clean[name] = "" if raw["type"] == "text" else None
                continue
            argument = {key: raw[key] for key in ("type", "values", "min", "max") if key in raw}
            if "values_from" in raw:
                argument["values"] = list(item.options.get(raw["values_from"]) or ())
                argument["open"] = raw["values_from"] not in item.options
            clean[name] = self._check_argument(argument, args[name], "%s.%s.%s" % (item.type, action, name))
        return clean

    @staticmethod
    def _check_argument(spec, value, label):
        kind = spec["type"]
        if kind == "enum" and isinstance(value, str) and (
                value in spec["values"] or spec.get("open") and ENUM_VALUE.fullmatch(value)):
            return value
        if kind == "text" and isinstance(value, str) and len(value) <= MAX_TEXT:
            return value
        if kind == "number" and type(value) in (int, float) and math.isfinite(value) \\
                and spec.get("min", value) <= value <= spec.get("max", value):
            return value
        raise DriverError("invalid_value", "%r is not a valid %s" % (value, label))


_default = None


AI_LEVELS = ("allow", "confirm", "deny")


def check_ai(spec, where):
    """An "ai" level spec: {"read", "write", "off", "picture": allow | confirm | deny, "reason": a short word}."""
    if not isinstance(spec, dict) or not spec or set(spec) - {"read", "write", "off", "picture", "reason"}:
        raise DriverError("invalid_value", "the ai option of %s is {read, write, off, picture, reason}" % where)
    for key in ("read", "write", "off", "picture"):
        if key in spec and spec[key] not in AI_LEVELS:
            raise DriverError("invalid_value", "ai %s of %s must be allow, confirm or deny" % (key, where))
    if "reason" in spec and not (isinstance(spec["reason"], str) and 0 < len(spec["reason"]) <= 40):
        raise DriverError("invalid_value", "ai reason of %s must be a short word" % where)


def default_catalog():
    """The catalogue shipped next to this file (loaded once)."""
    global _default
    if _default is None:
        _default = Catalog()
    return _default
`,dd=`"""The two classes a driver writes: a Driver (capability layer) and a Connection (connection layer).

Everything else in a driver folder is data (manifest.json, models.json, strings, fixtures) or the pure protocol
code (protocol.py). The DriverHost calls drivers by address; values are checked by the Catalog before they
arrive here, so a driver never re-checks types or ranges.
"""

import os
import threading
from abc import ABC, abstractmethod
from dataclasses import dataclass, field

from drivers._core.errors import DriverError
from drivers._core.schema import load_driver_folder


@dataclass
class PairStep:
    """The answer to one pairing step: go on with \`step\`, \`done\` (with the new device's record) or \`error\`."""
    kind: str                       # "next" | "done" | "error"
    step: str | None = None         # the next step from the manifest's pairing list
    data: dict = field(default_factory=dict)
    code: str | None = None         # an error code when kind == "error"

    def __post_init__(self):
        if self.kind not in ("next", "done", "error") or (self.kind == "error") != (self.code is not None):
            raise ValueError("Invalid pairing step result")


class Connection(ABC):
    """One live link to one device: connects, reports changes, closes. Its protocol is the driver's own."""

    def __init__(self):
        self._listeners = []
        self._lock = threading.Lock()

    @abstractmethod
    def connect(self):
        """Opens the link (may block up to the driver's timeout); raises DriverError on failure."""

    @abstractmethod
    def close(self):
        """Closes the link; safe to call twice."""

    @property
    @abstractmethod
    def available(self):
        """True while the device answers."""

    def on_change(self, callback):
        """\`callback(state)\` is called with the device's new state (driver-defined dict) whenever it changes."""
        with self._lock:
            self._listeners.append(callback)

    def notify(self, state):
        with self._lock:
            listeners = list(self._listeners)
        for callback in listeners:
            callback(state)


class Driver(ABC):
    """The capability layer of one driver. Subclasses set FOLDER (their own folder) and implement the methods."""

    FOLDER = None

    def __init__(self):
        if not self.FOLDER or not os.path.isdir(self.FOLDER):
            raise ValueError("A driver needs its folder")
        self.manifest, self.models = load_driver_folder(self.FOLDER)
        self.id = self.manifest["id"]

    @abstractmethod
    def setup(self, device):
        """The Connection for a stored device record."""

    @abstractmethod
    def read_state(self, device):
        """The device model (DeviceModel) with its channels, capabilities and current state."""

    @abstractmethod
    def execute(self, device, address, command):
        """Runs one checked command ({"set": {...}} or {"action": name, "args": {...}}); returns the new state."""

    def live_write(self, device, address, value):
        """Sends one live value at once without waiting for an answer (only for \`live\` properties)."""
        raise DriverError("unsupported", "%s has no live control" % self.id)

    def prepare(self, device):  # noqa: B027 (optional hook: nothing to do by default)
        """The user is about to control the device (e.g. the pointer is over its colours): open its link now if
        opening takes long (a Bluetooth connection), so the first value does not wait. Nothing is set."""

    def discover(self, match):
        """A discovery hit that fits the manifest -> a candidate dict for the add-device list, or None."""
        return None

    def pair_step(self, step, data):
        """One step of the manifest's pairing list with the user's input -> PairStep."""
        raise DriverError("unsupported", "%s has no pairing" % self.id)

    def forget(self, device_id):
        """Drops what the driver holds for a device (its link): it was removed, or paired again."""
        links = getattr(self, "_links", None)
        link = links.pop(device_id, None) if isinstance(links, dict) else None
        if link is not None:
            link.close()

    def forget_account(self, username, device_ids):
        """The controller logged out of a maker account (\`username\`, lower case; its last device removed, or the
        owner logged out): drop its login and what the account told of \`device_ids\` (e.g. their cloud ids)."""
        return None

    def snapshot(self, device):
        """A camera's picture now -> (bytes, content type), asked by the controller when one is to be shown (the
        \`camera\` capability's "snapshot"); never part of the device model."""
        raise DriverError("unsupported", "%s gives no picture" % self.id)

    def event_pictures(self, device):
        """The pictures kept at a camera's events: [{"id", "at", "event"}], newest first."""
        return []

    def event_picture(self, device, picture_id):
        """One kept event picture -> (bytes, content type)."""
        raise DriverError("unsupported", "%s keeps no pictures" % self.id)

    def diagnostics(self, device):
        """What helps to debug this device, without any secret (keys, tokens, certificates)."""
        return {"driver": self.id}

    @staticmethod
    def quirk(model, quirk_id, firmware=None):
        """Whether a known fault of the model (models.json "quirks") holds for this firmware."""
        from drivers._core.quirks import active
        return any(item["id"] == quirk_id for item in active(model, firmware))
`,ud=`"""The error codes every driver uses (the text for the user comes from the driver's strings)."""

ERROR_CODES = ("unreachable", "auth_failed", "not_paired", "busy", "unsupported", "invalid_value", "timeout",
               "protocol_error", "wrong_key",  # wrong_key: a key that no longer fits (paired again)
               # A maker's account: it sent a code (e-mail, SMS) to type in; it asks for a captcha first; the device
               # is not in the account given.
               "verify_code", "captcha_needed", "not_in_account")


class DriverError(Exception):
    """A failure a driver reports with one of the common codes; \`detail\` is for the log, never for the user."""

    def __init__(self, code, detail=""):
        if code not in ERROR_CODES:
            raise ValueError("Unknown driver error code: %r" % (code,))
        super().__init__("%s: %s" % (code, detail) if detail else code)
        self.code = code
        self.detail = detail
`,pd=`"""A camera's picture cut from its video, for cameras that give no picture address (the Tapo cameras): the first
whole picture of its RTSP stream, decoded and made a JPEG with PyAV (FFmpeg's libraries in a wheel; it comes with
the controller's installer and update, \`requirements-controller.txt\`). Nothing else here needs it, and where it is
missing (the browser's Python) \`available()\` says so and the camera offers no picture.
"""

import fractions
import urllib.parse

from drivers._core.errors import DriverError

TIMEOUT = 8          # seconds for the whole picture (connecting, the first keyframe, decoding)
MAX_WIDTH = 4000


def available():
    """Whether pictures can be cut here (PyAV importable)."""
    try:
        import av  # noqa: F401
    except ImportError:
        return False
    return True


def with_account(url, username, password):
    """rtsp://host/path + the account -> rtsp://user:password@host/path (escaped)."""
    if not username:
        return url
    parts = urllib.parse.urlsplit(url)
    host = parts.hostname + (":%d" % parts.port if parts.port else "")
    login = "%s:%s@" % (urllib.parse.quote(username, safe=""), urllib.parse.quote(password or "", safe=""))
    return urllib.parse.urlunsplit((parts.scheme, login + host, parts.path, parts.query, parts.fragment))


def grab_jpeg(url, username="", password="", width=None, timeout=TIMEOUT):
    """The camera's picture now (JPEG bytes), from its RTSP stream (over TCP); \`width\`: made at most this wide.
    DriverError: unsupported (no PyAV here), auth_failed, unreachable, protocol_error."""
    try:
        import av
    except ImportError:
        raise DriverError("unsupported", "no picture decoder here (PyAV)")
    # TCP; a short look at the stream before decoding (the SDP already tells the codec and its parameter sets).
    options = {"rtsp_transport": "tcp", "timeout": str(int(timeout * 1000000)), "analyzeduration": "0",
               "probesize": "32"}
    try:
        container = av.open(with_account(url, username, password), options=options, timeout=timeout)
    except (av.error.FFmpegError, OSError) as error:
        text = str(error)
        if "401" in text or "Unauthorized" in text or type(error).__name__ == "HTTPUnauthorizedError":
            raise DriverError("auth_failed", "the camera did not take its account")
        raise DriverError("unreachable", text[:200])
    try:
        stream = next((item for item in container.streams if item.type == "video"), None)
        if stream is None:
            raise DriverError("protocol_error", "the stream has no video")
        frame = None
        for packet in container.demux(stream):
            for decoded in packet.decode():
                frame = decoded
                break
            if frame is not None:
                break
        if frame is None:
            raise DriverError("protocol_error", "no picture came")
        return jpeg_of(frame, width)
    except av.error.FFmpegError as error:
        raise DriverError("protocol_error", str(error)[:200])
    finally:
        container.close()


def jpeg_from_nals(codec, nals, width=None):
    """A keyframe's NAL units (its parameter sets first; codec "H264" or "H265") -> JPEG bytes."""
    try:
        import av
    except ImportError:
        raise DriverError("unsupported", "no picture decoder here (PyAV)")
    decoder = av.CodecContext.create("hevc" if codec == "H265" else "h264", "r")
    data = b"".join(b"\\x00\\x00\\x00\\x01" + nal for nal in nals)
    try:
        frames = list(decoder.decode(av.Packet(data)))
        if not frames:
            frames = list(decoder.decode(None))
    except av.error.FFmpegError as error:
        raise DriverError("protocol_error", str(error)[:200])
    if not frames:
        raise DriverError("protocol_error", "the picture could not be decoded")
    return jpeg_of(frames[0], width)


def jpeg_of(frame, width=None):
    """One decoded video frame -> JPEG bytes (FFmpeg's own JPEG encoder: no image library needed)."""
    import av
    target_width = frame.width
    if width and 0 < width < frame.width:
        target_width = max(16, int(width) // 2 * 2)
    target_height = max(16, int(round(frame.height * target_width / frame.width / 2)) * 2)
    picture = frame.reformat(width=target_width, height=target_height, format="yuvj420p")
    codec = av.CodecContext.create("mjpeg", "w")
    codec.width, codec.height, codec.pix_fmt = target_width, target_height, "yuvj420p"
    codec.time_base = fractions.Fraction(1, 25)
    codec.options = {"qscale": "4"}
    codec.qmin, codec.qmax = 2, 6
    packets = codec.encode(picture) + codec.encode(None)
    data = b"".join(bytes(packet) for packet in packets)
    if not data.startswith(b"\\xff\\xd8"):
        raise DriverError("protocol_error", "the picture could not be made")
    return data
`,md=`"""mDNS (multicast DNS) for every driver: asks the network who offers some services and reads the answers.

Each LAN address of the machine asks on its own: virtual adapters (VPN, VMs) would swallow a single question.
"""

import select
import socket
import struct
import time

MDNS = ("224.0.0.251", 5353)


def lan_addresses():
    """The machine's IPv4 addresses that can reach the home network (virtual adapters too: asking on each
    costs nothing, and the TV answers on the one it is on)."""
    addresses = set()
    try:
        for info in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            addresses.add(info[4][0])
    except OSError:
        pass
    try:  # the address the default route uses (on Linux the hostname often resolves to 127.0.1.1)
        probe = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        probe.connect(("192.0.2.1", 9))
        addresses.add(probe.getsockname()[0])
        probe.close()
    except OSError:
        pass
    return sorted(address for address in addresses if not address.startswith("127."))


def dns_name(data, offset):
    labels, jumped, end = [], False, None
    for _ in range(64):
        length = data[offset]
        if length == 0:
            offset += 1
            break
        if length & 0xC0 == 0xC0:
            if not jumped:
                end = offset + 2
            offset, jumped = struct.unpack(">H", data[offset:offset + 2])[0] & 0x3FFF, True
            continue
        labels.append(data[offset + 1:offset + 1 + length].decode("utf-8", "replace"))
        offset += 1 + length
    return ".".join(labels), end if jumped else offset


def parse(data):
    """Records of one mDNS packet: [(name, type, value)] with PTR/SRV/TXT/A decoded."""
    count = struct.unpack(">HHHH", data[4:12])
    offset = 12
    for _ in range(count[0]):
        _, offset = dns_name(data, offset)
        offset += 4
    records = []
    for _ in range(count[1] + count[2] + count[3]):
        name, offset = dns_name(data, offset)
        kind, _, _, length = struct.unpack(">HHIH", data[offset:offset + 10])
        offset += 10
        body = data[offset:offset + length]
        if kind == 12:
            records.append((name, "PTR", dns_name(data, offset)[0]))
        elif kind == 33:
            records.append((name, "SRV", (struct.unpack(">H", body[4:6])[0], dns_name(data, offset + 6)[0])))
        elif kind == 16:
            items, position = {}, 0
            while position < len(body):
                size = body[position]
                entry = body[position + 1:position + 1 + size].decode("utf-8", "replace")
                key, _, value = entry.partition("=")
                items[key] = value
                position += 1 + size
            records.append((name, "TXT", items))
        elif kind == 1 and length == 4:
            records.append((name, "A", socket.inet_ntoa(body)))
        offset += length
    return records


def question(names):
    packet = struct.pack(">HHHHHH", 0, 0, len(names), 0, 0, 0)
    for name in names:
        for part in name.split("."):
            packet += bytes([len(part)]) + part.encode()
        packet += b"\\x00" + struct.pack(">HH", 12, 0x8001)  # PTR, unicast reply asked
    return packet


def ask(services, seconds=3):
    """Asks for the given service types ("_googlecast._tcp.local", ...) on every LAN address and collects the
    answers for \`seconds\`: [(ip, name, type, value)]."""
    sockets = []
    for address in lan_addresses():
        try:
            sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_IF, socket.inet_aton(address))
            sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_TTL, 1)
            sock.bind((address, 0))
            sock.setblocking(False)
            sockets.append(sock)
        except OSError:
            continue
    records, sent, start = [], 0, time.time()
    try:
        while time.time() < start + seconds and sockets:
            if sent < 3 and time.time() >= start + sent * 1.0:
                for sock in sockets:
                    try:
                        sock.sendto(question(list(services)), MDNS)
                    except OSError:
                        pass
                sent += 1
            ready, _, _ = select.select(sockets, [], [], 0.2)
            for sock in ready:
                try:
                    data, (ip, _) = sock.recvfrom(9000)
                    records += [(ip,) + record for record in parse(data)]
                except (OSError, IndexError, struct.error, UnicodeDecodeError):
                    continue
    finally:
        for sock in sockets:
            sock.close()
    return records
`,hd=`"""The common base of every driver's mock: a Connection whose far end is a simulated device in memory.

A driver's mock.py has the same shape for every driver (docs/driver-standard.md), so the contributor tool's editor
and Check, the controllers' simulated devices and the general driver test all run it the same way:

- exactly one MockDevice subclass: the device in memory, speaking the driver's own protocol.py and answering with
  the fixtures. MockDevice() (no arguments) is a plausible device; \`for_record(record)\` the one a stored simulated
  device stands for (its model's fields), and \`record_fields()\` what pairing would have stored with it (e.g. an
  application key);
- at most one mock link, a Connection subclass made as \`MockXConnection(target, device)\`: \`target\` is what the
  driver's connection_factory gets (a record, an address, an ip), and it has the methods the driver calls on its
  real connection. A driver that only sends requests (\`request(data)\`) needs none: MockConnection serves it.

A mock link never starts a thread and never calls notify() from connect() (the driver holds its lock there): in
the browser (Pyodide) there are neither threads nor sockets. A network server around the same MockDevice (for the
tests of the real connection.py) may live in mock.py too; it imports its network modules when it is made.

The mock can be made slow, offline or flaky to try reconnects and error messages without a device.
"""

import inspect
import threading
import time
from abc import ABC, abstractmethod

from drivers._core.catalog import default_catalog
from drivers._core.driver import Connection
from drivers._core.errors import DriverError

# Typical readings by unit, so a simulated device starts plausible (the same idea as the UI's previews).
TYPICAL = {"W": 45.2, "kWh": 1.37, "V": 230.4, "A": 0.196, "°C": 21.5, "%": 46, "hPa": 1013, "lx": 320, "ppm": 640,
           "km/h": 12, "°": 225, "mm/h": 0, "mm": 0, "dBm": -61, "min": 42, "W/m²": 120, "µg/m³": 8}


def sample_state(item):
    """A plausible state of one capability instance (CapabilityInstance), every property within the catalogue's
    rules: for a mock's starting state when no recorded answer gives one."""
    catalog = default_catalog()
    state = {}
    for name in catalog.spec(item.type)["properties"]:
        spec = catalog.property(item, name)
        kind = spec["type"]
        if kind == "bool":
            state[name] = name in ("on", "available")  # a button can be pressed
        elif kind == "color":
            state[name] = "#ff8c28"
        elif kind == "enum":
            values = spec.get("values") or []
            state[name] = None if spec.get("nullable") or not values else values[0]
        elif kind == "text":
            state[name] = None
        elif kind == "number":
            low, high, step = spec.get("min"), spec.get("max"), spec.get("step")
            if high is None and spec.get("unit") in TYPICAL:
                value = TYPICAL[spec["unit"]]
            else:
                low = 0 if low is None else low
                high = low + 100 if high is None else high
                value = low + (high - low) * 0.6
                value = low + round((value - low) / step) * step if step else round(value, 1)
                if isinstance(step, int) and isinstance(low, int):
                    value = int(value)
            state[name] = value
    if item.type == "light":
        modes = item.options.get("color_modes") or ["onoff"]
        state["color_mode"] = modes[0]
    return state


class MockDevice(ABC):
    """The simulated device: answers requests in the driver's protocol and may report changes by itself."""

    def __init__(self):
        self.connection = None

    @classmethod
    def for_record(cls, record):
        """The simulated device a stored record stands for (its model's own fields, e.g. a product or a class)."""
        return cls()

    def record_fields(self):
        """What pairing would have stored with this device (merged under the record's own fields)."""
        return {}

    def simulations(self):
        """What a person could do at the device itself (a button pressed on it, a wall switch flipped, a knob
        turned): [{"id", "label": {"hu", "en"}}]. A simulated device's full view offers them ("Szimuláció"), and
        \`simulate(id)\` does one: the device changes and tells it (report) as the real one would."""
        return []

    def simulate(self, action):
        """Does one of simulations(); DriverError("unsupported") for an unknown one."""
        raise DriverError("unsupported", "no such simulated event: %r" % (action,))

    def pairing_hints(self):
        """What the person adding a simulated device would read off the real one or its app (a local key, the
        code on a TV's screen, the password they set): shown with it in the add-device dialog. {} when none."""
        return {}

    @abstractmethod
    def respond(self, request):
        """The device's answer (bytes or a protocol object) to one request, or None when it does not answer."""

    def report(self, state):
        """The device tells something by itself (a button pressed on it, a sensor reading)."""
        if self.connection is not None:
            self.connection.notify(state)


class MockConnection(Connection):
    """
    latency: seconds before each answer; offline: refuses to connect / answer;
    fail_every: every n-th request times out (0 = never). \`requests\` keeps what was sent, for tests.
    """

    def __init__(self, device, latency=0.0, offline=False, fail_every=0):
        super().__init__()
        self.device = device
        device.connection = self
        self.latency = latency
        self.offline = offline
        self.fail_every = fail_every
        self.requests = []
        self._connected = False
        self._count = 0
        self._request_lock = threading.Lock()

    def connect(self):
        if self.offline:
            raise DriverError("unreachable", "mock device is offline")
        self._connected = True

    def close(self):
        self._connected = False

    @property
    def available(self):
        return self._connected and not self.offline

    def request(self, data):
        """Sends one request to the simulated device and returns its answer (as the real link would)."""
        if not self._connected:
            self.connect()  # outside the lock: a mock link's connect() may itself ask the device something
        with self._request_lock:
            self._count += 1
            self.requests.append(data)
            failing = self.fail_every and self._count % self.fail_every == 0
        if self.latency:
            time.sleep(self.latency)
        if self.offline:
            self._connected = False
            raise DriverError("unreachable", "mock device went offline")
        if failing:
            raise DriverError("timeout", "mock request %d dropped" % self._count)
        return self.device.respond(data)


def parts(module):
    """A mock.py's (MockDevice class, mock link class or None); DriverError when it does not keep the shape."""
    def defined(base):
        return [value for _, value in inspect.getmembers(module, inspect.isclass)
                if issubclass(value, base) and value is not base and value.__module__ == module.__name__]
    devices = defined(MockDevice)
    if len(devices) != 1:
        raise DriverError("unsupported", "%s needs exactly one MockDevice" % module.__name__)
    links = [value for value in defined(Connection) if value is not MockConnection]
    if len(links) > 1:
        raise DriverError("unsupported", "%s has more than one mock link (%s)" % (
            module.__name__, ", ".join(sorted(value.__name__ for value in links))))
    return devices[0], links[0] if links else None


def link_for(link_class, target, device):
    """The connection a driver gets for its simulated device: its own mock link, or the plain MockConnection."""
    return link_class(target, device) if link_class is not None else MockConnection(device)
`,fd=`"""Modbus links a driver can use besides its own: Modbus TCP (the device itself or a gateway), Modbus RTU over TCP (a
transparent RS485-to-Ethernet or Wi-Fi converter) and Modbus RTU on a serial port of the controller (a USB-RS485
adapter). Nothing to install: the serial port is opened through the system's own terminal settings (termios: Linux
and macOS); on Windows a converter is the way.

The address tells which one, with the device's Modbus unit (slave) id:

    modbus://192.168.1.60:502?unit=1          Modbus TCP (port 502 when left out)
    rtu://192.168.1.60:4196?unit=1            RTU frames over TCP (the converter's port is needed)
    serial:/dev/ttyUSB0?baud=9600&unit=1      RTU on a serial port (9600 baud, 8N1 when left out)

request({"pdu": bytes, "unit": n}) -> the answer's PDU (an exception answer too: the caller tells it); "unit" may be
left out (the address's). Errors are DriverError: "unreachable" (no connection, no such port), "timeout" (no answer),
"invalid_value" (a wrong address), "protocol_error" (a broken answer), "unsupported" (a serial port on Windows).
"""

import os
import struct
import sys
import threading
import time
from urllib.parse import parse_qs, urlsplit

from drivers._core.driver import Connection
from drivers._core.errors import DriverError

SCHEMES = ("modbus", "rtu", "serial")
TCP_PORT = 502
BAUDS = (1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200)
TIMEOUT = 5.0
HUAWEI = 0x41   # Huawei's own function code: [0x41, sub-function, length, data…]


def is_modbus(address) -> bool:
    return isinstance(address, str) and address.strip().split(":", 1)[0].lower() in SCHEMES and ":" in address


def parse(address: str) -> dict:
    """The address -> {"scheme", "host", "port", "device", "baud", "unit"}. DriverError "invalid_value": not one."""
    address = (address or "").strip()
    scheme = address.split(":", 1)[0].lower()
    if scheme not in SCHEMES or ":" not in address:
        raise DriverError("invalid_value", "a Modbus address is modbus://host:port, rtu://host:port or serial:/dev/…")
    parts = urlsplit(address)
    query = {key: values[-1] for key, values in parse_qs(parts.query).items()}
    unknown = set(query) - {"unit", "baud"}
    if unknown:
        raise DriverError("invalid_value", "unknown: %s" % ", ".join(sorted(unknown)))
    unit = query.get("unit", "1")
    if not (unit.isdigit() and 0 <= int(unit) <= 247):
        raise DriverError("invalid_value", "the unit id is 0-247")
    found = {"scheme": scheme, "host": None, "port": None, "device": None, "baud": None, "unit": int(unit)}
    if scheme == "serial":
        device = parts.path or parts.netloc
        baud = query.get("baud", "9600")
        if not device.startswith("/dev/") or ".." in device.split("/"):
            raise DriverError("invalid_value", "a serial port is a device path, e.g. serial:/dev/ttyUSB0")
        if not (baud.isdigit() and int(baud) in BAUDS):
            raise DriverError("invalid_value", "the baud rate is one of %s" % ", ".join(map(str, BAUDS)))
        found.update(device=device, baud=int(baud))
        return found
    if "baud" in query:
        raise DriverError("invalid_value", "a baud rate only for a serial port")
    try:
        host, port = parts.hostname, parts.port
    except ValueError:
        raise DriverError("invalid_value", "the port is a number (1-65535)") from None
    if not host or parts.path not in ("", "/"):
        raise DriverError("invalid_value", "an address is %s://host:port" % scheme)
    if port is None and scheme == "rtu":
        raise DriverError("invalid_value", "the converter's port is needed: rtu://host:port")
    found.update(host=host, port=port or TCP_PORT)
    return found


# ---- frames -------------------------------------------------------------------------------------------------------

def crc16(data: bytes) -> int:
    crc = 0xFFFF
    for byte in data:
        crc ^= byte
        for _ in range(8):
            crc = (crc >> 1) ^ 0xA001 if crc & 1 else crc >> 1
    return crc


def rtu(unit: int, pdu: bytes) -> bytes:
    frame = bytes([unit]) + pdu
    return frame + struct.pack("<H", crc16(frame))


def unrtu(frame: bytes) -> tuple[int, bytes]:
    """An RTU frame -> (unit, PDU). ValueError: too short or a wrong CRC."""
    if len(frame) < 4 or struct.unpack("<H", frame[-2:])[0] != crc16(frame[:-2]):
        raise ValueError("a broken RTU frame")
    return frame[0], frame[1:-2]


def rtu_size(head: bytes) -> int:
    """The whole RTU answer's length from its first three bytes (unit, function, byte count or a register's high byte)."""
    function = head[1]
    if function & 0x80:
        return 5
    if function in (1, 2, 3, 4):
        return 5 + head[2]
    if function in (5, 6, 15, 16):
        return 8
    raise ValueError("an answer to function %d" % function)


def mbap(transaction: int, unit: int, pdu: bytes) -> bytes:
    return struct.pack(">HHHB", transaction, 0, len(pdu) + 1, unit) + pdu


# ---- the link -----------------------------------------------------------------------------------------------------

class ModbusLink(Connection):
    def __init__(self, address: str, timeout: float = TIMEOUT):
        super().__init__()
        self.address = address
        self.settings = parse(address)
        self.unit = self.settings["unit"]
        self.timeout = timeout
        self._socket = None
        self._port = None          # a serial port's file descriptor
        self._transaction = 0
        self._lock = threading.Lock()

    @property
    def available(self) -> bool:
        return self._socket is not None or self._port is not None

    def connect(self) -> None:
        with self._lock:
            self._open()

    def close(self) -> None:
        with self._lock:
            self._drop()

    def _where(self) -> str:
        settings = self.settings
        return settings["device"] if settings["scheme"] == "serial" else "%s:%s" % (settings["host"], settings["port"])

    def _open(self):
        if self.available:
            return
        if self.settings["scheme"] == "serial":
            self._port = open_serial(self.settings["device"], self.settings["baud"])
            return
        import socket
        try:
            self._socket = socket.create_connection((self.settings["host"], self.settings["port"]), timeout=self.timeout)
        except socket.timeout:
            raise DriverError("timeout", "no connection to %s" % self._where()) from None
        except OSError as error:
            raise DriverError("unreachable", "%s: %s" % (self._where(), error)) from None
        self._socket.settimeout(self.timeout)

    def _drop(self):
        if self._socket is not None:
            try:
                self._socket.close()
            except OSError:
                pass
            self._socket = None
        if self._port is not None:
            try:
                os.close(self._port)
            except OSError:
                pass
            self._port = None

    def request(self, message: dict) -> bytes:
        pdu = message.get("pdu") if isinstance(message, dict) else None
        if not isinstance(pdu, (bytes, bytearray)) or not pdu:
            raise DriverError("invalid_value", 'a request is {"pdu": bytes}')
        unit = message.get("unit", self.unit)
        with self._lock:
            for attempt in (1, 2):  # a connection the other end closed meanwhile: once more on a new one
                self._open()
                try:
                    return self._exchange(bytes(pdu), unit)
                except TimeoutError:
                    self._drop()
                    raise DriverError("timeout", "no answer from %s" % self._where()) from None
                except ValueError as error:
                    self._drop()
                    raise DriverError("protocol_error", "%s: %s" % (self._where(), error)) from None
                except OSError as error:
                    self._drop()
                    if attempt == 2:
                        raise DriverError("unreachable", "%s: %s" % (self._where(), error)) from None
        raise DriverError("unreachable", self.address)  # not reached

    def _exchange(self, pdu: bytes, unit: int) -> bytes:
        if self.settings["scheme"] == "modbus":
            self._transaction = (self._transaction + 1) & 0xFFFF
            self._socket.sendall(mbap(self._transaction, unit, pdu))
            until = time.monotonic() + self.timeout
            while True:
                transaction, _, length, _ = struct.unpack(">HHHB", self._read(7, until))
                answer = self._read(length - 1, until)
                if transaction == self._transaction:   # an earlier, late answer is skipped
                    return answer
        if self._port is not None:
            try:
                import termios
                termios.tcflush(self._port, termios.TCIFLUSH)   # what was left on the line
            except (ImportError, OSError):
                pass
        self._send(rtu(unit, pdu))
        until = time.monotonic() + self.timeout
        head = self._read(3, until)
        if head[1] == HUAWEI:   # Huawei's own function (its login, file transfer): sub-function, then a length
            head += self._read(1, until)
            size = 6 + head[3]
        else:
            size = rtu_size(head)
        _, answer = unrtu(head + self._read(size - len(head), until))
        return answer

    def _send(self, data: bytes) -> None:
        if self._socket is not None:
            self._socket.sendall(data)
        else:
            while data:
                data = data[os.write(self._port, data):]

    def _read(self, size: int, until: float) -> bytes:
        data = b""
        while len(data) < size:
            left = until - time.monotonic()
            if left <= 0:
                raise TimeoutError
            if self._socket is not None:
                import socket
                self._socket.settimeout(left)
                try:
                    part = self._socket.recv(size - len(data))
                except socket.timeout:
                    raise TimeoutError from None
                if not part:
                    raise OSError("the connection was closed")
            else:
                import select
                ready, _, _ = select.select([self._port], [], [], left)
                if not ready:
                    raise TimeoutError
                part = os.read(self._port, size - len(data))
                if not part:
                    raise OSError("the serial port was closed")
            data += part
        return data


def open_serial(device: str, baud: int) -> int:
    """A serial port opened raw at the baud rate, 8N1 -> its file descriptor."""
    if sys.platform == "win32":
        raise DriverError("unsupported", "a serial port on Windows: use an RS485-to-Ethernet converter (rtu:// or modbus://)")
    import termios
    try:
        port = os.open(device, os.O_RDWR | os.O_NOCTTY | os.O_NONBLOCK)
    except OSError as error:
        raise DriverError("unreachable", "%s: %s" % (device, error)) from None
    try:
        attributes = termios.tcgetattr(port)
        speed = getattr(termios, "B%d" % baud)
        attributes[0] = 0                                                            # iflag: raw
        attributes[1] = 0                                                            # oflag
        attributes[2] = termios.CS8 | termios.CREAD | termios.CLOCAL                 # cflag: 8N1
        attributes[3] = 0                                                            # lflag: no echo, no lines
        attributes[4] = attributes[5] = speed
        attributes[6][termios.VMIN], attributes[6][termios.VTIME] = 0, 0
        termios.tcsetattr(port, termios.TCSANOW, attributes)
    except (termios.error, OSError, AttributeError) as error:
        os.close(port)
        raise DriverError("unreachable", "%s: not a serial port (%s)" % (device, error)) from None
    return port
`,gd=`"""The device model every driver reports: a device has channels, a channel has capability instances."""

from dataclasses import dataclass, field

CATEGORIES = ("main", "config", "diagnostic")


@dataclass
class CapabilityInstance:
    type: str                       # from the catalogue, e.g. "light" or "sensor:temperature"
    instance: int = 1               # two of the same on one channel: 1, 2, ...
    device_class: str | None = None
    category: str = "main"
    assumed: bool = False           # the device cannot report this state back (IR, some BLE devices)
    options: dict = field(default_factory=dict)   # e.g. {"color_modes": ["rgb"], "effects": [...]}
    state: dict = field(default_factory=dict)     # property -> value, nothing else

    def to_dict(self):
        value = {"type": self.type, "category": self.category, "state": dict(self.state)}
        if self.instance != 1:
            value["instance"] = self.instance
        if self.device_class:
            value["device_class"] = self.device_class
        if self.assumed:
            value["assumed"] = True
        if self.options:
            value["options"] = {key: list(item) if isinstance(item, (list, tuple)) else item
                                for key, item in self.options.items()}
        return value


@dataclass
class Channel:
    index: int                      # stable, from 1; the maker's own name ("l1", "left") is only a label
    capabilities: list = field(default_factory=list)
    name: str | None = None
    room: str | None = None
    label: str | None = None

    def to_dict(self):
        value = {"index": self.index, "capabilities": [item.to_dict() for item in self.capabilities]}
        for key in ("name", "room", "label"):
            if getattr(self, key):
                value[key] = getattr(self, key)
        return value


@dataclass
class DeviceModel:
    id: str
    driver: str
    channels: list = field(default_factory=list)
    model: str | None = None
    firmware: str | None = None
    online: bool | None = None
    problem: str | None = None      # an error code while it cannot be read (e.g. auth_failed)
    reported_at: float | None = None  # when the device last reported (a sleeping one: its last wake); None: now
    queued: list | None = None      # a sleeping device's writes waiting for its wake: "channel/capability[#instance]"
    reported: list | None = None    # what its last report held ("channel/capability[#instance]"); None: not told
    reports: list | None = None     # its reports since the last read [(when, DeviceModel)] (a cloud's log); None: not told

    def capability(self, address):
        """The capability instance an address points at, or None."""
        for channel in self.channels:
            if channel.index == address.channel:
                for item in channel.capabilities:
                    if item.type == address.capability and item.instance == address.instance:
                        return item
        return None

    def to_dict(self):
        value = {"id": self.id, "driver": self.driver, "channels": [item.to_dict() for item in self.channels]}
        for key in ("model", "firmware", "online", "problem"):
            if getattr(self, key) is not None:
                value[key] = getattr(self, key)
        return value
`,vd=`"""A minimal protobuf codec for the drivers whose devices speak it (no generated code, no third-party library):
messages are {field number: value}; nested messages stay bytes until decoded."""


def _varint(value):
    out = bytearray()
    while True:
        byte = value & 0x7F
        value >>= 7
        out.append(byte | (0x80 if value else 0))
        if not value:
            return bytes(out)


def encode(message):
    """{field number: int | bool | str | bytes | dict | list} -> protobuf bytes (fields in number order)."""
    out = bytearray()
    for number in sorted(message):
        values = message[number] if isinstance(message[number], list) else [message[number]]
        for value in values:
            if isinstance(value, bool) or isinstance(value, int):
                out += _varint(number << 3) + _varint(int(value))
            else:
                data = encode(value) if isinstance(value, dict) else value.encode("utf-8") if isinstance(value, str) else value
                out += _varint(number << 3 | 2) + _varint(len(data)) + data
    return bytes(out)


def _read_varint(data, offset):
    result = shift = 0
    while True:
        byte = data[offset]
        offset += 1
        result |= (byte & 0x7F) << shift
        if not byte & 0x80:
            return result, offset
        shift += 7


def decode(data):
    """protobuf bytes -> {field number: [int | bytes]}."""
    fields, offset = {}, 0
    while offset < len(data):
        tag, offset = _read_varint(data, offset)
        number, kind = tag >> 3, tag & 7
        if kind == 0:
            value, offset = _read_varint(data, offset)
        elif kind == 2:
            length, offset = _read_varint(data, offset)
            value, offset = data[offset:offset + length], offset + length
        elif kind == 5:
            value, offset = data[offset:offset + 4], offset + 4
        elif kind == 1:
            value, offset = data[offset:offset + 8], offset + 8
        else:
            raise ValueError("unknown protobuf wire type %d" % kind)
        fields.setdefault(number, []).append(value)
    return fields


def first(fields, number, default=None):
    return fields.get(number, [default])[0]


def text(value):
    return value.decode("utf-8", "replace") if isinstance(value, bytes) else None
`,yd=`"""Known faults of a model by firmware (models.json "quirks"): which of them hold for one device.

A quirk: {"id", "firmware" (optional, e.g. "<1.4", ">=1.2,<1.5"), "assumed" (optional), "description"}. Without a
firmware range it holds for every device of the model. The driver's code refers to a quirk only by its id
(\`driver.quirk(model, "cover_profile", firmware)\`), so a new faulty firmware is a line in models.json.
"""

import re

RANGE = re.compile(r"^\\s*(<=|>=|<|>|==)\\s*(\\d+(?:\\.\\d+)*)\\s*$")


def version(text):
    """"1.3.3", "20240625-122251/1.3.3-gbdfd9b3" or "GW2000A_V3.1.4" -> (1, 3, 3) / (3, 1, 4); None if none."""
    if not isinstance(text, str):
        return None
    found = re.findall(r"(\\d+(?:\\.\\d+)+)", text)
    return tuple(int(part) for part in found[-1].split(".")) if found else None


def valid_range(spec):
    return isinstance(spec, str) and all(RANGE.match(part) for part in spec.split(","))


def in_range(firmware, spec):
    """Whether a firmware version text falls in a range like "<1.4" or ">=1.2,<1.5" (unknown firmware: no)."""
    have = version(firmware)
    if have is None:
        return False
    for part in spec.split(","):
        operator, wanted = RANGE.match(part).groups()
        wanted = tuple(int(item) for item in wanted.split("."))
        width = max(len(have), len(wanted))
        a, b = have + (0,) * (width - len(have)), wanted + (0,) * (width - len(wanted))
        if not {"<": a < b, "<=": a <= b, ">": a > b, ">=": a >= b, "==": a == b}[operator]:
            return False
    return True


def active(model, firmware=None):
    """The quirks of a model that hold for this firmware: [{"id", ...}]."""
    return [quirk for quirk in (model or {}).get("quirks", [])
            if "firmware" not in quirk or in_range(firmware, quirk["firmware"])]
`,_d=`"""Checks a driver folder's manifest.json and models.json (no third-party schema library on the controllers)."""

import json
import os
import re

from drivers._core.errors import DriverError
from drivers._core.model import CATEGORIES, CapabilityInstance
from drivers._core.quirks import valid_range

DRIVER_ID = re.compile(r"[a-z][a-z0-9_]{1,31}")
REQUIREMENT = re.compile(r"[A-Za-z0-9_.-]+==[A-Za-z0-9_.+-]+( *;[ A-Za-z0-9_.=<>!'\\"-]+)?")
TRANSPORTS = ("lan", "wifi", "ble", "zigbee", "thread", "zwave", "cloud", "bridge", "serial")
IOT_CLASSES = ("local_push", "local_polling", "cloud_push", "cloud_polling", "assumed")
PLATFORMS = ("darwin", "linux", "win32")
MAC_PATTERN = re.compile(r"([0-9A-F]{2}:){1,5}[0-9A-F]{0,2}\\*")
DISCOVERY = {"mdns": str, "ble": dict, "udp": dict, "udp_scan": dict, "dhcp": dict, "ssdp": dict, "zigbee": dict}
PAIRING_STEPS = ("confirm_device", "code", "credentials", "press_button", "choose_channels", "address")
QUALITY = ("draft", "bronze", "silver", "gold")
MANIFEST_KEYS = {"id", "name", "version", "transport", "iot_class", "platforms", "requirements", "discovery",
                 "pairing", "quality", "ui", "description", "errors", "difficulty", "account", "account_login",
                 "address_hint", "account_help"}
REPORT_INTERVAL = (10, 7 * 86400)  # a model's report_interval: how often it reports (a sensor's freshness), seconds
DEFAULT_REPORT_INTERVAL = 600     # without one: every 10 minutes at least
MULTICAST = re.compile(r"2(2[4-9]|3[0-9])\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}")
DIFFICULTY = ("easy", "medium", "hard")  # how hard connecting it is for a user: one click, some fiddling, technical
# "driver": the driver's own mapping for this capability (e.g. Tuya DP numbers); never seen by the central.
# "needs", "spec_options", "spec_range": a driver's own rules for making it per device from the device's own map (a
# Tuya device's DP codes: what it must have, which options and range come from it); not options either.
CAPABILITY_KEYS = {"type", "instance", "device_class", "category", "assumed", "driver"}
DRIVER_KEYS = {"needs", "spec_options", "spec_range"}


class SchemaError(ValueError):
    pass


def _fail(where, message):
    raise SchemaError("%s: %s" % (where, message))


def _text(value, limit=120):
    return isinstance(value, str) and 0 < len(value) <= limit


def check_manifest(data, where="manifest.json"):
    if not isinstance(data, dict):
        _fail(where, "must be an object")
    unknown = set(data) - MANIFEST_KEYS
    if unknown:
        _fail(where, "unknown keys %s" % sorted(unknown))
    for key in ("id", "name", "version", "transport", "iot_class", "platforms", "pairing", "quality"):
        if key not in data:
            _fail(where, "missing %r" % key)
    if not isinstance(data["id"], str) or not DRIVER_ID.fullmatch(data["id"]):
        _fail(where, "id must be lower case letters, digits and _")
    if not _text(data["name"]) or type(data["version"]) is not int or data["version"] < 1:
        _fail(where, "name or version is invalid")
    if data["transport"] not in TRANSPORTS or data["iot_class"] not in IOT_CLASSES or data["quality"] not in QUALITY:
        _fail(where, "transport, iot_class or quality is not one of the known values")
    if not isinstance(data["platforms"], list) or not data["platforms"] or not set(data["platforms"]) <= set(PLATFORMS):
        _fail(where, "platforms must list some of %s" % (PLATFORMS,))
    requirements = data.get("requirements", [])
    if not isinstance(requirements, list) or not all(isinstance(item, str) and REQUIREMENT.fullmatch(item)
                                                     for item in requirements):
        _fail(where, "requirements must be pinned (name==version)")
    discovery = data.get("discovery", [])
    if not isinstance(discovery, list):
        _fail(where, "discovery must be a list")
    for rule in discovery:
        if not isinstance(rule, dict) or len(rule) != 1:
            _fail(where, "each discovery rule has exactly one source")
        (source, value), = rule.items()
        if source not in DISCOVERY or not isinstance(value, DISCOVERY[source]) or not value:
            _fail(where, "discovery source %r is unknown or empty" % source)
        # A scan's question: a message (text), or "query": "driver" when it is binary or made each time (the
        # driver's scan_query(port) gives it, e.g. a TP-Link discovery packet with its checksum).
        # "address": a multicast group to ask instead of the broadcast address (e.g. WS-Discovery's 239.255.255.250).
        question = {key: item for key, item in value.items() if key != "address"} if source == "udp_scan" else {}
        if source == "udp_scan" and not (type(value.get("port")) is int and 0 < value["port"] < 65536 and (
                set(question) == {"port", "message"} and isinstance(question.get("message"), str) and 0 < len(question["message"]) <= 200
                or set(question) == {"port", "query"} and question.get("query") == "driver") and (
                "address" not in value or isinstance(value["address"], str) and MULTICAST.fullmatch(value["address"]))):
            _fail(where, "udp_scan needs a port and a message (at most 200 characters), or \\"query\\": \\"driver\\"; "
                         "its address, if any, is a multicast group (224.0.0.0-239.255.255.255)")
        # A device known by its network card's maker (the first half of its MAC address, e.g. "00:03:AC*"): the
        # controller's neighbour (ARP) table is read, as Home Assistant's DHCP matcher does.
        if source == "dhcp" and not (set(value) == {"mac"} and isinstance(value["mac"], str)
                                     and MAC_PATTERN.fullmatch(value["mac"])):
            _fail(where, "dhcp needs a \\"mac\\" pattern: the first bytes of the MAC address and *, e.g. \\"00:03:AC*\\"")
    if not isinstance(data["pairing"], list) or not all(step in PAIRING_STEPS for step in data["pairing"]):
        _fail(where, "pairing steps must be some of %s" % (PAIRING_STEPS,))
    # The maker's account its devices are bound to (e.g. "TP-Link ID"): the add-device dialog asks for its e-mail
    # address and password when a device refuses to be added without it; the driver gets them as the record's key.
    if "account" in data and not _text(data["account"], 40):
        _fail(where, "account is the short name of the maker's account (e.g. \\"TP-Link ID\\")")
    # What the account's first field is: an e-mail address (a maker's cloud account, the default), a user name
    # (a device's own account, e.g. a camera's), or none: "key" is one secret alone (e.g. a meter's decryption key).
    if "account_login" in data and (data["account_login"] not in ("email", "username", "key") or "account" not in data):
        _fail(where, "account_login is \\"email\\", \\"username\\" or \\"key\\", next to an account")
    # What to type as the address when the device is added by its address (the dialog's hint under the field).
    if "address_hint" in data and not _text(data["address_hint"], 240):
        _fail(where, "address_hint is an English text of at most 240 characters")
    # For someone with no account yet (the add-device dialog shows it under the account's fields): how to make one,
    # with links (the maker's sign-up page, its app's store pages). Its Hungarian: strings.hu.json account_help, the
    # links' labels in its labels.
    if "account_help" in data:
        helping = data["account_help"]
        links = helping.get("links", []) if isinstance(helping, dict) else None
        if not isinstance(helping, dict) or set(helping) - {"text", "links"} or "account" not in data \\
                or not _text(helping.get("text"), 400) or not isinstance(links, list) or len(links) > 4 \\
                or not all(isinstance(link, dict) and set(link) == {"label", "url"} and _text(link["label"], 40)
                           and isinstance(link["url"], str) and re.fullmatch(r"https://[^\\s\\"<>]{4,200}", link["url"])
                           for link in links):
            _fail(where, "account_help is {\\"text\\": English (at most 400), \\"links\\": [{\\"label\\", \\"url\\" (https)}] "
                         "(at most 4)}, next to an account")
    if "difficulty" in data:
        _check_difficulty(data["difficulty"], where)
    errors = data.get("errors", {})
    if not isinstance(errors, dict) or not all(isinstance(code, str) and re.fullmatch(r"[a-z_]{1,32}", code)
                                               and _text(text, 400) for code, text in errors.items()):
        _fail(where, "errors are {error code: an English text for the user} (their Hungarian in strings.hu.json)")
    ui = data.get("ui", {})
    if not isinstance(ui, dict) or set(ui) - {"extras"} or not all(
            isinstance(item, str) and DRIVER_ID.fullmatch(item.replace("-", "_")) for item in ui.get("extras", [])):
        _fail(where, "ui may only list extras (component ids)")
    return data


def _check_difficulty(value, where):
    """{"level": easy | medium | hard, "note": what makes it so, in English (its Hungarian in strings.hu.json)}."""
    if not isinstance(value, dict) or set(value) != {"level", "note"} or value["level"] not in DIFFICULTY \\
            or not _text(value["note"], 400):
        _fail(where, "difficulty is {\\"level\\": one of %s, \\"note\\": a short English text}" % (DIFFICULTY,))


def capability_from(item, where):
    """A capability description from models.json -> CapabilityInstance (its other keys are options)."""
    if not isinstance(item, dict) or "type" not in item:
        _fail(where, "a capability needs a type")
    if not isinstance(item.get("driver", {}), dict):
        _fail(where, "a capability's driver mapping must be an object")
    options = {key: value for key, value in item.items() if key not in CAPABILITY_KEYS | DRIVER_KEYS}
    capability = CapabilityInstance(item["type"], item.get("instance", 1), item.get("device_class"),
                                    item.get("category", "main"), item.get("assumed", False), options)
    if capability.category not in CATEGORIES:
        _fail(where, "unknown category %r" % capability.category)
    return capability


def check_channels(channels, catalog, where):
    if not isinstance(channels, list) or not channels:
        _fail(where, "needs at least one channel")
    seen = set()
    for channel in channels:
        if not isinstance(channel, dict) or set(channel) - {"channel", "capabilities", "label"} \\
                or type(channel.get("channel")) is not int or channel["channel"] < 1 or channel["channel"] in seen:
            _fail(where, "each channel has a unique number from 1 and its capabilities")
        seen.add(channel["channel"])
        instances = set()
        for item in channel.get("capabilities") or _fail(where, "channel %d has no capabilities" % channel["channel"]):
            capability = capability_from(item, where)
            if (capability.type, capability.instance) in instances:
                _fail(where, "channel %d has %s #%d twice" % (channel["channel"], capability.type, capability.instance))
            instances.add((capability.type, capability.instance))
            try:
                catalog.check_instance(capability)
            except DriverError as error:
                _fail(where, error.detail or error.code)


def check_models(data, catalog, where="models.json"):
    if not isinstance(data, dict) or set(data) - {"templates", "models", "description"} or "models" not in data:
        _fail(where, "must be an object with models (and optional templates)")
    templates = data.get("templates", {})
    if not isinstance(templates, dict):
        _fail(where, "templates must be an object")
    for name, channels in templates.items():
        check_channels(channels, catalog, "%s template %s" % (where, name))
    if not isinstance(data["models"], list) or not data["models"]:
        _fail(where, "needs at least one model")
    for index, model in enumerate(data["models"]):
        label = "%s model %d" % (where, index + 1)
        if not isinstance(model, dict) or set(model) - {"match", "name", "uses", "channels", "quirks", "setup", "difficulty",
                                                         "report_interval"}:
            _fail(label, "unknown keys")
        if "report_interval" in model and not (type(model["report_interval"]) is int
                                               and REPORT_INTERVAL[0] <= model["report_interval"] <= REPORT_INTERVAL[1]):
            _fail(label, "report_interval is how often it reports, in seconds (%d-%d); without it %d" % (
                REPORT_INTERVAL + (DEFAULT_REPORT_INTERVAL,)))
        if "difficulty" in model:
            _check_difficulty(model["difficulty"], label)
        if "setup" in model and not _text(model["setup"], 600):
            _fail(label, "setup is a short English text (what to do when adding this model; its Hungarian goes into "
                         "strings.hu.json \\"setup\\")")
        if not isinstance(model.get("match"), dict) or not model["match"] or not _text(model.get("name")):
            _fail(label, "needs a match and a name")
        if ("uses" in model) == ("channels" in model):
            _fail(label, "needs either uses (a template) or its own channels")
        if "uses" in model and model["uses"] not in templates:
            _fail(label, "unknown template %r" % model["uses"])
        if "channels" in model:
            check_channels(model["channels"], catalog, label)
        for quirk in model.get("quirks", []):
            if not isinstance(quirk, dict) or not _text(quirk.get("id"), 64) \\
                    or set(quirk) - {"id", "firmware", "assumed", "description"}:
                _fail(label, "each quirk needs an id (and may give firmware, assumed, description)")
            if "firmware" in quirk and not valid_range(quirk["firmware"]):
                _fail(label, "quirk %r: firmware is a range like \\"<1.4\\" or \\">=1.2,<1.5\\"" % quirk["id"])
    return data


def load_driver_folder(folder, catalog=None):
    """The checked (manifest, models) of a driver folder; raises SchemaError naming the file and the problem."""
    from drivers._core.catalog import default_catalog
    catalog = catalog or default_catalog()
    with open(os.path.join(folder, "manifest.json"), encoding="utf-8") as source:
        manifest = check_manifest(json.load(source), os.path.join(os.path.basename(folder), "manifest.json"))
    if manifest["id"] != os.path.basename(os.path.normpath(folder)):
        _fail("manifest.json", "id %r must match the folder name" % manifest["id"])
    with open(os.path.join(folder, "models.json"), encoding="utf-8") as source:
        models = check_models(json.load(source), catalog, os.path.join(os.path.basename(folder), "models.json"))
    return manifest, models
`,bd=`"""The contributor tool's "Check" button: what a driver folder has to pass before it goes to the repository, run in
the browser (Pyodide) on the folder the editor holds. The same rules as the repository applies:

- files: package.collect (the files a publish takes, the required ones, size, secrets) and through it the
  integration rules of the controllers (schema.load_driver_folder, the id is the folder's name);
- strings: strings.hu.json names the device kind and says what "unreachable" means, with known error codes only
  (tests/test_driver_rules.py EveryDriverTest keeps the repository's drivers to the same);
- imports: every module of the driver imports (publish.importable does the same in a fresh Python);
- mock: the driver reads its own mock, and its diagnostics hold no secret of the device record;
- link: the real link is written: protocol.py and connection.py are no longer the skeleton's placeholders (a driver
  that only talks to its mock is not even "draft": that level asks for the protocol from the maker's description).

check() takes the folder as JSON text ({path: text}) and returns JSON: [{"id", "ok", "problems": [...]}, ...]. The
folder is written to <base>/drivers/<id>: in the browser base is Pyodide's home (next to the drivers package); the
tests give a temporary one, so the repository's own drivers/ folder is never written.
"""

import importlib
import json
import os
import re
import sys

import package
import simulator

import drivers
from drivers._core.errors import ERROR_CODES

SECRET = "S3CR3T-0123456789abcdef"
SECRET_RECORD = {"id": "sim-check", "name": "check", "address": "simulated", "ip": "127.0.0.1:1", "key": SECRET,
                 "token": SECRET, "password": SECRET}


def _strings(files):
    try:
        strings = json.loads(files.get("strings.hu.json", ""))
    except ValueError as error:
        return ["strings.hu.json: not JSON (%s)" % error]
    problems = []
    if not strings.get("name"):
        problems.append("strings.hu.json: needs a name (the device kind shown in the UI)")
    errors = strings.get("errors") or {}
    problems += ["strings.hu.json: an error text for an unknown code: %s" % code for code in errors if code not in ERROR_CODES]
    if "unreachable" not in errors:
        problems.append("strings.hu.json: errors.unreachable is missing (what 'unreachable' means for this device)")
    try:
        english = json.loads(files.get("manifest.json", "{}")).get("errors") or {}
    except (ValueError, AttributeError):
        english = {}
    # Both languages: the English of each error text in the manifest, its Hungarian here.
    problems += ["manifest.json: errors.%s (English) is missing; its Hungarian is in strings.hu.json" % code
                 for code in sorted(set(errors) - set(english))]
    problems += ["strings.hu.json: errors.%s (Hungarian) is missing; its English is in manifest.json" % code
                 for code in sorted(set(english) - set(errors))]
    # An enum's English titles (models.json) are shown by their Hungarian in "labels".
    try:
        models = json.loads(files.get("models.json", "{}"))
    except ValueError:
        models = {}
    labels = strings.get("labels") or {}
    problems += ["strings.hu.json: labels has no Hungarian for the enum title %r" % title
                 for title in sorted(_titles(models)) if title not in labels and re.search(r"[A-Za-z]", title)]
    try:
        manifest = json.loads(files.get("manifest.json", "{}"))
    except ValueError:
        manifest = {}
    return problems + _hungarian(strings, manifest if isinstance(manifest, dict) else {},
                                 models if isinstance(models, dict) else {})


# What the UI reads from a strings.hu.json (shared/ui/src/capabilities/driverData.ts StringsFile), and the driver's own
# words kept with it ("pairing": a step's text; "classes": a sensor class's name).
STRINGS_KEYS = {"name", "title", "description", "pairing", "errors", "labels", "models", "values", "setup", "account",
                "address_hint", "account_help", "effects", "apps", "channels", "classes"}


def _translated(text, labels):
    """Whether the UI finds a Hungarian for a driver's English text in "labels": exactly, or by a {placeholder}
    template ("Input {n}" -> "Bemenet {n}"), as driverLabel() does."""
    if text in labels:
        return True
    for english in labels:
        if "{" in english:
            pattern = re.sub(r"\\\\\\{\\w+\\\\\\}", "(.+?)", re.escape(english))
            if re.fullmatch(pattern, text):
                return True
    return False


def _hungarian(strings, manifest, models):
    """Every English text the UI shows from the driver's files has its Hungarian where the UI looks for it."""
    problems = ["strings.hu.json: %r is not read by the UI (a difficulty note, a label or a name goes into \\"labels\\")"
                % key for key in sorted(set(strings) - STRINGS_KEYS)]
    labels = strings.get("labels") or {}
    for key, english in (("title", manifest.get("name")), ("description", manifest.get("description")),
                         ("account", manifest.get("account")), ("address_hint", manifest.get("address_hint")),
                         ("account_help", (manifest.get("account_help") or {}).get("text"))):
        bare_name = key == "title" and english and not re.search(r"\\b[a-z]{3,}\\b", english)  # "Shelly": the same in Hungarian
        if english and not strings.get(key) and not bare_name:
            problems.append("strings.hu.json: %s is missing (the Hungarian of the manifest's %s)"
                            % (key, "name" if key == "title" else key))
    notes = [(manifest.get("difficulty") or {}).get("note")]
    layouts = list((models.get("templates") or {}).values())
    for model in models.get("models") or []:
        if not isinstance(model, dict):
            continue
        name = model.get("name")
        # A name with a describing English word ("single-phase inverter") needs its Hungarian; a bare product name
        # ("Shelly Plus 1", "4moms mamaRoo") is the same in both languages.
        if name and re.search(r"\\b[a-z]{3,}\\b", name) and name not in (strings.get("models") or {}):
            problems.append("strings.hu.json: models has no Hungarian for the model %r" % name)
        if name and model.get("setup") and name not in (strings.get("setup") or {}):
            problems.append("strings.hu.json: setup has no Hungarian for the model %r" % name)
        notes.append((model.get("difficulty") or {}).get("note"))
        layouts.append(model.get("channels") or [])
    problems += ["strings.hu.json: labels has no Hungarian for the difficulty note %r" % note
                 for note in sorted({note for note in notes if isinstance(note, str) and note})
                 if not _translated(note, labels)]
    links = ((manifest.get("account_help") or {}).get("links") or []) if isinstance(manifest.get("account_help"), dict) else []
    problems += ["strings.hu.json: labels has no Hungarian for the account help's link %r" % link["label"]
                 for link in links if isinstance(link, dict) and isinstance(link.get("label"), str)
                 and re.search(r"\\b[a-z]{3,}\\b", link["label"]) and not _translated(link["label"], labels)]
    missing = set()
    for layout in layouts:
        for channel in layout if isinstance(layout, list) else []:
            if not isinstance(channel, dict):
                continue
            for item in channel.get("capabilities") or []:
                for key in ("label", "group"):  # its name and its panel's name
                    text = item.get(key) if isinstance(item, dict) else None
                    if isinstance(text, str) and re.search(r"[A-Za-z]", text) and not _translated(text, labels):
                        missing.add(text)
    problems += ["strings.hu.json: labels has no Hungarian for the label %r" % text for text in sorted(missing)]
    return problems


def _titles(node):
    """Every enum title (options "titles") in a models.json."""
    found = set()
    if isinstance(node, dict):
        if isinstance(node.get("titles"), dict):
            found.update(title for title in node["titles"].values() if isinstance(title, str))
        for value in node.values():
            found |= _titles(value)
    elif isinstance(node, list):
        for value in node:
            found |= _titles(value)
    return found


def _imports(driver_id, files):
    problems = []
    for path in sorted(files):
        if not path.endswith(".py") or path == "__main__.py":
            continue
        name = "drivers.%s.%s" % (driver_id, path[:-3].replace("/", ".")) if path != "__init__.py" else "drivers." + driver_id
        try:
            importlib.import_module(name)
        except Exception as error:  # noqa: BLE001 - any error of the contributor's code is the finding
            problems.append("%s: %s: %s" % (path, type(error).__name__, error))
    if "__main__.py" in files:
        try:
            compile(files["__main__.py"], "__main__.py", "exec")
        except SyntaxError as error:
            problems.append("__main__.py: SyntaxError: %s (line %s)" % (error.msg, error.lineno))
    return problems


def _mock(driver_id, files, root):
    try:
        report = json.loads(simulator.start(driver_id, json.dumps(files), root=root))
    except Exception as error:  # noqa: BLE001
        return ["the driver does not run on its mock: %s: %s" % (type(error).__name__, error)]
    problems = []
    if not report["device"].get("channels"):
        problems.append("the driver reports no channel")
    driver = simulator._session["driver"]
    try:
        diagnostics = json.dumps(driver.diagnostics(dict(SECRET_RECORD)), default=str)
    except Exception as error:  # noqa: BLE001
        problems.append("diagnostics(): %s: %s" % (type(error).__name__, error))
    else:
        if SECRET in diagnostics:
            problems.append("diagnostics() gives back a secret of the device record (key, token or password)")
    return problems + _commands(report["device"])


def _writable_value(spec, options, state):
    """One property a user may set, and a value the catalogue accepts for it (a bool flipped, else the current
    value): {name: value}, or None."""
    for name, prop in (spec.get("properties") or {}).items():
        access = prop.get("access")
        if access == "from_options":
            access = (options or {}).get("access") or []
        if "write" not in (access or []):
            continue
        current = (state or {}).get(name)
        if prop.get("type") == "bool":
            return {name: not bool(current)}
        if current is not None and prop.get("type") in ("number", "enum", "text"):
            return {name: current}
    return None


def _commands(device):
    """Every capability a user may set gets one command on the mock, as the app's controls would send it: the
    driver may refuse it (a DriverError), but it must not break (e.g. a thread the browser's Python cannot start)."""
    from drivers._core.catalog import default_catalog
    catalog, problems = default_catalog(), []
    for channel in device.get("channels") or []:
        for item in channel.get("capabilities") or []:
            try:
                spec = catalog.spec(item["type"].partition(":")[0])
            except Exception:  # noqa: BLE001 - an unknown type is the files step's to tell
                continue
            values = _writable_value(spec, item.get("options"), item.get("state"))
            if values is None:
                continue
            try:
                simulator.command(channel["index"], item["type"], item.get("instance", 1), json.dumps({"set": values}))
            except Exception as error:  # noqa: BLE001
                problems.append("channel %s %s: setting %s breaks the driver: %s: %s"
                                % (channel["index"], item["type"], json.dumps(values), type(error).__name__, error))
    return problems


# The skeleton's own words for its placeholders (devtool/python/skeleton.py): gone once the real link is written.
PLACEHOLDERS = {
    "protocol.py": "Made by the contributor tool as a starting point",
    "connection.py": "Made by the contributor tool: it does not talk to a real device yet",
    "__init__.py": "made with the Perecix Home contributor tool",
}


def _link(files):
    what = {"protocol.py": "messages", "connection.py": "link", "__init__.py": "description (what the driver is, how it talks)"}
    return ["%s: still the skeleton's placeholder; write the device's own %s (see its first lines)"
            % (path, what[path]) for path, words in PLACEHOLDERS.items() if words in files.get(path, "")]


def check(driver_id, files_text, base=None):
    """Every check on the folder -> JSON [{"id", "ok", "problems"}]; a later check is skipped when an earlier one
    it needs failed (no import without valid files)."""
    files = json.loads(files_text)
    base = base or os.path.dirname(simulator.WORK)
    root = os.path.join(base, "drivers")
    if root != simulator.WORK and root not in drivers.__path__:
        drivers.__path__.append(root)
    simulator._write(driver_id, files, root)
    for name in [name for name in sys.modules if name == "drivers." + driver_id or name.startswith("drivers.%s." % driver_id)]:
        del sys.modules[name]
    importlib.invalidate_caches()
    collected = package.collect(base, driver_id)
    results = [{"id": "files", "problems": collected["problems"]}, {"id": "strings", "problems": _strings(files)}]
    if collected["problems"]:
        results += [{"id": "imports", "problems": [], "skipped": True}, {"id": "mock", "problems": [], "skipped": True}]
    else:
        imports = _imports(driver_id, files)
        results.append({"id": "imports", "problems": imports})
        # The editor's running device keeps going: its session is put back after the mock's own run.
        running = dict(simulator._session)
        try:
            results.append({"id": "mock", "problems": [], "skipped": True} if imports else {"id": "mock", "problems": _mock(driver_id, files, root)})
        finally:
            simulator._session.clear()
            simulator._session.update(running)
    results.append({"id": "link", "problems": _link(files)})
    for item in results:
        item["ok"] = not item["problems"] and not item.get("skipped")
    return json.dumps(results)
`,kd=`"""What belongs to one driver when it goes to the repository: only its own folder's files, nothing else of the
contributor's working copy, and checked first. The publish command (publish.py) uses it today; the GitHub upload
after registration will send the very same list.

A driver needs nothing outside its folder: the central ships every drivers/*/ folder by itself
(pairing.driver_files), so no shared file is touched and two contributions never collide.
"""

import re
import sys
from pathlib import Path

# What a driver folder may hold; anything else is left out (and named).
ALLOWED_SUFFIXES = (".py", ".json", ".md")
SKIPPED_PARTS = {"__pycache__", ".pytest_cache", ".mypy_cache", ".ruff_cache", ".vscode", ".idea", ".git"}
SKIPPED_NAMES = {".DS_Store", "Thumbs.db", "desktop.ini"}
REQUIRED = ("__init__.py", "manifest.json", "models.json", "driver.py", "mock.py", "strings.hu.json")
MAX_FILE_BYTES = 512 * 1024
DRIVER_ID = re.compile(r"[a-z][a-z0-9_]{1,31}")
# Things that must never reach a repository (a pasted key, a token, a password in the code).
SECRETS = (
    (re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"), "a private key"),
    (re.compile(r"\\b(ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}"), "a GitHub token"),
    (re.compile(r"\\bAKIA[0-9A-Z]{16}\\b"), "an AWS key"),
    (re.compile(r"(?i)\\b(password|passwd|secret|api_key|apikey|token)\\b\\s*[:=]\\s*[\\"'][^\\"'\\s]{6,}[\\"']"), "a password or token"),
)


def _skipped(relative):
    return bool(SKIPPED_PARTS & set(relative.parts)) or relative.name in SKIPPED_NAMES or relative.suffix not in ALLOWED_SUFFIXES


def collect(root, driver_id):
    """{"files": [paths inside the repository], "skipped": [...], "problems": [...]} for drivers/<driver_id>/."""
    root = Path(root)
    folder = root / "drivers" / driver_id
    result = {"files": [], "skipped": [], "problems": []}
    if not DRIVER_ID.fullmatch(driver_id or ""):
        result["problems"].append("the driver id must be lower-case letters, digits and _, from a letter")
        return result
    if not folder.is_dir():
        result["problems"].append("there is no drivers/%s folder" % driver_id)
        return result
    for path in sorted(folder.rglob("*")):
        if not path.is_file():
            continue
        relative = path.relative_to(folder)
        inside = (Path("drivers") / driver_id / relative).as_posix()
        if _skipped(relative):
            result["skipped"].append(inside)
            continue
        if path.stat().st_size > MAX_FILE_BYTES:
            result["problems"].append("%s is larger than %d kB" % (inside, MAX_FILE_BYTES // 1024))
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        for pattern, what in SECRETS:
            if pattern.search(text):
                result["problems"].append("%s seems to hold %s" % (inside, what))
        result["files"].append(inside)
    names = {Path(item).relative_to(Path("drivers") / driver_id).as_posix() for item in result["files"]}
    result["problems"] += ["%s is missing" % name for name in REQUIRED if name not in names]
    if not result["problems"]:
        result["problems"] += _rules(folder)
    return result


def _rules(folder):
    """The integration rules (schema.py with the catalogue), as the controllers apply them."""
    here = Path(__file__).resolve().parents[2]
    if str(here) not in sys.path:
        sys.path.insert(0, str(here))
    from drivers._core.schema import SchemaError, load_driver_folder
    try:
        manifest, _ = load_driver_folder(str(folder))
    except (SchemaError, ValueError, OSError) as error:
        return [str(error)]
    if manifest.get("id") != folder.name:
        return ["manifest.json: its id (%s) is not the folder's name (%s)" % (manifest.get("id"), folder.name)]
    return []
`,xd=`"""The contributor tool's Python side, run in the browser by Pyodide (and by the tests in CPython).

The description files are checked by the very code the central and the controllers run (drivers/_core), and the
new driver itself runs: its folder is written next to the others, its Driver reads and commands its own mock
through the mock's own link (or a plain MockConnection; see drivers/_core/mock.py), so what the tiles show is what
the driver reports. Every function takes and returns
JSON text, so nothing depends on Pyodide's type conversion.
"""

import base64
import importlib
import inspect
import io
import json
import os
import shutil
import sys
import zipfile

import skeleton

import drivers
from drivers._core import schema
from drivers._core.address import Address
from drivers._core.catalog import default_catalog
from drivers._core.driver import Driver
from drivers._core.errors import DriverError
from drivers._core.mock import link_for
from drivers._core.mock import parts as mock_parts

# Where the new driver's folder is written: a folder of the drivers package (Pyodide: next to the others).
WORK = os.path.dirname(os.path.abspath(drivers.__file__))
_session = {}


def validate(manifest_text, models_text):
    """None when both files meet the integration rules, otherwise the first problem (as schema.py words it)."""
    try:
        schema.check_manifest(json.loads(manifest_text))
        schema.check_models(json.loads(models_text), default_catalog())
    except schema.SchemaError as error:
        return str(error)
    return None


def make_folder(manifest_text, models_text, kind_label, extra_text=None):
    """The driver skeleton's files ({path: text}) for the two descriptions; extra: {"value_names", "example_channels"}."""
    extra = json.loads(extra_text) if extra_text else {}
    return json.dumps(skeleton.make_folder(json.loads(manifest_text), json.loads(models_text), kind_label,
                                           extra.get("value_names"), extra.get("example_channels")))


def _write(driver_id, files, root):
    folder = os.path.join(root, driver_id)
    shutil.rmtree(folder, ignore_errors=True)
    for path, text in files.items():
        target = os.path.join(folder, path)
        os.makedirs(os.path.dirname(target), exist_ok=True)
        with open(target, "w", encoding="utf-8") as handle:
            handle.write(text)


def _only(module, base):
    found = [value for _, value in inspect.getmembers(module, inspect.isclass)
             if issubclass(value, base) and value is not base and value.__module__ == module.__name__]
    if len(found) != 1:
        raise DriverError("unsupported", "%s needs exactly one %s" % (module.__name__, base.__name__))
    return found[0]


def model_fields(models, name):
    """What a stored device of this model would hold (as pairing saves it): its name, and the model's match fields
    that name one thing (a Tuya product, a Shelly app, a Cast class); {} for the first model or an unknown name."""
    model = next((item for item in (models or {}).get("models") or [] if item.get("name") == name), None)
    if model is None:
        return {}
    match = {key: value for key, value in (model.get("match") or {}).items() if isinstance(value, str) and "*" not in value}
    return dict(match, model=model["name"])


def start(driver_id, files_text, root=None, keep_state=False, model=None):
    """Writes the folder, (re)loads the driver and its mock and reads the state once -> {"device", "messages"}.
    keep_state: the simulated device keeps the state it had (a file was saved while trying it), when its mock
    takes a starting state (the skeleton's does). model: the models.json model to simulate (its name; the mock's
    own device by default), made the way a controller makes a simulated device of it (MockDevice.for_record)."""
    previous = _session.get("mock") if keep_state and _session.get("driver_id") == driver_id else None
    root = root or WORK
    if root != WORK and root not in drivers.__path__:
        drivers.__path__.append(root)  # the tests write the folder elsewhere, never into the repository
    files = json.loads(files_text)
    _write(driver_id, files, root)
    try:
        fields = model_fields(json.loads(files.get("models.json") or "{}"), model) if model else {}
    except ValueError:
        fields = {}
    for name in [name for name in sys.modules if name == "drivers." + driver_id or name.startswith("drivers.%s." % driver_id)]:
        del sys.modules[name]
    importlib.invalidate_caches()
    driver_class = _only(importlib.import_module("drivers.%s.driver" % driver_id), Driver)
    mock_class, link_class = mock_parts(importlib.import_module("drivers.%s.mock" % driver_id))
    mock = None
    if previous is not None and isinstance(getattr(previous, "state", None), dict):
        try:
            mock = mock_class(state=previous.state)
        except TypeError:
            mock = None
    mock = mock or (mock_class.for_record(dict(fields, address="simulated")) if fields else mock_class())
    _session.clear()

    def connection(target):
        # One simulated device, one link: made the first time the driver asks for it (with what it passes).
        if "link" not in _session:
            _session["link"] = link_for(link_class, target, mock)
        return _session["link"]
    accepted = inspect.signature(driver_class).parameters
    options = {key: value for key, value in (("connection_factory", connection), ("log", lambda *args: None)) if key in accepted}
    _session.update(driver=driver_class(**options), mock=mock, driver_id=driver_id,
                    record=dict(mock.record_fields(), **fields, id="sim-new", address="simulated", ip="simulated"))
    return _report()


def _shown(value):
    """A protocol message that is not JSON as the editor shows it (bytes as hex)."""
    return value.hex(" ") if isinstance(value, (bytes, bytearray)) else str(value)


def _sent():
    """What the driver sent to its simulated device so far (the protocol messages)."""
    return getattr(_session.get("link"), "requests", [])


def _report(extra=None, since=0):
    driver, record = _session["driver"], _session["record"]
    device = driver.read_state(record).to_dict()
    sent = _sent()
    value = {"device": device, "messages": sent[since:-1] if len(sent) > since else []}
    value.update(extra or {})
    return json.dumps(value, default=_shown)


def command(channel, capability, instance, command_text):
    """One command ({"set": {...}} or {"action", "args"}) through the driver -> the answer, the protocol messages
    it sent and the state read back."""
    since = len(_sent())
    try:
        address = Address(_session["record"]["id"], int(channel), capability, int(instance))
        applied = _session["driver"].execute(_session["record"], address, json.loads(command_text))
    except DriverError as error:
        return json.dumps({"ok": False, "error": error.code, "detail": error.detail, "messages": _sent()[since:]}, default=_shown)
    return _report({"ok": True, "applied": applied}, since)


def snapshot():
    """A camera driver's picture now (Driver.snapshot) -> {"type", "data": base64} or {"error": code}."""
    try:
        data, kind = _session["driver"].snapshot(_session["record"])
    except DriverError as error:
        return json.dumps({"error": error.code})
    return json.dumps({"type": kind, "data": base64.b64encode(data).decode("ascii")})


def event_pictures():
    """The pictures a camera driver kept at its events: [{"id", "at", "event"}], newest first."""
    return json.dumps(_session["driver"].event_pictures(_session["record"]))


def event_picture(picture_id):
    try:
        data, kind = _session["driver"].event_picture(_session["record"], picture_id)
    except DriverError as error:
        return json.dumps({"error": error.code})
    return json.dumps({"type": kind, "data": base64.b64encode(data).decode("ascii")})


def zip_folder(driver_id, files_text):
    """The folder as a zip (base64), drivers/<id>/... inside, ready to drop into the repository."""
    data = io.BytesIO()
    with zipfile.ZipFile(data, "w", zipfile.ZIP_DEFLATED) as archive:
        for path, text in sorted(json.loads(files_text).items()):
            archive.writestr("drivers/%s/%s" % (driver_id, path), text)
    return base64.b64encode(data.getvalue()).decode("ascii")


ALLOWED_SUFFIXES = (".py", ".json", ".md")
SKIPPED_PARTS = ("__pycache__", ".pytest_cache", ".mypy_cache", ".ruff_cache", ".vscode", ".idea", ".git", ".DS_Store")


def unzip_folder(data_base64):
    """A driver folder from a zip (base64) -> {"id", "files"} or {"error"}. The folder is where its manifest.json is:
    drivers/<id>/..., <id>/... or the zip's root, as zip_folder or a hand-made archive has it. Only the files a publish
    takes too (code, data, notes; no caches)."""
    try:
        archive = zipfile.ZipFile(io.BytesIO(base64.b64decode(data_base64)))
    except (ValueError, zipfile.BadZipFile):
        return json.dumps({"error": "not_zip"})
    names = [name for name in archive.namelist() if not name.endswith("/")]
    manifests = sorted((name for name in names if name.split("/")[-1] == "manifest.json"), key=lambda name: name.count("/"))
    if not manifests:
        return json.dumps({"error": "no_manifest"})
    prefix = manifests[0][:-len("manifest.json")]
    files = {}
    for name in names:
        if not name.startswith(prefix):
            continue
        path = name[len(prefix):]
        if any(part in SKIPPED_PARTS for part in path.split("/")) or not path.endswith(ALLOWED_SUFFIXES):
            continue
        try:
            files[path] = archive.read(name).decode("utf-8")
        except UnicodeDecodeError:
            return json.dumps({"error": "not_text", "file": path})
    try:
        driver_id = json.loads(files["manifest.json"]).get("id")
    except (ValueError, AttributeError):
        driver_id = None
    if not isinstance(driver_id, str) or not schema.DRIVER_ID.fullmatch(driver_id):
        return json.dumps({"error": "no_id"})
    return json.dumps({"id": driver_id, "files": files})
`,wd=`"""The contributor tool's driver skeleton: a whole driver folder in the standard layout (docs/driver-standard.md),
made from the manifest and models the editor built.

The skeleton runs as it is: its protocol is a placeholder JSON one, which its own mock speaks, so the driver can be
tried (in the browser with Pyodide, on a controller, in the tests) before a line of the real protocol is written.
The contributor then replaces protocol.py and connection.py with the device's own; driver.py and mock.py only
speak through protocol.py, so they keep working.

make_folder() is pure: it takes the two descriptions and returns {relative path: text}.
"""

import json
from string import Template

from drivers._core.mock import sample_state
from drivers._core.schema import capability_from

TRANSPORT_WORDS = {"wifi": "Wi-Fi (HTTP, TCP or UDP on the home network)", "lan": "the local network (HTTP, TCP or UDP)",
                   "ble": "Bluetooth LE", "zigbee": "Zigbee (through a coordinator)", "thread": "Thread / Matter",
                   "zwave": "Z-Wave (through a controller)", "cloud": "the maker's cloud API (HTTPS)",
                   "bridge": "the maker's bridge or gateway"}


def class_name(driver_id):
    return "".join(part.capitalize() for part in driver_id.split("_") if part) or "Device"


# Alike channels (the outlets of a strip) read differently, as real ones would: their load is scaled by these.
LOADS = (1, 0.37, 2.1, 0.08, 1.5)


def _initial_state(models, example_channels=None):
    """The mock's starting state; example_channels: as many channels as the device would report (the ones models.json
    does not list are like its last channel: a strip whose length the device tells)."""
    model = models["models"][0]
    layout = list(models["templates"][model["uses"]] if "uses" in model else model["channels"])
    for number in range(max(item["channel"] for item in layout) + 1, (example_channels or 0) + 1):
        layout.append(dict(layout[-1], channel=number))
    state = {}
    for position, channel in enumerate(layout):
        load = LOADS[position % len(LOADS)]
        for raw in channel["capabilities"]:
            item = capability_from(raw, "models.json")
            values = sample_state(item)
            for name in ("power", "energy", "current"):
                if isinstance(values.get(name), float):
                    values[name] = round(values[name] * load, 3 if name == "current" else 2)
            state["%d/%s/%d" % (channel["channel"], item.type, item.instance)] = values
    return state


def make_folder(manifest, models, kind_label="Eszköz", value_names=None, example_channels=None):
    """{path inside drivers/<id>/: text} of a driver that runs on its mock as it is. value_names: the Hungarian names
    of choice values (strings.hu.json "values"); example_channels: the mock's channel count when the device tells how
    many it has (models.json then describes the pattern: its last channel stands for every further one)."""
    driver_id = manifest["id"]
    words = {"id": driver_id, "Name": class_name(driver_id), "name": manifest["name"],
             "transport": manifest["transport"], "transport_words": TRANSPORT_WORDS.get(manifest["transport"], manifest["transport"])}
    fill = lambda text: Template(text).substitute(words)
    strings = {
        "name": kind_label,
        "pairing": {"confirm_device": "Add meg az eszköz címét, és ellenőrizzük, hogy válaszol-e."},
        "errors": {
            "unreachable": "Az eszköz nem válaszol. Be van kapcsolva, és elérhető a vezérlőről?",
            "protocol_error": "Az eszköz érthetetlen választ adott. Lehet, hogy más firmware fut rajta.",
            "unsupported": "Ezt az eszközt vagy funkciót a bekötés még nem ismeri.",
        },
    }
    if value_names:
        strings["values"] = dict(value_names)
    manifest = dict(manifest)
    manifest.setdefault("difficulty", {"level": "medium", "note": "Added by its address; check it answers first."})
    strings.setdefault("labels", {})["Added by its address; check it answers first."] = \\
        "A címével kell felvenni; előbb nézd meg, hogy válaszol-e."
    manifest.setdefault("errors", {  # the English of strings["errors"] (both languages)
        "unreachable": "The device does not answer. Is it on, and can the controller reach it?",
        "protocol_error": "The device gave an answer we do not understand. It may run another firmware.",
        "unsupported": "The driver does not know this device or feature yet.",
    })
    return {
        "__init__.py": fill(INIT),
        "manifest.json": json.dumps(manifest, indent=2, ensure_ascii=False) + "\\n",
        "models.json": json.dumps(models, indent=2, ensure_ascii=False) + "\\n",
        "protocol.py": fill(PROTOCOL),
        "connection.py": fill(CONNECTION),
        "driver.py": fill(DRIVER),
        "mock.py": fill(MOCK),
        "diagnostics.py": fill(DIAGNOSTICS),
        "__main__.py": fill(MAIN),
        "strings.hu.json": json.dumps(strings, indent=2, ensure_ascii=False) + "\\n",
        "fixtures/state.json": json.dumps(_initial_state(models, example_channels), indent=2, ensure_ascii=False) + "\\n",
        "NOTES.md": fill(NOTES),
    }


INIT = '''"""$name: made with the Perecix Home contributor tool.

Folder layout per docs/driver-standard.md. Quality: draft (runs on its mock; the device's own protocol is still to
be written in protocol.py and connection.py).
"""

DRIVER = "$id"
'''

PROTOCOL = '''"""$name: the messages and their meaning only (no network; tested on its own).

Made by the contributor tool as a starting point: the messages below are a placeholder JSON protocol that the mock
(mock.py) speaks. Replace them with the device's own (the maker's documentation, NOTES.md), keeping what each
function means; driver.py and mock.py only speak through these functions.

    read_request()                         -> {"method": "get_state"}
    answer                                 <- {"state": {"<channel>/<capability>/<instance>": {property: value}}}
    set_request(1, "switch", 1, {"on": True})
                                           -> {"method": "set", "target": "1/switch/1", "values": {"on": true}}
    action_request(1, "cover", 1, "open", {})
                                           -> {"method": "action", "target": "1/cover/1", "action": "open", "args": {}}
"""


def key(channel: int, capability: str, instance: int = 1) -> str:
    """Where one capability's state is in the device's answer."""
    return "%d/%s/%d" % (channel, capability, instance)


def read_request() -> dict:
    return {"method": "get_state"}


def set_request(channel: int, capability: str, instance: int, values: dict) -> dict:
    return {"method": "set", "target": key(channel, capability, instance), "values": dict(values)}


def action_request(channel: int, capability: str, instance: int, action: str, args: dict) -> dict:
    return {"method": "action", "target": key(channel, capability, instance), "action": action, "args": dict(args)}


def state_of(answer: dict) -> dict[str, dict]:
    """The answer to read_request -> {key: {property: value}}; ValueError when it is not one."""
    state = answer.get("state") if isinstance(answer, dict) else None
    if not isinstance(state, dict) or not all(isinstance(value, dict) for value in state.values()):
        raise ValueError("no state in the answer")
    return state


def refused(answer: object) -> bool:
    """The device said no (an error in its answer)."""
    return not isinstance(answer, dict) or "error" in answer
'''

CONNECTION = '''"""$name: the link to one device over $transport_words.

Made by the contributor tool: it does not talk to a real device yet. Write request() for the device's transport:
send one message of protocol.py, return the device's answer, and raise DriverError when it fails
("unreachable", "timeout", "auth_failed", "protocol_error"). Until then the driver runs on its mock (mock.py).
"""

from drivers._core.driver import Connection
from drivers._core.errors import DriverError

TIMEOUT = 4


class \${Name}Connection(Connection):
    def __init__(self, address: str, timeout: float = TIMEOUT):
        super().__init__()
        self.address = address
        self.timeout = timeout
        self._available = False

    def connect(self) -> None:
        from drivers.$id import protocol
        self.request(protocol.read_request())

    def close(self) -> None:
        self._available = False

    @property
    def available(self) -> bool:
        return self._available

    def request(self, message: dict) -> dict:
        """One message of protocol.py -> the device's answer."""
        raise DriverError("unreachable", "the $transport link of $id is not written yet")
'''

DRIVER = '''"""$name: the capability layer. Every capability's state is in the device's answer under its key (protocol.key);
which capabilities there are comes from models.json."""

import os
import threading
from typing import Callable, Protocol

from drivers._core.address import Address
from drivers._core.catalog import Catalog, default_catalog
from drivers._core.driver import Driver, PairStep
from drivers._core.errors import DriverError
from drivers._core.model import CapabilityInstance, Channel, DeviceModel
from drivers._core.schema import capability_from
from drivers.$id import diagnostics, protocol


class Link(Protocol):
    """What the driver needs of a connection: connection.py's, or the mock's MockConnection."""
    available: bool

    def connect(self) -> None: ...

    def request(self, message: dict) -> dict: ...


class \${Name}Driver(Driver):
    FOLDER = os.path.dirname(os.path.abspath(__file__))

    def __init__(self, connection_factory: Callable[[str], Link] | None = None, catalog: Catalog | None = None):
        """connection_factory(address) -> a connection with request(message) (the mock's in tests)."""
        super().__init__()
        self.catalog = catalog or default_catalog()
        self._factory = connection_factory
        self._links: dict[str, Link] = {}
        self._raw: dict[str, dict] = {}
        self._lock = threading.Lock()

    def model_for(self, device: dict) -> dict:
        """The models.json entry of a stored device: its model's name is the record's "product" (as a controller
        stores it, from pairing or the simulator) or "model" (as the Dev Tool passes it); else the first model."""
        name = (device.get("product") or device.get("model")) if isinstance(device, dict) else None
        return next((model for model in self.models["models"] if model["name"] == name), self.models["models"][0])

    def _layout(self, model: dict, state: dict | None = None) -> list[tuple[int, str | None, list[CapabilityInstance]]]:
        """The channels: those of models.json, and every further one the device reports (in its state), each like the
        last channel of models.json: a strip or a row whose length the device tells, not the model."""
        layout = list(self.models["templates"][model["uses"]] if "uses" in model else model["channels"])
        listed = {item["channel"] for item in layout}
        reported = sorted({int(key.split("/")[0]) for key in state or {} if key.split("/")[0].isdigit()} - listed)
        layout += [dict(layout[-1], channel=number, label=None) for number in reported]
        return [(item["channel"], item.get("label"), [capability_from(spec, "models.json") for spec in item["capabilities"]])
                for item in layout]

    def _link(self, address: str) -> Link:
        if self._factory:
            return self._factory(address)
        from drivers.$id.connection import \${Name}Connection
        return \${Name}Connection(address)

    def setup(self, device: dict) -> Link:
        with self._lock:
            link = self._links.get(device["id"])
            if link is None:
                link = self._links[device["id"]] = self._link(device["address"])
            return link

    def _ask(self, device: dict, message: dict) -> dict:
        answer = self.setup(device).request(message)
        if protocol.refused(answer):
            raise DriverError("protocol_error", "the device refused %s" % message.get("method"))
        return answer

    # ---- state ----------------------------------------------------------------------------------------------

    def read_state(self, device: dict) -> DeviceModel:
        model = self.model_for(device)
        try:
            state = protocol.state_of(self._ask(device, protocol.read_request()))
        except ValueError as error:
            state, problem = {}, DriverError("protocol_error", str(error))
        except DriverError as error:
            state, problem = {}, error
        else:
            problem = None
        self._raw[device["id"]] = state
        result = self._build(device, model, state)
        if problem is not None:
            result.online, result.problem = False, problem.code
        return result

    def _build(self, device: dict, model: dict, state: dict) -> DeviceModel:
        names = device.get("channel_names") or {}
        channels = []
        for index, label, items in self._layout(model, state):
            for item in items:
                item.state = dict(state.get(protocol.key(index, item.type, item.instance)) or {})
            channels.append(Channel(index, items, name=names.get(str(index)), label=label))
        return DeviceModel(device["id"], self.id, channels, model=model["name"], online=True)

    # ---- commands -------------------------------------------------------------------------------------------

    def execute(self, device: dict, address: Address, command: dict) -> dict:
        target = None
        for index, _, items in self._layout(self.model_for(device), self._raw.get(device["id"])):
            for item in items:
                if index == address.channel and item.type == address.capability and item.instance == address.instance:
                    target = item
        if target is None:
            raise DriverError("unsupported", "%s has no %s" % (device["id"], address.capability))
        if "set" in command:
            values = self.catalog.check_set(target, command["set"])
            self._ask(device, protocol.set_request(address.channel, target.type, target.instance, values))
            return dict(values)
        if "action" in command:
            args = self.catalog.check_action(target, command["action"], command.get("args") or {})
            self._ask(device, protocol.action_request(address.channel, target.type, target.instance, command["action"], args))
            return {}
        raise DriverError("unsupported", "a command sets values or runs an action")

    # ---- adding ---------------------------------------------------------------------------------------------

    def pair_step(self, step: str, data: dict) -> PairStep:
        """confirm_device: the device answers at the address the user gave."""
        address = data.get("address") if isinstance(data, dict) else None
        if step != "confirm_device":
            return PairStep("error", code="unsupported")
        if not isinstance(address, str) or not address.strip():
            return PairStep("error", code="invalid_value")
        try:
            self._link(address.strip()).connect()
        except DriverError as error:
            return PairStep("error", code=error.code)
        return PairStep("done", data={"driver": self.id, "address": address.strip(), "model": self.model_for(data)["name"]})

    def diagnostics(self, device: dict) -> dict:
        return diagnostics.collect(self.id, device, self._links.get(device["id"]), self._raw.get(device["id"]))
'''

MOCK = '''"""A simulated $name: answers the messages of protocol.py from a state in memory (fixtures/state.json), so the
driver runs unchanged without the device: in the tests, in the contributor tool and on simulated controllers."""

import copy
import json
from pathlib import Path

from drivers._core.mock import MockDevice, sample_state
from drivers._core.schema import capability_from
from drivers.$id import protocol

FOLDER = Path(__file__).parent
FIXTURE = json.loads((FOLDER / "fixtures" / "state.json").read_text(encoding="utf-8"))


def starting_state(model_name: str | None = None) -> dict[str, dict]:
    """fixtures/state.json, and a plausible state for a capability of the model (models.json; the first one by
    default) that the fixture does not have (yet)."""
    state = copy.deepcopy(FIXTURE)
    models = json.loads((FOLDER / "models.json").read_text(encoding="utf-8"))
    model = next((item for item in models["models"] if item["name"] == model_name), models["models"][0])
    for channel in models["templates"][model["uses"]] if "uses" in model else model["channels"]:
        for raw in channel["capabilities"]:
            item = capability_from(raw, "models.json")
            state.setdefault(protocol.key(channel["channel"], item.type, item.instance), sample_state(item))
    return state

# What the device does on an action: (capability, action) -> the properties it changes.
ACTIONS = {
    ("cover", "open"): {"position": 100, "state": "open"},
    ("cover", "close"): {"position": 0, "state": "closed"},
    ("cover", "stop"): {"state": "stopped"},
    ("appliance", "start"): {"state": "running"},
    ("appliance", "pause"): {"state": "paused"},
}


class Mock\${Name}(MockDevice):
    def __init__(self, state: dict | None = None, model: str | None = None):
        """state: carry on from an earlier state (what models.json still has; anything new starts plausible);
        model: the models.json model it is (its name; the first one by default)."""
        super().__init__()
        self.model = model
        self.state = starting_state(model)
        for key, part in (state or {}).items():
            if key in self.state:
                self.state[key] = copy.deepcopy(part)

    @classmethod
    def for_record(cls, record: dict) -> "Mock\${Name}":
        """The simulated device a stored record stands for: its model's name is the record's "product" (a
        controller's simulated device) or "model" (the Dev Tool's)."""
        return cls(model=record.get("product") or record.get("model"))

    def respond(self, request: dict) -> dict:
        method = request.get("method") if isinstance(request, dict) else None
        if method == "get_state":
            return {"state": copy.deepcopy(self.state)}
        part = self.state.get(request.get("target")) if method in ("set", "action") else None
        if part is None:
            return {"error": "unknown request"}
        if method == "set":
            part.update(request.get("values") or {})
            if "on" in (request.get("values") or {}):
                self._power(request["target"], part["on"])
        else:
            part.update(ACTIONS.get((request["target"].split("/")[1], request.get("action")), {}))
        return {"ok": True}

    def _power(self, target: str, on: bool) -> None:
        """A switched-off channel draws no power; switched on, it draws what it did at the start (its meter shows it)."""
        channel = target.split("/")[0]
        for key, part in self.state.items():
            if key.startswith(channel + "/power_meter/"):
                start = starting_state(self.model).get(key) or {}
                part.update(power=start.get("power") if on else 0.0, current=start.get("current") if on else 0.0)
'''

DIAGNOSTICS = '''"""What helps to debug one $name, without any secret (keys, tokens, passwords are never added)."""


def collect(driver_id: str, device: dict, link: object, raw_state: dict | None) -> dict:
    return {
        "driver": driver_id,
        "address": device.get("address"),
        "available": bool(link and getattr(link, "available", False)),
        "capabilities": sorted(raw_state or {}),
    }
'''

MAIN = '''"""Try the $name driver from the command line:
    python -m drivers.$id mock              the simulated device's state, read by the driver (no device needed)
    python -m drivers.$id state <address>   the real device's state (once connection.py is written)
"""

import json
import sys

from drivers._core.errors import DriverError
from drivers._core.mock import MockConnection
from drivers.$id.driver import \${Name}Driver
from drivers.$id.mock import Mock\${Name}


def main(argv: list[str] | None = None) -> int:
    args = sys.argv[1:] if argv is None else argv
    if args[:1] == ["mock"] and len(args) == 1:
        mock = Mock\${Name}()
        driver = \${Name}Driver(connection_factory=lambda address: MockConnection(mock))
        device = {"id": "d-mock", "address": "mock"}
    elif args[:1] == ["state"] and len(args) == 2:
        driver = \${Name}Driver()
        device = {"id": "d-cli", "address": args[1]}
    else:
        print(__doc__)
        return 2
    try:
        model = driver.read_state(device)
    except DriverError as error:
        print("error: %s" % error, file=sys.stderr)
        return 1
    print(json.dumps(model.to_dict(), indent=2, ensure_ascii=False))
    return 0 if model.online else 1


if __name__ == "__main__":
    sys.exit(main())
'''

NOTES = '''# $name – összevető jegyzet

A Perecix Home fejlesztőfelületén készült váz. A bekötés a saját mock-ján már fut, a valódi protokoll
(\`protocol.py\`, \`connection.py\`) még hiányzik.

## Források

1. **Gyártó:** a gyártó leírása a protokollról (hol érhető el, milyen verzió).
2. **Mások megoldása:** hogyan kötik be ugyanezt más projektek (Home Assistant, openHAB, Zigbee2MQTT, Z-Wave JS,
   ESPHome). Csak ötletnek és protokoll-ismeretnek; kódot nem veszünk át, és nem függünk tőlük.
3. **Hibajegyek:** milyen hibákba futottak mások ezzel az eszközzel.

## Furcsaságok

- (Firmware-eltérések, lassú válasz, nem jelentett állapot. Ami modellhez köthető, az a \`models.json\`
  \`quirks\` listájába kerül.)

## Nyitott kérdések

- **A valódi kapcsolat:** a \`connection.py\` még nem beszél az eszközzel ($transport).
- **Felfedezés:** a \`manifest.json\` \`discovery\` listája üres; ha az eszköz bejelenti magát (mDNS, BLE, UDP), ide kerül.
'''
`;var jd=Object.defineProperty,T=(e,t)=>jd(e,"name",{value:t,configurable:!0}),Er=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,s)=>(typeof require<"u"?require:t)[s]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),Ed=(()=>{for(var e=new Uint8Array(128),t=0;t<64;t++)e[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return s=>{for(var r=s.length,a=new Uint8Array((r-(s[r-1]=="=")-(s[r-2]=="="))*3/4|0),i=0,o=0;i<r;){var l=e[s.charCodeAt(i++)],c=e[s.charCodeAt(i++)],d=e[s.charCodeAt(i++)],u=e[s.charCodeAt(i++)];a[o++]=l<<2|c>>4,a[o++]=c<<4|d>>2,a[o++]=d<<6|u}return a}})();function Sr(e){return!isNaN(parseFloat(e))&&isFinite(e)}T(Sr,"_isNumber");function Le(e){return e.charAt(0).toUpperCase()+e.substring(1)}T(Le,"_capitalize");function Zn(e){return function(){return this[e]}}T(Zn,"_getter");var en=["isConstructor","isEval","isNative","isToplevel"],nn=["columnNumber","lineNumber"],tn=["fileName","functionName","source"],Sd=["args"],Td=["evalOrigin"],zn=en.concat(nn,tn,Sd,Td);function fe(e){if(e)for(var t=0;t<zn.length;t++)e[zn[t]]!==void 0&&this["set"+Le(zn[t])](e[zn[t]])}T(fe,"StackFrame");fe.prototype={getArgs:T(function(){return this.args},"getArgs"),setArgs:T(function(e){if(Object.prototype.toString.call(e)!=="[object Array]")throw new TypeError("Args must be an Array");this.args=e},"setArgs"),getEvalOrigin:T(function(){return this.evalOrigin},"getEvalOrigin"),setEvalOrigin:T(function(e){if(e instanceof fe)this.evalOrigin=e;else if(e instanceof Object)this.evalOrigin=new fe(e);else throw new TypeError("Eval Origin must be an Object or StackFrame")},"setEvalOrigin"),toString:T(function(){var e=this.getFileName()||"",t=this.getLineNumber()||"",s=this.getColumnNumber()||"",r=this.getFunctionName()||"";return this.getIsEval()?e?"[eval] ("+e+":"+t+":"+s+")":"[eval]:"+t+":"+s:r?r+" ("+e+":"+t+":"+s+")":e+":"+t+":"+s},"toString")};fe.fromString=T(function(e){var t=e.indexOf("("),s=e.lastIndexOf(")"),r=e.substring(0,t),a=e.substring(t+1,s).split(","),i=e.substring(s+1);if(i.indexOf("@")===0)var o=/@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(i,""),l=o[1],c=o[2],d=o[3];return new fe({functionName:r,args:a||void 0,fileName:l,lineNumber:c||void 0,columnNumber:d||void 0})},"StackFrame$$fromString");for(Be=0;Be<en.length;Be++)fe.prototype["get"+Le(en[Be])]=Zn(en[Be]),fe.prototype["set"+Le(en[Be])]=(function(e){return function(t){this[e]=!!t}})(en[Be]);var Be;for($e=0;$e<nn.length;$e++)fe.prototype["get"+Le(nn[$e])]=Zn(nn[$e]),fe.prototype["set"+Le(nn[$e])]=(function(e){return function(t){if(!Sr(t))throw new TypeError(e+" must be a Number");this[e]=Number(t)}})(nn[$e]);var $e;for(Ke=0;Ke<tn.length;Ke++)fe.prototype["get"+Le(tn[Ke])]=Zn(tn[Ke]),fe.prototype["set"+Le(tn[Ke])]=(function(e){return function(t){this[e]=String(t)}})(tn[Ke]);var Ke,ct=fe;function Tr(){var e=/^\s*at .*(\S+:\d+|\(native\))/m,t=/^(eval@)?(\[native code])?$/;return{parse:T(function(s){if(s.stack&&s.stack.match(e))return this.parseV8OrIE(s);if(s.stack)return this.parseFFOrSafari(s);throw new Error("Cannot parse given Error object")},"ErrorStackParser$$parse"),extractLocation:T(function(s){if(s.indexOf(":")===-1)return[s];var r=/(.+?)(?::(\d+))?(?::(\d+))?$/,a=r.exec(s.replace(/[()]/g,""));return[a[1],a[2]||void 0,a[3]||void 0]},"ErrorStackParser$$extractLocation"),parseV8OrIE:T(function(s){var r=s.stack.split(`
`).filter(function(a){return!!a.match(e)},this);return r.map(function(a){a.indexOf("(eval ")>-1&&(a=a.replace(/eval code/g,"eval").replace(/(\(eval at [^()]*)|(,.*$)/g,""));var i=a.replace(/^\s+/,"").replace(/\(eval code/g,"(").replace(/^.*?\s+/,""),o=i.match(/ (\(.+\)$)/);i=o?i.replace(o[0],""):i;var l=this.extractLocation(o?o[1]:i),c=o&&i||void 0,d=["eval","<anonymous>"].indexOf(l[0])>-1?void 0:l[0];return new ct({functionName:c,fileName:d,lineNumber:l[1],columnNumber:l[2],source:a})},this)},"ErrorStackParser$$parseV8OrIE"),parseFFOrSafari:T(function(s){var r=s.stack.split(`
`).filter(function(a){return!a.match(t)},this);return r.map(function(a){if(a.indexOf(" > eval")>-1&&(a=a.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g,":$1")),a.indexOf("@")===-1&&a.indexOf(":")===-1)return new ct({functionName:a});var i=/((.*".+"[^@]*)?[^@]*)(?:@)/,o=a.match(i),l=o&&o[1]?o[1]:void 0,c=this.extractLocation(a.replace(i,""));return new ct({functionName:l,fileName:c[0],lineNumber:c[1],columnNumber:c[2],source:a})},this)},"ErrorStackParser$$parseFFOrSafari")}}T(Tr,"ErrorStackParser");var zd=new Tr,Nd=zd;function zr(){var o;if(typeof API<"u"&&API!==globalThis.API)return API.runtimeEnv;let e=typeof Bun<"u",t=typeof Deno<"u",s=typeof process=="object"&&typeof process.versions=="object"&&typeof process.versions.node=="string"&&!process.browser,r=typeof navigator=="object"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome")===-1&&navigator.userAgent.indexOf("Safari")>-1,a=typeof read=="function"&&typeof load=="function",i=typeof navigator=="object"&&((o=navigator.userAgent)==null?void 0:o.includes("Cloudflare-Workers"));return Nr({IN_BUN:e,IN_DENO:t,IN_NODE:s,IN_SAFARI:r,IN_SHELL:a,IN_WORKERD:i})}T(zr,"getGlobalRuntimeEnv");var ge=zr();function Nr(e){let t=e.IN_NODE&&typeof module<"u"&&module.exports&&typeof Er=="function"&&typeof __dirname=="string",s=e.IN_NODE&&!t,r=!e.IN_NODE&&!e.IN_DENO&&!e.IN_BUN,a=r&&typeof window<"u"&&typeof window.document<"u"&&typeof document.createElement=="function"&&"sessionStorage"in window&&typeof globalThis.importScripts!="function",i=r&&typeof globalThis.WorkerGlobalScope<"u"&&typeof globalThis.self<"u"&&globalThis.self instanceof globalThis.WorkerGlobalScope;if(i&&Ar())throw new Error("Classic web workers are not supported");let o={...e,IN_BROWSER:r,IN_BROWSER_MAIN_THREAD:a,IN_BROWSER_WEB_WORKER:i,IN_NODE_COMMONJS:t,IN_NODE_ESM:s};if(!(o.IN_BROWSER_MAIN_THREAD||o.IN_BROWSER_WEB_WORKER||o.IN_NODE||o.IN_SHELL||o.IN_WORKERD))throw new Error(`Cannot determine runtime environment: ${JSON.stringify(o)}`);return o}T(Nr,"calculateDerivedFlags");function Ar(){try{return globalThis.importScripts("data:text/javascript,"),!0}catch{return!1}}T(Ar,"isClassicWorker");var Cr,ft,ws,Ht;async function Vt(){if(!ge.IN_NODE||(Cr=(await Ee(async()=>{const{default:i}=await import("./__vite-browser-external-BIHI7g3E.js");return{default:i}},[],import.meta.url)).default,ws=await Ee(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url),Ht=await Ee(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url),(await Ee(async()=>{const{default:i}=await import("./__vite-browser-external-BIHI7g3E.js");return{default:i}},[],import.meta.url)).default,ft=await Ee(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url),Wt=ft.sep,typeof Er<"u"))return;let e=ws,t=await Ee(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url),s=await Ee(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url),r=await Ee(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url),a={fs:e,crypto:t,ws:s,child_process:r};globalThis.require=function(i){return a[i]}}T(Vt,"initNodeModules");function Or(e,t){return ft.resolve(t||".",e)}T(Or,"node_resolvePath");function Ir(e,t){return t===void 0&&(t=location),new URL(e,t).toString()}T(Ir,"browser_resolvePath");var vn;ge.IN_NODE?vn=Or:ge.IN_SHELL?vn=T(e=>e,"resolvePath"):vn=Ir;var Wt;ge.IN_NODE||(Wt="/");function Dr(e,t){return e.startsWith("file://")&&(e=e.slice(7)),e.includes("://")?{response:fetch(e)}:{binary:Ht.readFile(e).then(s=>new Uint8Array(s.buffer,s.byteOffset,s.byteLength))}}T(Dr,"node_getBinaryResponse");function Rr(e,t){if(e.startsWith("file://")&&(e=e.slice(7)),e.includes("://"))throw new Error("Shell cannot fetch urls");return{binary:Promise.resolve(new Uint8Array(readbuffer(e)))}}T(Rr,"shell_getBinaryResponse");function Pr(e,t){let s=new URL(e,location);return{response:fetch(s,t?{integrity:t}:{})}}T(Pr,"browser_getBinaryResponse");var yn;ge.IN_NODE?yn=Dr:ge.IN_SHELL?yn=Rr:yn=Pr;async function Lr(e,t){let{response:s,binary:r}=yn(e,t);if(r)return r;let a=await s;if(!a.ok)throw new Error(`Failed to load '${e}': request failed.`);return new Uint8Array(await a.arrayBuffer())}T(Lr,"loadBinaryFile");var gt;ge.IN_NODE?gt=Mr:gt=T(async e=>await import(e),"loadScript");async function Mr(e){return e.startsWith("file://")&&(e=e.slice(7)),e.includes("://")?await import(e):await import(Cr.pathToFileURL(e).href)}T(Mr,"nodeLoadScript");async function Fr(e){if(ge.IN_NODE){await Vt();let t=await Ht.readFile(e,{encoding:"utf8"});return JSON.parse(t)}else if(ge.IN_SHELL){let t=read(e);return JSON.parse(t)}else return await(await fetch(e)).json()}T(Fr,"loadLockFile");async function Hr(){if(ge.IN_NODE_COMMONJS)return __dirname;let e;try{throw new Error}catch(r){e=r}let t=Nd.parse(e)[0].fileName;if(ge.IN_NODE&&!t.startsWith("file://")&&(t=`file://${t}`),ge.IN_NODE_ESM){let r=await Ee(()=>import("./__vite-browser-external-BIHI7g3E.js"),[],import.meta.url);return(await Ee(async()=>{const{fileURLToPath:a}=await import("./__vite-browser-external-BIHI7g3E.js");return{fileURLToPath:a}},[],import.meta.url)).fileURLToPath(r.dirname(t))}let s=t.lastIndexOf(Wt);if(s===-1)throw new Error("Could not extract indexURL path from pyodide module location. Please pass the indexURL explicitly to loadPyodide.");return t.slice(0,s)}T(Hr,"calculateDirname");function Vr(e){var t;return e.substring(0,e.lastIndexOf("/")+1)||((t=globalThis.location)==null?void 0:t.toString())||"."}T(Vr,"calculateInstallBaseUrl");function Wr(e){let t=e.FS,s=e.FS.filesystems.MEMFS,r=e.PATH,a={DIR_MODE:16895,FILE_MODE:33279,mount:T(function(i){if(!i.opts.fileSystemHandle)throw new Error("opts.fileSystemHandle is required");return s.mount.apply(null,arguments)},"mount"),syncfs:T(async(i,o,l)=>{try{let c=a.getLocalSet(i),d=await a.getRemoteSet(i),u=o?d:c,p=o?c:d;await a.reconcile(i,u,p),l(null)}catch(c){l(c)}},"syncfs"),getLocalSet:T(i=>{let o=Object.create(null);function l(u){return u!=="."&&u!==".."}T(l,"isRealDir");function c(u){return p=>r.join2(u,p)}T(c,"toAbsolute");let d=t.readdir(i.mountpoint).filter(l).map(c(i.mountpoint));for(;d.length;){let u=d.pop(),p=t.stat(u);t.isDir(p.mode)&&d.push.apply(d,t.readdir(u).filter(l).map(c(u))),o[u]={timestamp:p.mtime,mode:p.mode}}return{type:"local",entries:o}},"getLocalSet"),getRemoteSet:T(async i=>{let o=Object.create(null),l=await Ad(i.opts.fileSystemHandle);for(let[c,d]of l)c!=="."&&(o[r.join2(i.mountpoint,c)]={timestamp:d.kind==="file"?new Date((await d.getFile()).lastModified):new Date,mode:d.kind==="file"?a.FILE_MODE:a.DIR_MODE});return{type:"remote",entries:o,handles:l}},"getRemoteSet"),loadLocalEntry:T(i=>{let o=t.lookupPath(i,{}).node,l=t.stat(i);if(t.isDir(l.mode))return{timestamp:l.mtime,mode:l.mode};if(t.isFile(l.mode))return o.contents=s.getFileDataAsTypedArray(o),{timestamp:l.mtime,mode:l.mode,contents:o.contents};throw new Error("node type not supported")},"loadLocalEntry"),storeLocalEntry:T((i,o)=>{if(t.isDir(o.mode))t.mkdirTree(i,o.mode);else if(t.isFile(o.mode))t.writeFile(i,o.contents,{canOwn:!0});else throw new Error("node type not supported");t.chmod(i,o.mode),t.utime(i,o.timestamp,o.timestamp)},"storeLocalEntry"),removeLocalEntry:T(i=>{var o=t.stat(i);t.isDir(o.mode)?t.rmdir(i):t.isFile(o.mode)&&t.unlink(i)},"removeLocalEntry"),loadRemoteEntry:T(async i=>{if(i.kind==="file"){let o=await i.getFile();return{contents:new Uint8Array(await o.arrayBuffer()),mode:a.FILE_MODE,timestamp:new Date(o.lastModified)}}else{if(i.kind==="directory")return{mode:a.DIR_MODE,timestamp:new Date};throw new Error("unknown kind: "+i.kind)}},"loadRemoteEntry"),storeRemoteEntry:T(async(i,o,l)=>{let c=i.get(r.dirname(o)),d=t.isFile(l.mode)?await c.getFileHandle(r.basename(o),{create:!0}):await c.getDirectoryHandle(r.basename(o),{create:!0});if(d.kind==="file"){let u=await d.createWritable();await u.write(l.contents),await u.close()}i.set(o,d)},"storeRemoteEntry"),removeRemoteEntry:T(async(i,o)=>{await i.get(r.dirname(o)).removeEntry(r.basename(o)),i.delete(o)},"removeRemoteEntry"),reconcile:T(async(i,o,l)=>{let c=0,d=[];Object.keys(o.entries).forEach(function(y){let m=o.entries[y],g=l.entries[y];(!g||t.isFile(m.mode)&&m.timestamp.getTime()>g.timestamp.getTime())&&(d.push(y),c++)}),d.sort();let u=[];if(Object.keys(l.entries).forEach(function(y){o.entries[y]||(u.push(y),c++)}),u.sort().reverse(),!c)return;let p=o.type==="remote"?o.handles:l.handles;for(let y of d){let m=r.normalize(y.replace(i.mountpoint,"/")).substring(1);if(l.type==="local"){let g=p.get(m),_=await a.loadRemoteEntry(g);a.storeLocalEntry(y,_)}else{let g=a.loadLocalEntry(y);await a.storeRemoteEntry(p,m,g)}}for(let y of u)if(l.type==="local")a.removeLocalEntry(y);else{let m=r.normalize(y.replace(i.mountpoint,"/")).substring(1);await a.removeRemoteEntry(p,m)}},"reconcile")};e.FS.filesystems.NATIVEFS_ASYNC=a}T(Wr,"initializeNativeFS");var Ad=T(async e=>{let t=[];async function s(a){for await(let i of a.values())t.push(i),i.kind==="directory"&&await s(i)}T(s,"collect"),await s(e);let r=new Map;r.set(".",e);for(let a of t){let i=(await e.resolve(a)).join("/");r.set(i,a)}return r},"getFsHandles"),Cd=Ed("AGFzbQEAAAABDANfAGAAAW9gAW8BfwMDAgECBygCE0pzdl9HZXRFcnJvcl9pbXBvcnQAAA5Kc3ZFcnJvcl9DaGVjawABChMCBwD7AQD7GwsJACAA+xr7FAAL"),Od=(async function(){if(!(globalThis.navigator&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&typeof navigator.maxTouchPoints<"u"&&navigator.maxTouchPoints>1)))try{let e=await WebAssembly.compile(Cd);return await WebAssembly.instantiate(e)}catch(e){if(e instanceof WebAssembly.CompileError)return;throw e}})();async function Ur(){let e=await Od;if(e)return e.exports;let t=Symbol("error marker");return{Jsv_GetError_import:T(()=>t,"Jsv_GetError_import"),JsvError_Check:T(s=>s===t,"JsvError_Check")}}T(Ur,"getJsvErrorImport");function Br(e){let t={config:e,runtimeEnv:ge},s={noImageDecoding:!0,noAudioDecoding:!0,noWasmDecoding:!1,preRun:Jr(e),print:e.stdout,printErr:e.stderr,onExit(r){s.exitCode=r},thisProgram:e._sysExecutable,arguments:e.args,API:t,locateFile:T(r=>e.indexURL+r,"locateFile"),instantiateWasm:Xr(e.indexURL)};return s}T(Br,"createSettings");function $r(e){return function(t){let s="/";try{t.FS.mkdirTree(e)}catch(r){console.error(`Error occurred while making a home directory '${e}':`),console.error(r),console.error(`Using '${s}' for a home directory instead`),e=s}t.FS.chdir(e)}}T($r,"createHomeDirectory");function Kr(e){return function(t){Object.assign(t.ENV,e)}}T(Kr,"setEnvironment");function Gr(e){return e?[async t=>{t.addRunDependency("fsInitHook");try{await e(t.FS,{sitePackages:t.API.sitePackages})}finally{t.removeRunDependency("fsInitHook")}}]:[]}T(Gr,"callFsInitHook");function qr(e){let t=e.HEAPU32[e._Py_Version>>>2],s=t>>>24&255,r=t>>>16&255,a=t>>>8&255;return[s,r,a]}T(qr,"computeVersionTuple");function Yr(e){let t=Lr(e);return async s=>{s.API.pyVersionTuple=qr(s);let[r,a]=s.API.pyVersionTuple;s.FS.mkdirTree("/lib"),s.API.sitePackages=`/lib/python${r}.${a}/site-packages`,s.FS.mkdirTree(s.API.sitePackages),s.FS.mkdirTree(`/lib/python${r}.${a}/lib-dynload`),s.addRunDependency("install-stdlib");try{let i=await t;s.FS.writeFile(`/lib/python${r}${a}.zip`,i)}catch(i){console.error("Error occurred while installing the standard library:"),console.error(i)}finally{s.removeRunDependency("install-stdlib")}}}T(Yr,"installStdlib");function Jr(e){let t;return e.stdLibURL!=null?t=e.stdLibURL:t=e.indexURL+"python_stdlib.zip",[Yr(t),$r(e.env.HOME),Kr(e.env),Wr,...Gr(e.fsInit)]}T(Jr,"getFileSystemInitializationFuncs");function Xr(e){if(typeof WasmOffsetConverter<"u")return;let{binary:t,response:s}=yn(e+"pyodide.asm.wasm"),r=Ur();return function(a,i){return(async function(){let{Jsv_GetError_import:o,JsvError_Check:l}=await r;a.env.Jsv_GetError_import=o,a.env.JsvError_Check=l;try{let c;s?c=await WebAssembly.instantiateStreaming(s,a):c=await WebAssembly.instantiate(await t,a);let{instance:d,module:u}=c;i(d,u)}catch(c){console.warn("wasm instantiation failed!"),console.warn(c)}})(),{}}}T(Xr,"getInstantiateWasmFunc");var Id="314.0.7";function fn(e){return e===void 0||e.endsWith("/")?e:e+"/"}T(fn,"withTrailingSlash");var vt=Id;async function Qr(e={}){var a,i;if(await Vt(),e.lockFileContents&&e.lockFileURL)throw new Error("Can't pass both lockFileContents and lockFileURL");let t=e.indexURL||await Hr();if(t=fn(vn(t)),e.packageBaseUrl=fn(e.packageBaseUrl),e.cdnUrl=fn(e.packageBaseUrl??`https://cdn.jsdelivr.net/pyodide/v${vt}/full/`),!e.lockFileContents){let o=e.lockFileURL??t+"pyodide-lock.json";e.lockFileContents=Fr(o),e.packageBaseUrl??(e.packageBaseUrl=Vr(o))}e.indexURL=t,e.packageCacheDir&&(e.packageCacheDir=fn(vn(e.packageCacheDir)));let s={jsglobals:globalThis,stdin:globalThis.prompt?()=>globalThis.prompt():void 0,args:[],env:{},packages:[],packageCacheDir:e.packageBaseUrl,enableRunUntilComplete:!0,checkAPIVersion:!0,BUILD_ID:"990c3b51a9722d62434de2bbc9643732658d488c1b6d467f22c1b6beba80d497"},r=Object.assign(s,e);return(a=r.env).HOME??(a.HOME="/home/pyodide"),(i=r.env).PYTHONINSPECT??(i.PYTHONINSPECT="1"),r}T(Qr,"initializeConfiguration");function Zr(e){let t=Br(e),s=t.API;return s.lockFilePromise=Promise.resolve(e.lockFileContents),t}T(Zr,"createEmscriptenSettings");async function ea(e){if(e.createPyodideModule)return e.createPyodideModule;let t=`${e.indexURL}pyodide.asm.mjs`;return(await gt(t)).default}T(ea,"loadWasmScript");async function na(e,t){if(!e._loadSnapshot)return;let s=await e._loadSnapshot,r=ArrayBuffer.isView(s)?s:new Uint8Array(s);return t.noInitialRun=!0,t.INITIAL_MEMORY=r.length,r}T(na,"prepareSnapshot");async function ta(e,t){let s=await e(t);if(t.exitCode!==void 0)throw new s.ExitStatus(t.exitCode);return s}T(ta,"instantiatePyodideModule");function sa(e,t){let s=e.API;if(t.pyproxyToStringRepr&&s.setPyProxyToStringMethod(!0),t.convertNullToNone&&s.setCompatNullToNone(!0),t.toJsLiteralMap&&s.setCompatToJsLiteralMap(!0),s.version!==vt&&t.checkAPIVersion)throw new Error(`Pyodide version does not match: '${vt}' <==> '${s.version}'. If you updated the Pyodide version, make sure you also updated the 'indexURL' parameter passed to loadPyodide.`);e.locateFile=r=>{throw r.endsWith(".so")?new Error(`Failed to find dynamic library "${r}"`):new Error(`Unexpected call to locateFile("${r}")`)}}T(sa,"configureAPI");function ra(e,t,s){let r=e.API,a;return t&&(a=r.restoreSnapshot(t)),r.finalizeBootstrap(a,s._snapshotDeserializer)}T(ra,"bootstrapPyodide");async function aa(e,t){let s=e._api;return s.sys.path.insert(0,""),s._pyodide.set_excepthook(),await s.packageIndexReady,s.initializeStreams(t.stdin,t.stdout,t.stderr),e}T(aa,"finalizeSetup");async function oa(e={}){let t=await Qr(e),s=Zr(t),r=await ea(t),a=await na(t,s),i=await ta(r,s);sa(i,t);let o=ra(i,a,t);return await aa(o,t)}T(oa,"loadPyodide");const Dd=Object.assign({"../../drivers/__init__.py":sd,"../../drivers/_core/__init__.py":rd,"../../drivers/_core/address.py":ad,"../../drivers/_core/ble_proxy.py":od,"../../drivers/_core/camera.py":id,"../../drivers/_core/catalog.json":ld,"../../drivers/_core/catalog.py":cd,"../../drivers/_core/driver.py":dd,"../../drivers/_core/errors.py":ud,"../../drivers/_core/frames.py":pd,"../../drivers/_core/mdns.py":md,"../../drivers/_core/mock.py":hd,"../../drivers/_core/modbus.py":fd,"../../drivers/_core/model.py":gd,"../../drivers/_core/protobuf.py":vd,"../../drivers/_core/quirks.py":yd,"../../drivers/_core/schema.py":_d}),Rd=Object.assign({"../python/check.py":bd,"../python/package.py":kd,"../python/simulator.py":xd,"../python/skeleton.py":wd});function Pd(e){const t=new Uint8Array(e);let s="";for(let r=0;r<t.length;r+=32768)s+=String.fromCharCode(...t.subarray(r,r+32768));return btoa(s)}function js(e){if(!e.data)throw new Error(e.error??"no picture");return new Blob([Uint8Array.from(atob(e.data),t=>t.charCodeAt(0))],{type:e.type})}async function Ld(){const e=performance.now(),t=await oa({indexURL:new URL("pyodide/",document.baseURI).href}),s="/home/pyodide",r=(c,d)=>{t.FS.mkdirTree(c.slice(0,c.lastIndexOf("/"))),t.FS.writeFile(c,d)};for(const[c,d]of Object.entries(Dd))r(`${s}/${c.replace("../../","")}`,d);for(const[c,d]of Object.entries(Rd))r(`${s}/${c.replace("../python/","")}`,d);const a=t.pyimport("simulator"),i=t.pyimport("check"),o=String(t.runPython("import sys; sys.version.split()[0]")),l=c=>JSON.stringify(c);return{validate:(c,d)=>a.validate(l(c),l(d))??null,makeFolder:(c,d,u,p)=>JSON.parse(a.make_folder(l(c),l(d),u,p?l(p):null)),start:(c,d,u=!1,p)=>JSON.parse(a.start(c,l(d),null,u,p??null)),command:(c,d,u,p)=>JSON.parse(a.command(c,d,u,l(p))),snapshot:()=>js(JSON.parse(a.snapshot())),eventPictures:()=>JSON.parse(a.event_pictures()),eventPicture:c=>js(JSON.parse(a.event_picture(c))),zip:(c,d)=>{const u=Uint8Array.from(atob(a.zip_folder(c,l(d))),p=>p.charCodeAt(0));return new Blob([u],{type:"application/zip"})},unzip:c=>JSON.parse(a.unzip_folder(Pd(c))),check:(c,d)=>JSON.parse(i.check(c,l(d))),seconds:(performance.now()-e)/1e3,version:o}}let Es=null;function Md(){return Es??(Es=Ld()),Es}function Wd(){const[e,t]=f.useState({status:"loading"});return f.useEffect(()=>{let s=!0;return Md().then(r=>s&&t({status:"ready",runtime:r}),r=>s&&t({status:"failed",error:String(r)})),()=>{s=!1}},[]),e}export{qs as A,Do as C,ed as D,Qt as F,Us as I,nd as L,Gc as P,$o as a,Zc as b,fi as c,Hd as d,td as e,Vd as f,Qc as o,Wd as u};
