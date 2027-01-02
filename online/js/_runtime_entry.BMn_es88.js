import{t as e}from"./update-all-blocks.DBvi0Y5E.js";import{t}from"./module.B39JhF4S.js";var n={"userscript.js":async function({addon:n,console:r}){let i=100,a=n.tab.traps.vm,o=await n.tab.traps.getBlockly(),s=document.createElement(`style`);s.textContent=`
    .blocklyText,
    .blocklyHtmlInput {
      font-size: calc(var(--customBlockText-sizeSetting) * 0.12pt) !important;
    }
    .blocklyFlyoutLabelText {
      font-size: calc(var(--customBlockText-sizeSetting) * 0.14pt) !important;
    }`,s.disabled=!0,document.head.appendChild(s);let c=document.createElement(`style`);c.textContent=`
    .blocklyText,
    .blocklyHtmlInput {
      font-weight: bold;
    }`,c.disabled=!0,document.head.appendChild(c);let l=document.createElement(`style`);l.textContent=`
    .blocklyDraggable > .blocklyText,
    .blocklyDraggable > g > text {
      text-shadow: 1px 1px 0 rgba(0, 0, 0, 0.4);
    }`,l.disabled=!0,document.head.appendChild(l);let u=()=>{o.Field.cacheWidths_={},o.Field.measureFonts_=Object.create(null),t(),e(a,n.tab.traps.getWorkspace(),o)},d=e=>{e!==100&&document.documentElement.style.setProperty(`--customBlockText-sizeSetting`,e),e===100?(s.disabled=!0,i=100):e!==i&&(i=e,s.disabled=!1)},f=e=>{c.disabled=!e},p=e=>{l.disabled=!e};n.settings.addEventListener(`change`,()=>{d(n.settings.get(`size`)),f(n.settings.get(`bold`)),p(n.settings.get(`shadow`)),u()}),n.self.addEventListener(`disabled`,()=>{d(100),f(!1),p(!1),u()}),n.self.addEventListener(`reenabled`,()=>{d(n.settings.get(`size`)),f(n.settings.get(`bold`)),p(n.settings.get(`shadow`)),u()}),d(n.settings.get(`size`)),f(n.settings.get(`bold`)),p(n.settings.get(`shadow`)),u()}};export{n as resources};