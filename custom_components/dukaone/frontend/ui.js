/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$2=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$3=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$3(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$2,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$2(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$1=t=>t,s$1=t$1.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r$1=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$1:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$1.litHtmlPolyfillSupport;B?.(S,k),(t$1.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=t=>(e,o)=>{ void 0!==o?o.addInitializer(()=>{customElements.define(t,e);}):customElements.define(t,e);};

const MODE_BUTTONS = [
    {
        value: 'in',
        title: 'Air supply',
        path: 'M12.08,4.08L20,12L12.08,19.92L10.67,18.5L16.17,13H2V11H16.17L10.67,5.5L12.08,4.08M20,12V22H22V2H20V12Z',
    },
    {
        value: 'inout',
        title: 'Regeneration',
        path: 'M6.45,17.45L1,12L6.45,6.55L7.86,7.96L4.83,11H19.17L16.14,7.96L17.55,6.55L23,12L17.55,17.45L16.14,16.04L19.17,13H4.83L7.86,16.04L6.45,17.45Z',
    },
    {
        value: 'out',
        title: 'Ventilation',
        path: 'M4,2H2V22H4V13H18.17L12.67,18.5L14.08,19.92L22,12L14.08,4.08L12.67,5.5L18.17,11H4V2Z',
    },
];
const SPEED_BUTTONS = [
    {
        value: 'off',
        title: 'Off',
        path: 'M12.5,2C9.64,2 8.57,4.55 9.29,7.47L15,13.16C15.87,13.37 16.81,13.81 17.28,14.73C18.46,17.1 22.03,17 22.03,12.5C22.03,8.92 18.05,8.13 14.35,10.13C14.03,9.73 13.61,9.42 13.13,9.22C13.32,8.29 13.76,7.24 14.75,6.75C17.11,5.57 17,2 12.5,2M3.28,4L2,5.27L4.47,7.73C3.22,7.74 2,8.87 2,11.5C2,15.07 5.96,15.85 9.65,13.87C9.97,14.27 10.4,14.59 10.89,14.79C10.69,15.71 10.25,16.75 9.27,17.24C6.91,18.42 7,22 11.5,22C13.8,22 14.94,20.36 14.94,18.21L18.73,22L20,20.72L3.28,4Z',
    },
    {
        value: 'low',
        title: 'Low',
        path: 'M13 19C13 17.59 13.5 16.3 14.3 15.28C14.17 14.97 14.03 14.65 13.86 14.34C14.26 14 14.57 13.59 14.77 13.11C15.26 13.21 15.78 13.39 16.25 13.67C17.07 13.25 18 13 19 13C20.05 13 21.03 13.27 21.89 13.74C21.95 13.37 22 12.96 22 12.5C22 8.92 18.03 8.13 14.33 10.13C14 9.73 13.59 9.42 13.11 9.22C13.3 8.29 13.74 7.24 14.73 6.75C17.09 5.57 17 2 12.5 2C8.93 2 8.14 5.96 10.13 9.65C9.72 9.97 9.4 10.39 9.21 10.87C8.28 10.68 7.23 10.25 6.73 9.26C5.56 6.89 2 7 2 11.5C2 15.07 5.95 15.85 9.64 13.87C9.96 14.27 10.39 14.59 10.88 14.79C10.68 15.71 10.24 16.75 9.26 17.24C6.9 18.42 7 22 11.5 22C12.31 22 13 21.78 13.5 21.41C13.19 20.67 13 19.86 13 19M12 13C11.43 13 11 12.55 11 12S11.43 11 12 11C12.54 11 13 11.45 13 12S12.54 13 12 13M17 15V17H18V23H20V15H17Z',
    },
    {
        value: 'medium',
        title: 'Medium',
        path: 'M13 19C13 17.59 13.5 16.3 14.3 15.28C14.17 14.97 14.03 14.65 13.86 14.34C14.26 14 14.57 13.59 14.77 13.11C15.26 13.21 15.78 13.39 16.25 13.67C17.07 13.25 18 13 19 13C20.05 13 21.03 13.27 21.89 13.74C21.95 13.37 22 12.96 22 12.5C22 8.92 18.03 8.13 14.33 10.13C14 9.73 13.59 9.42 13.11 9.22C13.3 8.29 13.74 7.24 14.73 6.75C17.09 5.57 17 2 12.5 2C8.93 2 8.14 5.96 10.13 9.65C9.72 9.97 9.4 10.39 9.21 10.87C8.28 10.68 7.23 10.25 6.73 9.26C5.56 6.89 2 7 2 11.5C2 15.07 5.95 15.85 9.64 13.87C9.96 14.27 10.39 14.59 10.88 14.79C10.68 15.71 10.24 16.75 9.26 17.24C6.9 18.42 7 22 11.5 22C12.31 22 13 21.78 13.5 21.41C13.19 20.67 13 19.86 13 19M12 13C11.43 13 11 12.55 11 12S11.43 11 12 11C12.54 11 13 11.45 13 12S12.54 13 12 13M16 15V17H19V18H18C16.9 18 16 18.9 16 20V23H21V21H18V20H19C20.11 20 21 19.11 21 18V17C21 15.9 20.11 15 19 15H16Z',
    },
    {
        value: 'high',
        title: 'High',
        path: 'M13 19C13 17.59 13.5 16.3 14.3 15.28C14.17 14.97 14.03 14.65 13.86 14.34C14.26 14 14.57 13.59 14.77 13.11C15.26 13.21 15.78 13.39 16.25 13.67C17.07 13.25 18 13 19 13C20.05 13 21.03 13.27 21.89 13.74C21.95 13.37 22 12.96 22 12.5C22 8.92 18.03 8.13 14.33 10.13C14 9.73 13.59 9.42 13.11 9.22C13.3 8.29 13.74 7.24 14.73 6.75C17.09 5.57 17 2 12.5 2C8.93 2 8.14 5.96 10.13 9.65C9.72 9.97 9.4 10.39 9.21 10.87C8.28 10.68 7.23 10.25 6.73 9.26C5.56 6.89 2 7 2 11.5C2 15.07 5.95 15.85 9.64 13.87C9.96 14.27 10.39 14.59 10.88 14.79C10.68 15.71 10.24 16.75 9.26 17.24C6.9 18.42 7 22 11.5 22C12.31 22 13 21.78 13.5 21.41C13.19 20.67 13 19.86 13 19M12 13C11.43 13 11 12.55 11 12S11.43 11 12 11C12.54 11 13 11.45 13 12S12.54 13 12 13M21 21V20.5C21 19.67 20.33 19 19.5 19C20.33 19 21 18.33 21 17.5V17C21 15.89 20.1 15 19 15H16V17H19V18H17V20H19V21H16V23H19C20.11 23 21 22.11 21 21',
    },
];

class DukaServices {
    static setMode(hass, entity, mode) {
        if (!hass)
            return;
        switch (mode) {
            case 'off':
                hass.callService('fan', 'turn_off', { entity_id: entity });
                break;
            case 'low':
            case 'medium':
            case 'high':
            case 'manual':
                hass.callService('fan', 'set_preset_mode', {
                    entity_id: entity,
                    preset_mode: mode,
                });
                break;
            case 'in':
            case 'inout':
            case 'out':
                hass.callService('dukaone', 'set_mode', {
                    entity_id: entity,
                    mode: mode,
                });
                break;
        }
    }
    static setSpeed(hass, entity, speed) {
        if (!hass)
            return;
        hass.callService('fan', 'set_percentage', {
            entity_id: entity,
            percentage: speed,
        });
    }
}

let DukaonCard = class DukaonCard extends i {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._config = {};
        this._stateObj = null;
        this._mode = null;
        this._preset_mode = null;
        this._percentage = null;
    }
    setConfig(config) {
        if (!config) {
            throw new Error('You need to define an entity');
        }
        this._config = config;
    }
    set hass(hass) {
        this._hass = hass;
        this.update_state();
    }
    get hass() {
        return this._hass;
    }
    static { this.styles = i$3 `
    <style>
      :host {
        line-height: inherit;
      }
      .dukaonecard {
        padding: var(--ha-space-2, 8px);
      }
      .buttons {
        display: flex;
        flex-direction: row;
        justify-content: center;
      }
    </style>
  `; }
    render() {
        let include_mode_buttons = this._config?.include_modebuttons ?? true;
        let include_speed_buttons = this._config?.include_speedbuttons ?? true;
        let include_slider = this._config?.include_slider ?? true;
        if (!this._stateObj) {
            return b `<ha-card>
          <div class="dukaonecard">
            <div class="buttons">
              <dukaone-buttons .buttons=${MODE_BUTTONS} buttonsize=${this._config.buttonsize}></dukaone-buttons>
              <dukaone-buttons .buttons=${SPEED_BUTTONS} buttonsize=${this._config.buttonsize}></dukaone-buttons>
            </div>
          </div>
        </ha-card>`;
        }
        return b `<ha-card>
      <div class="dukaonecard">
        <hui-generic-entity-row .config=${this._config} .hass=${this._hass}>
          <div class="buttons" @button-click=${this._onButtonClick}>
            ${include_mode_buttons ? b `<dukaone-buttons .buttons=${MODE_BUTTONS} value=${this._mode} buttonsize=${this._config.buttonsize}></dukaone-buttons>` : ''}
            ${include_speed_buttons ? b `<dukaone-buttons .buttons=${SPEED_BUTTONS} value=${this._preset_mode} buttonsize=${this._config.buttonsize}></dukaone-buttons>` : ''}
          </div>
        </hui-generic-entity-row>
        ${include_slider ? b `<ha-control-slider min="0" max="100" value="${this._percentage}"  style="margin-top: var(--ha-space-2, 8px);"></ha-control-slider>` : ''}
      </div>
    </ha-card>`;
    }
    _onButtonClick(e) {
        let value = e?.detail?.value;
        if (!value)
            return;
        DukaServices.setMode(this._hass, this._config.entity, value);
    }
    /*
      Update the card when the state of the entity changes.
    */
    update_state() {
        if (!this._config || !this._hass)
            return;
        let newStateObj = this._hass.states[this._config.entity];
        if (!newStateObj || newStateObj == this._stateObj) {
            return;
        }
        this._stateObj = newStateObj;
        const attrs = this._stateObj.attributes || {};
        this._mode = attrs.mode;
        this._preset_mode = attrs.preset_mode;
        this._percentage = attrs.percentage;
        this.requestUpdate();
    }
    static getConfigForm() {
        return {
            schema: [
                {
                    name: "name",
                    selector: { text: {} },
                },
                {
                    name: "entity",
                    required: true,
                    selector: {
                        entity: {
                            integration: "dukaone",
                            domain: "fan",
                        },
                    },
                },
                {
                    name: "include_modebuttons",
                    description: "Include mode buttons (default: true)",
                    required: false,
                    selector: { boolean: {} },
                },
                {
                    name: "include_speedbuttons",
                    description: "Include speed buttons (default: true)",
                    required: false,
                    selector: { boolean: {} },
                },
                {
                    name: "include_slider",
                    description: "Include a slider for percentage control (default: true)",
                    required: false,
                    selector: { boolean: {} },
                },
                {
                    name: "buttonsize",
                    description: "Size of the buttons in pixels (default: 30)",
                    required: false,
                    selector: { number: { min: 10, max: 100, step: 1 } },
                }
            ],
            computeLabel: (schema) => {
                switch (schema.name) {
                    case "name":
                        return "Display Title";
                    case "entity":
                        return "Dukaone Device";
                    case "include_modebuttons":
                        return "Include mode buttons";
                    case "include_speedbuttons":
                        return "Include speed buttons";
                    case "include_slider":
                        return "Include slider";
                    case "buttonsize":
                        return "Button size";
                    default:
                        return undefined;
                }
            },
            computeHelper: (schema) => {
                switch (schema.name) {
                    case "name":
                        return "Leave blank to use the entity's friendly name.";
                    case "buttonsize":
                        return "Set the size of the control buttons in pixels.";
                    default:
                        return undefined;
                }
            },
        };
    }
    // Provide a default configuration for the card
    static getStubConfig() {
        return {
            "include_modebuttons": true,
            "include_speedbuttons": true,
            "include_slider": false,
            "buttonsize": 30,
        };
    }
    getCardSize() {
        return 3;
    }
    // The rules for sizing your card in the grid in sections view
    getGridOptions() {
        let include_slider = (this._config && this._config.include_slider) ?? true;
        return {
            rows: include_slider ? 2 : 1,
            columns: 12,
            min_columns: 6,
            max_columns: 24,
            min_rows: include_slider ? 2 : 1,
            max_rows: include_slider ? 2 : 1,
        };
    }
};
DukaonCard = __decorate([
    t("dukaone-card")
], DukaonCard);
// Add the card to the UI card picker dialog
window.customCards = window.customCards || [];
window.customCards.push({
    type: 'dukaone-card',
    name: 'Dukaone button row card',
    description: 'A card to display dukaone controls in a button row.',
    preview: true,
});
console.info(`%c Dukaone card %c v${"2026.12.0"}`, "color: orange; font-weight: bold; background: black", "color: white; font-weight: bold; background: dimgray");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

function toCssSize(value, fallback = 30) {
    const raw = value ?? fallback;
    return /^\d+(\.\d+)?$/.test(String(raw).trim()) ? `${raw}px` : String(raw);
}
let DukaoneButtons = class DukaoneButtons extends i {
    constructor() {
        super(...arguments);
        this.buttons = [];
        this.value = '';
        this.buttonsize = 30;
    }
    static { this.styles = i$3 `
    :host {
      line-height: inherit;
      display: flex;
    }
    .button-box {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
    }
    .mode {
      margin-left: 2px;
      margin-right: 2px;
      border: 1px solid lightgrey;
      border-radius: 4px;
      color: inherit;
      float: left !important;
      padding: 1px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .mode:disabled {
      cursor: default;
    }
    .styleOn {
      background-color: var(--ha-switch-checked-background-color, var(--ha-color-fill-primary-normal-resting));
      border-color: var(--ha-switch-checked-border-color, var(--ha-color-border-primary-loud));
    }
    .styleOff {
      background-color: var(--ha-switch-background-color, var(--ha-color-fill-disabled-quiet-resting));
      border-color: var(--ha-switch-border-color, var(--ha-color-border-neutral-normal))
    }
  `; }
    render() {
        const size = this.buttonsize || 30;
        const iconSize = Math.max(size - 6, 12);
        const cssSize = toCssSize(this.buttonsize, 30);
        return b `
      <div class="button-box">
        ${this.buttons.map((btn) => b `
            <button
              type="button"
              title="${btn.title}"
              class="mode ${this.value === btn.value ? 'styleOn' : 'styleOff'}"
              name="${btn.name}"
              style="min-width:${cssSize}; max-width:${cssSize}; height:${cssSize};"
              @click=${() => this._onButtonClick(btn.value)}
            >
              <svg style="width:${iconSize}px; height:${iconSize}px" viewBox="0 0 24 24">
              <path fill="currentColor" d="${btn.path}" />
              </svg>
            </button>
        `)}
      </div>
    `;
    }
    _onButtonClick(value) {
        this.dispatchEvent(new CustomEvent('button-click', {
            detail: { value },
            bubbles: true,
            composed: true
        }));
    }
};
__decorate([
    n()
], DukaoneButtons.prototype, "buttons", void 0);
__decorate([
    n()
], DukaoneButtons.prototype, "value", void 0);
__decorate([
    n()
], DukaoneButtons.prototype, "buttonsize", void 0);
DukaoneButtons = __decorate([
    t("dukaone-buttons")
], DukaoneButtons);

class DukaoneFeature extends i {
    constructor() {
        super(...arguments);
        this.buttonsize = DukaoneFeature.DEFAULT_BUTTONSIZE;
        this.value = '';
        this.buttons = [];
        this.attribute_name = "";
        this._stateObj = null;
    }
    static { this.DEFAULT_BUTTONSIZE = 35; }
    setConfig(config) {
        this._config = config;
        if (!this._config)
            return;
        this.requestUpdate();
    }
    set context(context) {
        this._context = context;
        this.update_state();
    }
    set hass(hass) {
        this._hass = hass;
        this.update_state();
    }
    _getEntityId() {
        return this._context?.entity_id;
    }
    static { this.styles = i$3 `
    <style>
      :host {
        line-height: inherit;
      }
      .box {
        display: flex;
        flex-direction: row;
      }
      .mode {
        margin-left: 2px;
        margin-right: 2px;
        border: 1px solid lightgrey;
        border-radius: 4px;
        color: inherit;
        float: left !important;
        padding: 1px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .mode:disabled {
        cursor: default;
      }
      .button-column {
        display: flex;
        flex-direction: row;
        justify-content: center;
        align-items: center;
      }
    </style>
  `; }
    render() {
        return b `
      <div style="display: flex; gap: 6px; padding: 0 12px 12px;" @button-click=${this._onButtonClick}>
        <dukaone-buttons .buttons=${this.buttons} buttonsize=${this._config?.buttonsize ?? DukaoneFeature.DEFAULT_BUTTONSIZE} value=${this.value}></dukaone-buttons>
      </div>
    `;
    }
    _onButtonClick(e) {
        let newvalue = e?.detail?.value;
        if (!newvalue || !this._getEntityId())
            return;
        DukaServices.setMode(this._hass, this._getEntityId(), newvalue);
    }
    update_state() {
        if (!this._getEntityId())
            return;
        let newStateObj = this._hass.states[this._getEntityId()];
        if (!newStateObj || newStateObj == this._stateObj) {
            return;
        }
        this._stateObj = newStateObj;
        if (this._stateObj) {
            const attrs = this._stateObj.attributes || {};
            if (attrs.hasOwnProperty(this.attribute_name)) {
                this.value = attrs[this.attribute_name];
            }
        }
    }
    static getConfigForm() {
        return {
            schema: [
                {
                    name: "buttonsize",
                    description: `Size of the buttons in pixels (default: ${DukaoneFeature.DEFAULT_BUTTONSIZE})`,
                    required: false,
                    selector: { number: { min: 10, max: 100, step: 1 } },
                },
            ]
        };
    }
}
__decorate([
    n()
], DukaoneFeature.prototype, "buttonsize", void 0);
__decorate([
    n()
], DukaoneFeature.prototype, "value", void 0);
let DukaModeFeature = class DukaModeFeature extends DukaoneFeature {
    constructor() {
        super();
        this.buttons = MODE_BUTTONS;
        this.attribute_name = "mode";
    }
    static getStubConfig() {
        return {
            "type": "custom:duka-mode-feature",
            "buttonsize": DukaoneFeature.DEFAULT_BUTTONSIZE,
        };
    }
};
DukaModeFeature = __decorate([
    t("duka-mode-feature")
], DukaModeFeature);
let DukaSpeedFeature = class DukaSpeedFeature extends DukaoneFeature {
    constructor() {
        super();
        this.buttons = SPEED_BUTTONS;
        this.attribute_name = "preset_mode";
    }
    static getStubConfig() {
        return {
            "type": "custom:duka-speed-feature",
            "buttonsize": DukaoneFeature.DEFAULT_BUTTONSIZE,
        };
    }
};
DukaSpeedFeature = __decorate([
    t("duka-speed-feature")
], DukaSpeedFeature);
function isFeatureSupported(stateObj) {
    return stateObj?.entity_id?.startsWith("fan.") ?? false;
}
window.customCardFeatures = window.customCardFeatures || [];
window.customCardFeatures.push({
    type: "duka-mode-feature",
    name: "Dukaone mode",
    configurable: true,
    supported: isFeatureSupported,
});
window.customCardFeatures.push({
    type: "duka-speed-feature",
    name: "Dukaone speed",
    configurable: true,
    supported: isFeatureSupported,
});
//# sourceMappingURL=ui.js.map
