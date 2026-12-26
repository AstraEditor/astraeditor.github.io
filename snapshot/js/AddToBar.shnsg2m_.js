import{t as e}from"./AEsettings.CAtExj6q.js";import{t}from"./side-bar.B4Q7tIzi.js";var n=`ae-tab-button`,r=`ae-addons-list`,i=!1;function a(){if(i)return;i=!0;let e=document.createElement(`style`);e.textContent=`
.${n} {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  gap: 0.5rem;
  white-space: nowrap;
  padding: 0.2rem 0.5rem;
  font-family: inherit;
  font-size: 12px;
  font-weight: bold;
  background-color: var(--ui-white);
  border: 1px solid var(--ui-black-transparent);
  color: var(--text-primary);
  border-radius: 4px;
  height: 1.5rem;
  margin-top: auto !important;
  margin-bottom: auto !important;
}
.${n}:hover {
  border-color: var(--motion-primary);
}

/* ── Base container (horizontal, for non-VSCode layout) ── */
.${r} {
  display: flex;
  align-items: center;
  margin: auto 0;
  gap: 5px;
  margin-left: 1em;
}

/* ── VSCode layout: container (column, fits the 41px sidebar) ── */
[class*="tabs"][class*="vscodeList"] .${r} {
  flex-direction: column !important;
  gap: 0 !important;
  margin: 0 auto !important;
  width: 100%;
  flex-shrink: 0;
}

/* ── VSCode layout: icon tab button ── */
[class*="tabs"][class*="vscodeList"] .${r} .${n} {
  width: 40px;
  height: 30px;
  font-size: 0;
  background-color: #00000000;
  border: 0;
  border-radius: 0 !important;
  margin: 0 !important;
  padding: 20px 0 !important;
  gap: 0;
  flex-direction: column;
  position: relative;
}
[class*="tabs"][class*="vscodeList"] .${r} .${n}:hover {
  border-color: transparent;
}
[class*="tabs"][class*="vscodeList"] .${r} .${n} img {
  width: 24px;
  height: 22px;
  margin: 0 !important;
  filter: grayscale(100%);
}
[class*="tabs"][class*="vscodeList"] .${r} .${n}:hover img {
  filter: brightness(150%) grayscale(100%);
  -webkit-filter: brightness(150%) grayscale(100%);
}
[class*="tabs"][class*="vscodeList"] .${r} .${n}.is-selected {
  background-color: var(--ui-white);
  box-shadow: inset 3px 0px 0px 0px var(--looks-secondary);
}
[class*="tabs"][class*="vscodeList"] .${r} .${n}.is-selected img {
  filter: grayscale(0%);
}
`,document.head.appendChild(e)}async function o(i,o){a();let{id:s,icon:c,text:l,vscOnly:u,getContent:d,onActivate:f,onDeactivate:p,onClick:m}=o,h=e(`EnableVSCodeLayout`);if(u&&!h)return;let g=r,_=h?document.createElement(`li`):document.createElement(`button`);if(_.className=i.tab.scratchClass(`menu-bar_menu-bar-button`,{others:n}),h){let e=document.createElement(`img`);e.src=typeof c==`function`?c():c,e.draggable=!1,e.alt=l,_.appendChild(e);let n=()=>{_.classList.add(`is-selected`),_.setAttribute(`aria-selected`,`true`)},r=()=>{_.classList.remove(`is-selected`),_.setAttribute(`aria-selected`,`false`)};_.onclick=()=>{t.getActivePlugin()===s?(t.close(),r(),p&&p()):(d&&t.register(s,d(),{onActivate:()=>{n(),f&&f()},onDeactivate:()=>{r(),p&&p()}}),t.switchTo(s)&&(t.open(),n()))}}else _.textContent=l,_.title=l,_.addEventListener(`click`,()=>{m&&m()});for(i.tab.displayNoneWhileDisabled(_);;){let e=await i.tab.waitForElement(`[class*="react-tabs_react-tabs__tab-list"]`,{markAsSeen:!0,reduxEvents:[`scratch-gui/mode/SET_PLAYER`,`fontsLoaded/SET_FONTS_LOADED`,`scratch-gui/locales/SELECT_LOCALE`],reduxCondition:e=>!e.scratchGui.mode.isPlayerOnly}),t=document.querySelector(`.${g}`);t?t.appendChild(_):(t=h?document.createElement(`li`):document.createElement(`div`),t.className=g,t.appendChild(_),e&&i.tab.appendToSharedSpace({space:`afterTabs`,element:t,order:6}))}}export{o as t};