var q=Object.defineProperty;var z=(t,e,s)=>e in t?q(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var S=(t,e,s)=>(z(t,typeof e!="symbol"?e+"":e,s),s);import{p as g,R as j,j as n,a,s as w,r as b,c as k,E as J,m as _,I,C as K,F as G,T as Q,H as X,S as Y,b as Z,d as ee,_ as te,e as ne}from"./SettingBanner.09fcd2e9.js";const re=()=>/^((?!chrome|android).)*safari/i.test(navigator.userAgent),T=t=>Array.isArray(t)&&t.every(e=>typeof e=="object"&&!(e instanceof Array)),se=t=>Array.isArray(t)&&t.every(e=>Array.isArray(e)),oe=t=>Array.from(t.map(e=>Object.keys(e)).reduce((e,s)=>new Set([...e,...s]),[])),ie=(t,e)=>{e=e||oe(t);let s=e,r=e;T(e)&&(s=e.map(l=>l.label),r=e.map(l=>l.key));const i=t.map(l=>r.map(d=>ae(d,l)));return[s,...i]},ae=(t,e)=>{const s=t.replace(/\[([^\]]+)]/g,".$1").split(".").reduce(function(r,i,l,d){const p=r[i];if(p==null)d.splice(1);else return p},e);return s===void 0?t in e?e[t]:"":s},le=t=>typeof t>"u"||t===null?"":t,L=(t,e=",",s='"')=>t.filter(r=>r).map(r=>r.map(i=>le(i)).map(i=>`${s}${i}${s}`).join(e)).join(`
`),ce=(t,e,s,r)=>L(e?[e,...t]:t,s,r),de=(t,e,s,r)=>L(ie(t,e),s,r),pe=(t,e,s,r)=>e?`${e.join(s)}
${t}`:t.replace(/"/g,'""'),O=(t,e,s,r)=>{if(T(t))return de(t,e,s,r);if(se(t))return ce(t,e,s,r);if(typeof t=="string")return pe(t,e,s);throw new TypeError('Data should be a "String", "Array of arrays" OR "Array of objects" ')},B=(t,e,s,r,i)=>{const l=O(t,s,r,i),d=re()?"application/csv":"text/csv",p=new Blob([e?"\uFEFF":"",l],{type:d}),o=`data:${d};charset=utf-8,${e?"\uFEFF":""}${l}`,c=window.URL||window.webkitURL;return typeof c.createObjectURL>"u"?o:c.createObjectURL(p)},H={data:g.exports.oneOfType([g.exports.string,g.exports.array,g.exports.func]).isRequired,headers:g.exports.array,target:g.exports.string,separator:g.exports.string,filename:g.exports.string,uFEFF:g.exports.bool,onClick:g.exports.func,asyncOnClick:g.exports.bool,enclosingCharacter:g.exports.string},V={separator:",",filename:"generatedBy_react-csv.csv",uFEFF:!0,asyncOnClick:!1,enclosingCharacter:'"'},ge={target:"_blank"};class P extends j.Component{constructor(e){super(e),this.state={}}buildURI(){return B(...arguments)}componentDidMount(){const{data:e,headers:s,separator:r,enclosingCharacter:i,uFEFF:l,target:d,specs:p,replace:o}=this.props;this.state.page=window.open(this.buildURI(e,l,s,r,i),d,p,o)}getWindow(){return this.state.page}render(){return null}}S(P,"defaultProps",Object.assign(V,ge)),S(P,"propTypes",H);class N extends j.Component{constructor(e){super(e),this.buildURI=this.buildURI.bind(this)}buildURI(){return B(...arguments)}handleLegacy(e,s=!1){if(window.navigator.msSaveOrOpenBlob){e.preventDefault();const{data:r,headers:i,separator:l,filename:d,enclosingCharacter:p,uFEFF:o}=this.props,c=s&&typeof r=="function"?r():r;let y=new Blob([o?"\uFEFF":"",O(c,i,l,p)]);return window.navigator.msSaveBlob(y,d),!1}}handleAsyncClick(e){const s=r=>{if(r===!1){e.preventDefault();return}this.handleLegacy(e,!0)};this.props.onClick(e,s)}handleSyncClick(e){if(this.props.onClick(e)===!1){e.preventDefault();return}this.handleLegacy(e)}handleClick(){return e=>{if(typeof this.props.onClick=="function")return this.props.asyncOnClick?this.handleAsyncClick(e):this.handleSyncClick(e);this.handleLegacy(e)}}render(){const{data:e,headers:s,separator:r,filename:i,uFEFF:l,children:d,onClick:p,asyncOnClick:o,enclosingCharacter:c,...y}=this.props,v=typeof window>"u"?"":this.buildURI(e,l,s,r,c);return n("a",{download:i,...y,ref:W=>this.link=W,target:"_self",href:v,onClick:this.handleClick(),children:d})}}S(N,"defaultProps",V),S(N,"propTypes",H);const he=N;const C=({header:t,actions:e,children:s})=>a("div",{className:"catf-setting-card",children:[n("div",{className:"catf-setting-card-head",children:t}),n("div",{className:"catf-setting-card-content",children:s}),e&&n("div",{className:"catf-setting-card-actions",children:e})]}),{catfData:h}=window,U=w.div`
  display: flex;
  margin-bottom: 10px;
  align-items: center;
`,ue=()=>{const[t,e]=b.exports.useState([]),[s,r]=b.exports.useState(!1),[i,l]=b.exports.useState(""),[d,p]=b.exports.useState(!1);function o(){r(!0),J.exportCSV().then(u=>{_.success(h.i18n.global.successfully),e(u.folders),r(!1)}).catch(u=>{_.error(h.i18n.global.something_went_wrong),r(!1),console.log(u)})}function c(u){const v=u.target.files;v!=null&&v.length&&l(v[0])}function y(){const u=new FormData;u.append("file",i),p(!0),I.importCSV(u).then(()=>{_.success(h.i18n.global.successfully),p(!1)}).catch(()=>{_.error(h.i18n.global.something_went_wrong),p(!1)})}return n(C,{header:h.i18n.global.backup_and_restore,children:n("table",{className:"form-table backup-restore",children:a("tbody",{children:[a("tr",{children:[n("th",{children:h.i18n.global.export}),a("td",{children:[a(U,{children:[n("button",{onClick:o,className:k("button","button-primary",{"updating-message":s}),style:{marginRight:10},children:h.i18n.global.export_now}),t.length?n(he,{uFEFF:!1,filename:"cat_folder",data:t,children:h.i18n.global.download_csv}):null]}),n("p",{children:h.i18n.global.export_desc})]})]}),a("tr",{children:[n("th",{children:h.i18n.global.import}),a("td",{children:[a(U,{children:[n("input",{type:"file",accept:".csv",onChange:c}),n("button",{style:{display:i?"block":"none"},onClick:y,className:k("button",{"updating-message":d}),children:h.i18n.global.import_now})]}),n("p",{children:h.i18n.global.choose_csv_file_to_import})]})]})]})})})};const{catfData:D}=window,fe=()=>{const[t,e]=b.exports.useState(!1);function s(){e(!0),K.cleanDB().then(()=>{e(!1),location.reload()}).catch(r=>{console.log(r),e(!1)})}return n(C,{header:D.i18n.global.clear_all_data,actions:n("div",{style:{textAlign:"right"},children:n("button",{onClick:s,className:k("button","button-danger",{"updating-message":t}),style:{pointerEvents:t?"none":"auto"},children:D.i18n.global.clear_now})}),children:n("p",{children:D.i18n.global.this_action_will_delete})})};const{catfSettings:me,catfData:m}=window,be=()=>{const[t,e]=b.exports.useState(!1),[s,r]=b.exports.useState(""),[i,l]=b.exports.useState(me.pluginsToImport),d=o=>{const c=[...i],y=c.find(u=>u.prefix===o);y&&(y.folder_counter=-1),l(c)};function p(o){r(o),e(!0),I.getFolderStructure(o).then(()=>{I.getAttachmentInFolder(o).then(()=>{I.process(o).then(()=>{_.success(m.i18n.global.successfully),d(o),r(""),e(!1)}).catch(c=>{_.error(m.i18n.global.something_went_wrong),r(""),e(!1),console.log(c)})}).catch(c=>{_.error(m.i18n.global.something_went_wrong),r(""),e(!1),console.log(c)})}).catch(c=>{_.error(m.i18n.global.something_went_wrong),r(""),e(!1),console.log(c)})}return n(C,{header:m.i18n.global.import_from_other_plugin,actions:n("div",{dangerouslySetInnerHTML:{__html:m.i18n.global.more_plugins_to_import}}),children:n("ul",{className:"carf-setting-import-list",children:i.map(o=>a("li",{"data-plugin":o.prefix,className:k("carf-setting-import-item",{success:o.folder_counter==-1}),children:[a("div",{className:"carf-setting-import-item__title",children:[o.plugin_name," (",m.i18n.global.by," ",o.author,")",n("p",{children:o.folder_counter==-1?m.i18n.global.already_imported:o.folder_counter+" "+m.i18n.global.folders_found_to_import})]}),n("button",{onClick:()=>p(o.prefix),disabled:t&&o.prefix!==s||o.folder_counter==-1,className:k("button","button-primary",{"updating-message":t&&o.prefix===s}),children:m.i18n.global.import_now})]},o.prefix))})})},M=w.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;

  button {
    font-weight: 400;
  }

  h4 {
    font-size: 15px;
    margin: 0;
  }

  svg {
    width: 24px;
  }
`,_e=w.p.attrs({className:"description"})`
  display: flex;
  .description-icon {
    display: inline-flex;
    align-items: center;
    svg {
      width: 16px;
      fill: #2271b1;
    }
  }
`,we=w.div`
  img {
    width: 480px;
  }
`;w.hr`
  margin: 10px 0;
  border-top: 1px solid rgb(226, 228, 231);
`;const ye=({name:t,onChange:e,checked:s})=>{function r(i){e({name:t,value:i.target.checked})}return a("div",{className:"catf-switch-wrapper",children:[n("input",{onChange:r,checked:s,id:t,type:"checkbox"}),n("label",{htmlFor:t})]})},{catfData:x}=window,ve=window.catfSettings.globalSettings,xe=()=>{const[t,e]=b.exports.useState(ve.userrestriction);function s(i){e(!t),Y.globalSetting(i).then(()=>{_.success(x.i18n.global.save_successfully)}).catch(l=>{_.error(x.i18n.global.something_went_wrong),console.log(l)})}const r=`${window.catfData.pluginUrl}assets/img/${t?"personal_folder_helper.jpg":"common_folder_helper.jpg"}`;return a(G,{children:[a(M,{children:[n("h4",{children:x.i18n.global.user_based_folders}),n(ye,{checked:t,name:"userrestriction",onChange:s})]}),a(_e,{children:[t?x.i18n.global.personal_folder_helper:x.i18n.global.common_folder_helper,n(Q,{overlayStyle:{maxWidth:500},autoAdjustOverflow:!0,arrow:!0,title:n(we,{children:n("img",{src:r,alt:"helper image"})}),children:n("span",{className:"description-icon",children:n(X,{})})})]}),n("div",{dangerouslySetInnerHTML:{__html:x.i18n.global.view_our_document}})]})},{catfData:Ce}=window,Se=()=>n(C,{header:n(M,{children:Ce.i18n.global.media_folder_access}),children:n(xe,{})}),{catfData:ke}=window,Fe=()=>n(C,{header:ke.i18n.global.license,children:n(Z,{})});const{catfData:f}=window,Ie=w.div`
  display: flex;
  align-items: center;
  height: 100%;
  img {
    width: 80%;
    display: block;
    margin: auto;
    @media (max-width: 575px) {
      width: 50%;
    }
  }
`,$=w.ul`
  list-style: disc;
  padding-left: 20px;
`,De=w.div`
  display: flex;
  flex-wrap: wrap;
`,E=w.div`
  width: 100%;
  @media (min-width: 576px) {
    width: ${t=>t.theme.main};
  }
`;function $e(){return n(C,{header:f.i18n.global.support,children:a(De,{children:[n(E,{theme:{main:"calc(5/12*100%)"},children:n(Ie,{children:n("img",{src:`${window.catfData.pluginUrl}assets/img/mascot.svg`,alt:""})})}),a(E,{theme:{main:"calc(7/12*100%)"},children:[n("h3",{children:f.i18n.global.getting_started}),a($,{children:[n("li",{children:n("a",{href:"https://wpmediafolders.com/documentation/#license",target:"__blank",rel:"noopener noreferrer",children:f.i18n.global.enter_license_key})}),n("li",{children:n("a",{href:"https://wpmediafolders.com/documentation/#import-from-other-wp-plugins",target:"__blank",rel:"noopener noreferrer",children:f.i18n.global.import_from_other_plugin})})]}),n("h3",{children:f.i18n.global.need_help}),a($,{children:[n("li",{children:n("a",{href:"https://wordpress.org/support/plugin/catfolders/",target:"__blank",rel:"noopener noreferrer",children:f.i18n.global.create_support_topic})}),n("li",{children:n("a",{href:"https://wpmediafolders.com/contact/",target:"__blank",rel:"noopener noreferrer",children:f.i18n.global.chat_with_us})})]}),n("h3",{children:f.i18n.global.love}),a($,{children:[n("li",{children:a("a",{href:"https://wordpress.org/support/plugin/catfolders/reviews/?filter=5",target:"__blank",rel:"noopener noreferrer",children:[f.i18n.global.write_us," \u{1F496}"]})}),a("li",{children:[n("a",{href:"https://feedbo.io/board/catfolders/",target:"__blank",rel:"noopener noreferrer",children:f.i18n.global.send_us_idea})," ",f.i18n.global.to_make_work," \u{1F44B}"]})]})]})]})})}const{catfData:F,wp:Ne,catfSettings:Re}=window,{hooks:Pe}=Ne,{pluginsToImport:Ue}=Re;let R=[{id:"settings",name:F.i18n.global.settings,content:n(Se,{})},{id:"goPro",name:F.i18n.global.go_pro,content:n(Fe,{})},{id:"import",name:F.i18n.global.tools,content:a("div",{children:[Ue.length?n(be,{}):null,n(ue,{}),n(fe,{})]})},{id:"support",name:F.i18n.global.support,content:n($e,{})}];R=Pe.applyFilters("catf_setting_tabs",R);const A=R,Ee=window.catfData.pluginUrl+"assets/img/logo.svg",Ae=()=>{const[t,e]=b.exports.useState("settings"),s=r=>{e(r)};return a(ee,{prefixCls:"catf",theme:{token:{colorPrimary:"#2271b1"}},children:[n("div",{className:"catf-setting-page-head",children:a("nav",{className:"catf-setting-page-tabs-wrapper",children:[a("div",{className:"header-logo",children:[n("img",{src:Ee}),a("a",{href:"https://wpmediafolders.com/",target:"_blank",rel:"noopener noreferrer",children:["CatFolders",n("sup",{children:te("lite")})]})]}),A.map(r=>n("a",{onClick:()=>{s(r.id)},className:t===r.id?"active":"",children:r.name},r.id))]})}),n("div",{className:"catf-setting-page",children:n("div",{className:"catf-setting-page-content",children:A.map((r,i)=>n("div",{className:"catf-setting-page-container",style:{visibility:t===r.id?"visible":"hidden",display:t===r.id?"block":"none"},children:r.content},i))})})]})};document.addEventListener("DOMContentLoaded",function(){const t=document.getElementById("catf-setting-app");t&&ne.createRoot(t).render(n(Ae,{}))});
