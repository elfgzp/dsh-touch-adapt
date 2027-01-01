window.__ModuleLoader__.load({
  id: '@local/dsh-touch-adapt',
  factory() {
    // Touch phones and tablets; the folded-rail fix, question buttons, tapAnswers and the agent entry cover every pointer.
    // Relay renders its own <style> in the body, hence the !important marks.
    // Below 768px the sidebar is a drawer: it keeps its tab while it slides shut.
    const tabRules = (media, open) => {
      const side = tab => `html[data-touch-tab="${tab}"] ${open}[class*="_sidebarCol"]`;
      return `@media ${media}{
  ${side('workspaces')} nav[class*="_panelList"]{display:none!important}
  ${side('plugins')} [class*="_regionArea"]{display:none!important}
  ${side('plugins')} nav[class*="_panelList"]{max-height:none!important}
  ${side('plugins')} button[data-dse-ui="toggle"]{display:none!important}
  /* dsh-sidebar-entries may still hold its list folded. */
  ${side('plugins')} nav [data-dse-hidden]:not([class*="_moreAnchor"]){display:flex!important}
}`;
    };
    const grip = `/* A web page in the right panel is another site's frame and keeps every touch on it.
   Leave a strip beside it in our own document to swipe the panel shut. */
@media (pointer:coarse){
  [data-sidebar-right-panel] [data-dockkit-tab-close]{
    opacity:1;pointer-events:auto;top:0;right:0;width:28px;height:28px
  }
  [data-sidebar-right-panel] [data-dockkit-tab]:has([data-dockkit-tab-close]) [data-dockkit-tab-title]{
    margin-inline-end:18px;mask-image:linear-gradient(to right,#000 calc(100% - 8px),transparent)
  }
  [data-sidebar-right-panel] :has(>iframe[data-sidebar-browser-frame]){box-sizing:border-box;padding-left:24px;touch-action:pan-y;background:linear-gradient(var(--dsw-alias-label-tertiary,#888),var(--dsw-alias-label-tertiary,#888)) 10px 50%/4px 44px no-repeat}
}
`;
    // dsh-web-mobile extends the scrollport beneath the header for selection drag.
    // Its cover used a generated class that changed in DSH 0.4. Use the host's
    // stable leading seat, not a bare header (question cards have headers too).
    const conversationHeader = '[data-mobile-nav="frame"] [data-phase="active"] header:has(> [data-conversation-header-leading])';
    // Keep the measured tab strip as wide as the header. DSH computes how
    // many views to render from this width, even when their labels are short.
    const header = '[data-phase="active"] header:has(> [data-conversation-header-leading]):has([data-conversation-tabs])';
    const tabStrip = header + ' [class*="_tabs"]:has(> [data-conversation-tabs])';
    const conversationChrome = `
@media (pointer:coarse){
  ${header}{
    container:touch-header / inline-size;
    grid-template-columns:auto minmax(0,1fr) auto auto auto auto!important;grid-template-rows:auto!important;
    min-height:0!important;padding:0 8px!important;align-items:center;
  }
  ${header} [class*="_titleRow"]{grid-column:2/-1;min-height:40px!important;min-width:0}
  [data-mobile-nav="frame"] ${header}:has([data-mobile-nav="files"]) [class*="_titleRow"]{padding-right:40px!important}
  [data-mobile-nav="frame"] ${header} [class*="_titleCluster"]{margin:0!important;padding:0!important;mask-image:none!important}
  ${header} [data-conversation-header-corner]{margin-right:0!important}
  [data-mobile-nav="frame"] ${header}:has([data-mobile-nav="files"]) [data-conversation-header-corner]{display:none!important}
  ${tabStrip}{margin:0!important;padding:0!important;align-items:center!important;gap:4px!important;flex-wrap:nowrap!important}
  ${tabStrip}>[data-conversation-tabs]{
    flex:0 1 auto;flex-wrap:nowrap!important;align-items:center!important;gap:0!important;height:auto!important;
    margin:0!important;padding:0!important;width:auto!important;min-width:0;
    overflow-x:auto;scrollbar-width:none;touch-action:pan-x;
  }
  ${tabStrip}>[data-conversation-tabs]>button[role="tab"]{
    --dsh-tab-hit-inline:8px;flex:none;margin:0!important;padding:0 8px!important;
    height:34px!important;min-height:34px!important;white-space:nowrap;
  }
  ${tabStrip} [role="tab"]::after{bottom:0}
  ${tabStrip} [class*="_viewsMoreAnchor"] button{width:34px!important;height:34px!important;margin:0!important}
  @supports (grid-template-columns:subgrid){
    @container touch-header (min-width:680px){
      ${header} [class*="_titleRow"]{display:contents!important}
      ${header} [class*="_titleCluster"]{
        grid-area:1/2;min-width:0!important;min-height:40px!important;
        margin:0!important;padding:0!important;mask-image:none!important;
      }
      [data-mobile-nav="frame"] ${header}:has([data-mobile-nav="toggle"]) [class*="_titleCluster"]{padding-left:32px!important}
      ${header} [class*="_titleCluster"] [class*="_crumbs"]{flex:0 1 auto!important}
      ${header} [class*="_titleCluster"] [class*="_headerActions"]{margin-left:0!important}
      ${header} [class*="_headerUtilities"]{grid-area:1/5;margin-left:6px!important;gap:4px!important}
      ${header} [data-conversation-header-corner]{grid-area:1/6;margin-left:4px!important}
      ${tabStrip}{
        display:grid!important;grid-column:1/-1;grid-row:1;grid-template-columns:subgrid;
        pointer-events:none;column-gap:0!important;
      }
      ${tabStrip}>[data-conversation-tabs]>button[role="tab"]{--dsh-tab-hit-inline:clamp(8px,1.4cqi,14px);padding-inline:var(--dsh-tab-hit-inline)!important}
      ${tabStrip}>[data-conversation-tabs]{grid-column:3;max-width:44cqi;pointer-events:auto}
      ${tabStrip}>[class*="_viewsMoreAnchor"]{grid-column:4;pointer-events:auto}
      [data-mobile-nav="frame"] ${header}:has([data-mobile-nav="files"]) [class*="_viewsMoreAnchor"]{margin-right:40px}
    }
  }
}
@media (pointer:coarse) and (max-width:1023px){
  ${conversationHeader}{
    position:relative!important;z-index:30!important;
    background:#fff linear-gradient(var(--dsw-alias-bg-base,transparent),var(--dsw-alias-bg-base,transparent))!important;
  }
  :is(html,body)[data-ds-dark-theme] ${conversationHeader}{background-color:#151517!important}
  html[data-mobile-nav-selecting] ${conversationHeader}{pointer-events:none!important}
}
`;
    const css = `
@media (pointer:coarse){
  [data-touch-plugin-tabs]{
    display:flex;align-items:center;gap:4px;min-width:0;flex:none;box-sizing:border-box;
    padding:4px 10px;min-height:42px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;
    border-bottom:1px solid var(--dsw-alias-border-l1,#8883);color:var(--dsw-alias-label-secondary,inherit)
  }
  body[data-ds-dark-theme] [data-touch-plugin-tabs]{--touch-accent:#8bb5ff}
  [data-touch-plugin-tabs]::-webkit-scrollbar{display:none}
  .rdTop:has([data-touch-plugin-tabs]) .rdTabs{flex:0 1 auto;min-width:0}
  .rdTop:has([data-touch-plugin-tabs]) .rdTabSplit{margin-left:auto}
  .rdTop [data-touch-plugin-tabs]{flex:0 1 auto;max-width:46%;padding:0;min-height:0;border:0}
  [data-touch-plugin-tabs]>div{flex:none;display:flex;align-items:center;max-width:min(200px,100%);border-radius:7px}
  body [data-touch-plugin-tabs] button{
    flex:0 1 auto;min-width:0;max-width:160px;height:34px;padding:0 10px;border:0;border-radius:7px;
    background:none;color:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
    font:inherit;font-size:13px;line-height:1.2;touch-action:manipulation
  }
  body [data-touch-plugin-tabs]>button{flex:none;max-width:min(150px,40%)}
  body [data-touch-plugin-tabs]>button[hidden]{display:none!important}
  body [data-touch-plugin-tabs] [data-plugin-tab-select]{padding-right:2px}
  body [data-touch-plugin-tabs] [data-plugin-tab-close]{flex:none;width:32px;padding:0;font-size:18px}
  [data-touch-plugin-tabs]>div:has([aria-pressed="true"]),body [data-touch-plugin-tabs]>button[aria-pressed="true"]{
    background:color-mix(in srgb,var(--touch-accent,#2464c8) 12%,transparent);
    color:var(--touch-accent,#2464c8);font-weight:600
  }
  [data-touch-plugin-tabs] button:focus-visible{outline:2px solid currentColor;outline-offset:-2px}
  /* ---- dsh-relay: device list ----
     Relay forces 44px on every coarse-pointer control; that crowds phones and an iPad mini. */
  [data-relay-index]{font-size:13px!important}
  [data-relay-index] :is(button,button.rmRow,.rmOpen,label.rmCheck),[data-relay-index] .rmHeading button{min-height:32px!important;font-size:13px!important}
  [data-relay-index] .rmModes button{min-height:28px!important;height:28px;padding:2px 4px!important;font-size:12px!important}
  [data-relay-index] .rmModes>div{padding:2px!important}
  [data-relay-index] .rmModes .rmSettings{width:32px;min-width:32px!important;justify-content:center}
  [data-relay-index] .rmTools select{min-height:30px!important;height:30px;font-size:12px!important;padding:0 6px 0 8px!important;justify-content:space-between}
  [data-relay-index] .rmHeading button:not(.rmFold,.rmConnect){flex:0 0 32px!important;width:32px!important;min-width:32px!important;height:32px!important;padding:0!important;justify-content:center}
  [data-relay-index] .rmHeading button:not(.rmFold) svg{width:15px!important;height:15px!important}
  [data-relay-index] .rmFold{gap:5px!important;padding-inline:2px!important}
  [data-relay-index] .rmHeading .rmFold>span:last-of-type{line-height:1.3}
  [data-relay-index] .rmRow{padding-block:4px!important}
  [data-relay-index] .rmInline button{min-width:32px!important}
  [data-relay-index] .haLine button{min-height:32px!important}
  [data-rm-options] button{min-height:36px!important}

  /* Positions: the touch row wraps two buttons. Its own padding used to add
     8px on top of the 44px device button. Allow two lines in narrow drawers. */
  [data-relay-index="roles"] div.rmRow{padding-block:0!important}
  [data-relay-index="roles"] .rmRow .rmOpen{min-height:36px!important;padding-block:2px!important}
  [data-relay-index="roles"] .rmOpen .rmTitle{white-space:normal;word-break:keep-all;overflow-wrap:anywhere;line-height:16px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}
  [data-relay-index="roles"] .rmRow button.rmDevice{flex-basis:32px!important;height:36px!important}
  [data-relay-index="roles"] .rmRow button.rmDevice svg{width:16px;height:16px}
  /* Relay puts the count or placeholder in a bare text node. On touch keep
     just the border-drawn arrow, the original label and the full tap target. */
  [data-relay-index="roles"] .rmRoleLine>button.rmRoleToggle{min-width:36px!important;height:36px!important;font-size:0!important;gap:0;padding:0;justify-content:center}
  /* Keep the action anchor measurable for Shift+F10 and context menus.
     Child sessions have no disclosure of their own, so never hide theirs. */
  [data-relay-index="roles"] [data-rm-position]>.rmRoleLine:has(>.rmRoleToggle[aria-expanded="false"])>.rmEntry:not(:has(:focus-visible,[data-rm-action="menu"][aria-expanded="true"]))>.rmInline{position:absolute;right:32px;visibility:hidden}

  /* ---- dsh-relay: session desk ---- */
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop{min-height:40px!important;padding-block:3px!important}
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop :is(button,label,.rdTab button.rdTabLabel){min-height:32px!important;touch-action:manipulation}
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop :is(.rdClose,.rdTabClose,.rdTabPin,.rdTabSplit){width:32px!important;min-width:32px;height:32px!important;padding:0!important}
  :is([data-dsh-session-desk],[data-dsh-local-tabs]) .rdTop .rdTab button.rdTabLabel{padding-block:4px!important}
  [data-dsh-session-desk] .rdNativeTop{padding-block:0!important}
  [data-dsh-session-desk] .rdNativeTop button{width:32px!important;min-height:32px!important;height:32px;padding:0!important;font-size:18px;flex:none;touch-action:manipulation}
  [data-dsh-session-desk] .dpManage :is(button,select){min-height:34px!important;font-size:13px!important}
  [data-dsh-session-desk] .dpManage [data-pair-input]{min-height:34px!important;font-size:16px}
  [data-dsh-session-desk] .dpMember label{min-height:34px!important}
  [data-dsh-session-desk] .dpMember input[type=checkbox]{width:18px!important;height:18px!important;flex:none}
  [data-dsh-session-desk] .dpManage :is(.dpJoin>div>button,.dpMember>button,.dpLeave,[data-touch-agents]>button){border:1px solid var(--rd-line)}

  /* The resume card must not cover the pane's expand and close buttons. */
  body:has([data-dsh-session-desk]) [data-plugin="@deepseek-ai/dsh-session-auto-resume"]>[class*="_panel"]{top:calc(var(--dsh-frame-chrome-top,0px) + 180px);max-height:calc(100% - var(--dsh-frame-chrome-top,0px) - 196px)}

  /* ---- plugin pages: 32px controls ---- */
  [data-slot="main"][data-plugin="dsh-flowboard"] :is(button,select,input:not([type=checkbox],[type=radio])){min-height:32px!important}
  .gf-root :is(.gf-select,.gf-btn,.gf-search){height:32px!important}
  .gf-root .gf-iconbtn{min-height:32px;min-width:32px}
  .gf-root .gf-tab{height:28px}
  .gf-float .gf-option,.gf-project-item,.gf-star-toggle{min-height:34px}
  .gf-star-btn{width:32px!important;height:32px!important}
  .dp-root :is(.dp-btn,.dp-project-btn,.dp-input,.dp-select){min-height:32px}
  .dp-project-menu>button,.dp-combo-item,.dp-multi-item{min-height:34px}
  .co-root input[type=checkbox]{width:18px;height:18px}
  .knot-root :is(.knot-btn,.knot-pickerButton,.knot-search,.knot-send,.knot-menuItem){min-height:32px}
  .knot-root .knot-iconBtn{min-width:32px;min-height:32px}
  .knot-root .knot-pickerPanel{top:36px}

  /* dsh-better-sidebar: its coarse-pointer kit lifts every button, toolbar,
     search field and tab to 44px, crowding the right-side Tasks panel. */
  [data-sidebar-right-panel] :is(.U62vHa_button,.U62vHa_input,.CwxplG_root,.CwxplG_input,.tQaXqq_trigger,.eLWfhq_toolbar,.IuVBOG_header,.IuVBOG_toggle,.KSVoXa_checkbox,.KSVoXa_switch,.KSVoXa_tab,.KSVoXa_tabSegmented,.KSVoXa_tabUnderline,.T-p4YG_listRow,.T-p4YG_choice,.T-p4YG_actionFooter,.T-p4YG_disclosureSummary){min-height:32px!important}
  [data-sidebar-right-panel] .U62vHa_iconButton{width:32px!important;height:32px!important;min-width:32px!important;min-height:32px!important}
  [data-sidebar-right-panel] .U62vHa_confirmAction{min-height:32px!important}
  [data-sidebar-right-panel] .U62vHa_confirmContent>div:first-child>button{width:32px!important;height:32px!important;min-width:32px!important;min-height:32px!important}
  [data-sidebar-right-panel] .fBzyka_menu [role=menuitem]{min-height:36px!important}
  [data-sidebar-right-panel] ._7StneW_subagentHeader{min-height:36px!important;height:36px!important;padding:0 8px!important}
  [data-sidebar-right-panel] ._y_rQq_groupSelect,[data-sidebar-right-panel] ._y_rQq_groupNav>button,[data-sidebar-right-panel] ._y_rQq_addCard,[data-sidebar-right-panel] ._y_rQq_pluginName{min-height:36px!important}
  [data-sidebar-right-panel] ._y_rQq_patternsChipRemove{min-width:32px!important;min-height:32px!important}
  [data-sidebar-right-panel] ._y_rQq_dialogContent>div:first-child>button{min-width:32px!important;min-height:32px!important}

  /* iPadOS may zoom when a focused text field is under 16px. Selects keep their size. */
  :is(.gf-root,.gf-float,.dp-root,.dp-modal,.htc,.co-root,.knot-root,[data-slot="main"][data-plugin="dsh-flowboard"]) :is(input:not([type=checkbox],[type=radio]),textarea){font-size:16px!important}
  :is(.co-root,.htc) input:not([type=checkbox]){padding-block:3px!important}
}
/* Sidebar tabs: plugins or workspaces, one at a time. The folded icon rail keeps both. */
@media (pointer:coarse){
  [data-touch-tabs]{order:-1;flex:1 1 auto;min-width:0;display:flex;gap:2px;margin-right:6px;padding:2px;border-radius:9px;background:var(--dsw-alias-bg-layer-2,rgba(128,128,128,.16))}
  [data-touch-tabs] button{flex:1 1 0;min-width:0;height:30px;padding:0 6px;border:0;border-radius:7px;background:none;color:var(--dsw-alias-label-secondary,inherit);font:inherit;font-size:13px;line-height:30px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;touch-action:manipulation}
  [data-touch-tabs] button[aria-selected="true"]{background:var(--dsw-alias-bg-base,Canvas);color:var(--dsw-alias-label-primary,inherit);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.18)}
  [data-touch-tabs] button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,Highlight);outline-offset:-2px}
}
@media (pointer:coarse) and (min-width:768px){
  [data-sidebar-collapsed] [data-touch-tabs]{display:none}
}
${tabRules('(pointer:coarse) and (width < 768px)','')}
${tabRules('(pointer:coarse) and (min-width:768px)',':not([data-sidebar-collapsed])>')}
/* Phones and portrait iPad mini: dsh-web-mobile opens an 80vw drawer around a 280px list. */
@media (pointer:coarse) and (width < 768px){
  [data-mobile-nav="sidebar"]>[data-slot="sidebar"]>*{width:100%!important}
  [data-mobile-nav="frame"] [data-global-panel]:has([data-touch-plugin-tabs]){padding-top:0!important}
  [data-mobile-nav="frame"] [data-touch-plugin-tabs]:not(.rdTop *){min-height:56px;margin-left:54px;padding-left:4px}
  .rdTop:has([data-touch-plugin-tabs]) .rdCompact{min-width:108px}
  .rdTop:has([data-touch-plugin-tabs]) .rdCountLabel{display:none}
  .rdTop:has([data-touch-plugin-tabs]) .rdBrowseToggle{flex:none;font-size:0!important;gap:0!important}
  .rdTop:has([data-touch-plugin-tabs]) .rdBrowseToggle svg{display:block}
  /* Put the desk toolbar beside the floating button, not below an empty band. */
  [data-mobile-nav="center"] [data-global-panel="true"]:has([data-dsh-session-desk]){padding-top:0!important}
  /* The relay desk keeps its own top bar; the frame's safe-area padding already
     clears the status bar, so the conversation must not add a second top band. */
  [data-mobile-nav="frame"] [data-dsh-session-desk] .rdTop,
  [data-mobile-nav="frame"] [data-dsh-session-desk] .rdPane[data-expanded] .rdNativeTop{
    position:sticky!important;top:0!important;z-index:2!important;
    background:var(--rd-base,var(--dsw-alias-bg-layer-1,#171a21))!important
  }
  [data-mobile-nav="frame"] [data-dsh-session-desk] .rdBody{min-height:0!important}
  [data-dsh-session-desk] .rdTop{min-height:56px!important;padding-left:58px!important}
  [data-dsh-session-desk] .rdPane[data-expanded] .rdNativeTop{min-height:56px;padding-left:62px!important}
}
/* New chat on phones: wrap the chips instead of squeezing the machine name to "V.". */
@media (pointer:coarse) and (width < 768px){
  [class*="_heroWorkspaceRow"]{flex-wrap:wrap!important;row-gap:4px!important}
  [data-dsh-relay-location]{flex:none!important;max-width:100%!important}
  [data-dsh-relay-location]>button{min-height:28px!important;height:28px!important}
  [data-dsh-relay-location] svg{flex:none}
}
/* Phones: these two pages kept a desktop column layout. */
@media (pointer:coarse) and (width < 600px){
  /* MR list: title on its own line, state, author and time below it. */
  .gf-table,.gf-table tbody{display:block}
  .gf-table thead tr{display:flex}
  .gf-table thead th{flex:1 1 auto;width:auto!important}
  .gf-table thead th:first-child{display:none}
  .gf-table tbody tr.gf-row{display:flex;flex-wrap:wrap;align-items:center;gap:2px 12px;padding:8px 12px;border-bottom:1px solid var(--dsw-alias-border-l1)}
  .gf-table tbody tr.gf-row>td{width:auto!important;padding:2px 0;border:0;background:none!important}
  .gf-table tbody tr.gf-row[data-open='true']{background:var(--dsw-alias-bg-layer-2)}
  .gf-table tbody tr.gf-row>td:first-child{flex:1 0 100%;min-width:0;max-width:100%}
  .gf-table tbody tr:not(.gf-row),.gf-table tbody tr:not(.gf-row)>td{display:block;width:auto!important}
  .gf-table .gf-title-text{white-space:normal;overflow-wrap:anywhere}
  /* Knot: session list above the chat instead of beside it. */
  .knot-root .knot-main{flex-direction:column}
  .knot-root .knot-side{flex:0 0 auto;width:100%;height:42%;border-right:0;border-bottom:1px solid var(--dsw-alias-border-l1)}
  .knot-root .knot-sideSection:not(.grow){flex:none}
  .knot-root .knot-sideHead{flex:none}
  .knot-root .knot-chat{min-height:0}
}
/* Folded sidebar, any pointer: the plugin toggle kept its text and showed a clipped "插". */
[data-sidebar-collapsed] button[data-dse-ui="toggle"]{justify-content:center!important;padding-inline:0!important;gap:0!important}
[data-sidebar-collapsed] button[data-dse-ui="toggle"] :is([class*="_panelTitle"],[class*="_panelTrailing"]){display:none!important}
[data-sidebar-collapsed] button[data-dse-ui="toggle"] [class*="_panelGlyph"] svg{width:16px;height:16px}
/* Folded sidebar on touch: stack the menu and gear, which shared one 36px cell. */
@media (pointer:coarse) and (min-width:768px){
  [data-sidebar-collapsed] [class*="_triggerRow"][class*="_railRow"]{flex-direction:column!important;height:auto!important;gap:2px}
  /* Twelve plugin icons pushed search under the footer; scroll them instead. */
  body [data-sidebar-collapsed] nav.dse-rail{max-height:calc(100dvh - 264px)!important;overflow-y:auto!important;scrollbar-width:none}
  [data-sidebar-collapsed] [class*="_railRow"]>button{width:36px!important;height:32px!important;justify-content:center;flex:none}
}
${grip}${conversationChrome}/* Settings > Session Hopper already opens Device management. */
body :is([data-dsh-session-desk],[data-dsh-session-tree]) .rdTop>button[data-desk-settings]{display:none!important}
/* Relay's "connect an agent" row, any pointer: hidden in the sidebar, offered in device management. */
body .haLine:has(>[data-agent-settings]){display:none!important}
body [data-touch-agents]{margin:22px 0}
/* That dialog painted white text on the dark theme's white fill. */
body .haDialog :is(.haControls button[aria-pressed=true],[data-agent-close]){background:var(--dsw-alias-button-primary-fill)!important;color:var(--dsw-alias-label-primary-foreground)!important}
/* Question cards, any pointer: dsh-sidebar-entries looks for the sidebar foot by the
   class fragment "footerActions", so it also hid Skip and Submit here and listed
   copies of them in the plugin rail. Show the buttons, drop the copies. */
[data-question-key] footer [class*="_footerActions"]>button[data-dse-lifted]{display:inline-flex!important}
/* An approval lists its whole message first, which pushed Allow and Reject far below the card. */
[data-question-key] [class$="_detail"]{max-height:min(22vh,180px);overflow:auto;overscroll-behavior:auto}
body:has([data-question-key] [data-dse-lifted]) nav [data-dse-lift]{display:none!important}
/* Compact sidebar top, phones included: no logo or New session, only the toggle row. */
@media (pointer:coarse){
  body [class*="_sidebarCol"] :is(button[class*="_brand"],[class*="_newSessionRow"]){display:none!important}
  body [class*="_sidebarCol"] [class*="_logoRow"]{height:auto!important;min-height:32px!important;justify-content:flex-end;padding-block:0!important}
  /* The folded toggle rests as the whale mark; show its panel icon instead. */
  [data-sidebar-collapsed] [data-sidebar-toggle] [class*="_railMark"]{display:none!important}
  [data-sidebar-collapsed] [data-sidebar-toggle] [class*="_panelIcon"]{display:inline-flex!important;opacity:1!important;visibility:visible!important}
}
/* Settings, phones included. */
@media (pointer:coarse){
  body [data-shortcut-modal="settings"] [class*="_navCell"]{height:32px!important;min-height:32px!important;min-width:0!important;padding:0 10px!important;font-size:13px!important}
  body [data-shortcut-modal="settings"] [class*="_options"] [class*="_title"]:is(h2){font-size:16px;line-height:24px}
  body [data-shortcut-modal="settings"] [class*="_options"] :is([class$="_row"],[class*="_row "],[class$="_setting"]){padding-block:8px!important;min-height:0!important;font-size:13px}
  body [data-shortcut-modal="settings"] [class*="_options"] button:is([class*="_selector"],[class*="_preferenceTrigger"],[class*="_rowAction"],[class*="_addButton"],[class$="_button"]){height:30px!important;min-height:30px!important;padding-inline:10px!important;font-size:13px!important}
  body [data-shortcut-modal="settings"] [class*="_cubeRow"]{display:flex!important;flex-direction:row!important;gap:6px!important}
  body [data-shortcut-modal="settings"] [class*="_themeCube"]{flex:1 1 0!important;width:auto!important;min-width:0!important;height:34px!important;min-height:34px!important;flex-direction:row!important;gap:6px!important;padding:4px 6px!important;font-size:13px!important}
  body [data-shortcut-modal="settings"] :is(.hsBtn,.hsGroup button){min-height:32px!important;padding-block:3px!important}
  body [data-shortcut-modal="settings"] .hsRow{min-height:44px!important;padding-block:7px!important}
}
@media (pointer:coarse) and (width < 768px){
  body [data-shortcut-modal="settings"] [class*="_navList"]{padding:6px 12px 8px!important}
}
@media (pointer:coarse) and (min-width:768px){
  body [data-shortcut-modal="settings"]{left:0!important;right:0!important;margin-inline:auto!important;width:min(940px,calc(100vw - 48px))!important}
  body [data-shortcut-modal="settings"] [class*="_navList"]{gap:2px!important}
}
`;
    const LOCK = 8, TRAVEL = 56, LONG_PRESS = 350;
    /**
     * Pick one action for a finished stroke, or null.
     * Left swipe folds an open sidebar, then opens the right panel; from the
     * right 30% it opens the panel at once. Right swipe undoes in reverse.
     */
    function decide({ dx, dy, ms, collapsed, right, edge }) {
      if (Math.abs(dx) < Math.abs(dy) * 1.2) return null;
      if (Math.abs(dx) < TRAVEL && !(Math.abs(dx) > 28 && Math.abs(dx) / Math.max(ms, 1) > 0.5)) return null;
      if (dx > 0) return right === 'open' ? 'right-close' : collapsed ? 'left-open' : null;
      if (right === 'shut' && (edge || collapsed)) return 'right-open';
      return collapsed ? null : 'left-close';
    }
    /**
     * The host's right panel in this document. Read its own open mark: on phones and
     * portrait iPad the open button exists but is hidden, and still works by click().
     */
    function rightPanel(view) {
      const doc = view.document, panel = doc.querySelector('[data-sidebar-right-panel]:not([hidden], [hidden] *)');
      if (panel?.hasAttribute('data-sidebar-right-open')) {
        const button = panel.querySelector('[data-sidebar-right-toggle]');
        return button ? { state: 'open', button } : { state: null };
      }
      const button = doc.querySelector('[data-sidebar-right-expand]:not([disabled])');
      return button ? { state: 'shut', button } : { state: null };
    }
    const frame = () => document.querySelector('[data-slot="sidebar"]')?.parentElement?.parentElement;
    // Dockkit uses pointer capture for tabs and resize handles. Leave the
    // controls to the host before the framed swipe listener can stop a move.
    const rightGestureTargets = [
      '[data-side="rightbar"]', '[data-side="right"]',
      '[data-dockkit-strip]', '[data-dockkit-tab-close]', '[data-dockkit-tab-menu]',
      '[data-dockkit-divider]', '[data-dockkit-split-control]',
      '[data-dockkit-float-grip]', '[data-dockkit-float-resize]',
      '[data-sidebar-right-mode]', '[data-sidebar-right-toggle]', '[data-sidebar-right-expand]',
      '[data-dsh-session-desk] .rdNativeTop button',
    ].join(',');
    function nativeRightControl(target) {
      return target?.closest?.(rightGestureTargets) ||
        (target?.closest?.('[data-sidebar-right-panel]') &&
          target.closest('button,input,select,textarea,[role="button"],[role="separator"],[role="slider"]'));
    }
    /** True when something under the finger should keep a horizontal stroke. */
    function claimed(target, dx, view) {
      for (let el = target; el && el.nodeType === 1; el = el.parentElement) {
        if (el.matches('input[type=range],[role=slider],[role=separator],[draggable=true],canvas,.xterm')) return true;
        if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(view.getComputedStyle(el).overflowX)) {
          if (dx > 0 ? el.scrollLeft > 0 : el.scrollLeft < el.scrollWidth - el.clientWidth - 1) return true;
        }
      }
      return false;
    }
    /** Run attach(view, framed) here and in each same-origin relay session frame. */
    function views(attach) {
      // Both devices may have this plugin: the outer page already handles this frame.
      try { if (window.parent !== window && window.parent.document.querySelector('style[data-touch-adapt]')) return () => {} } catch {}
      const stops = new Map();
      const add = (view, framed) => {
        const doc = view.document;
        if (stops.get(view)?.doc === doc) return;
        stops.get(view)?.stop();
        stops.set(view, { doc, stop: attach(view, framed) });
      };
      const child = el => { if (el?.matches?.('iframe[data-native-view]')) try { if (el.contentWindow?.document) add(el.contentWindow, true) } catch {} };
      const loaded = e => child(e.target);
      add(window, false);
      document.querySelectorAll('iframe[data-native-view]').forEach(child);
      document.addEventListener('load', loaded, true);
      return () => { document.removeEventListener('load', loaded, true); for (const s of stops.values()) s.stop(); stops.clear() };
    }
    // The host reveals the active chip when selection changes. A divider drag
    // can narrow its scrollbox without changing selection and clip its close.
    function keepRightTabCloseVisible(view, coarse) {
      const body = view.document.body;
      if (!body || !view.ResizeObserver || !view.MutationObserver) return () => {};
      const selector = '[data-sidebar-right-panel] [data-dockkit-strip-tabs]';
      const widths = new Map();
      const resize = new view.ResizeObserver(entries => {
        for (const { target: strip } of entries) {
          const width = strip.clientWidth, previous = widths.get(strip);
          if (previous === undefined) continue;
          widths.set(strip, width);
          if (!coarse.matches || !width || (previous && width >= previous) || strip.scrollWidth <= width) continue;
          const close = strip.querySelector('[data-dockkit-tab][aria-selected="true"] [data-dockkit-tab-close]');
          if (!close) continue;
          const bounds = strip.getBoundingClientRect(), button = close.getBoundingClientRect();
          const shift = button.right > bounds.right ? button.right - bounds.right
            : button.left < bounds.left ? button.left - bounds.left : 0;
          if (shift) strip.scrollTo({ left: strip.scrollLeft + shift, behavior: 'instant' });
        }
      });
      const add = strip => {
        if (widths.has(strip)) return;
        widths.set(strip, 0);
        resize.observe(strip);
      };
      const scan = node => {
        if (node.matches?.(selector)) add(node);
        node.querySelectorAll?.(selector).forEach(add);
      };
      const mutations = new view.MutationObserver(records => {
        for (const record of records) for (const node of record.addedNodes) {
          if (node.nodeType === 1) scan(node);
        }
        if (records.some(record => record.removedNodes.length)) {
          for (const strip of widths.keys()) {
            if (strip.isConnected) continue;
            resize.unobserve(strip);
            widths.delete(strip);
          }
        }
      });
      scan(body);
      mutations.observe(body, { childList: true, subtree: true });
      return () => { mutations.disconnect(); resize.disconnect(); widths.clear() };
    }
    function swipes(ctx) {
      const coarse = matchMedia('(pointer:coarse)'), phone = matchMedia('(width < 768px)');
      const off = () => { try { return localStorage.getItem('dsh-web-mobile:gestures') === 'off' } catch { return false } };
      return views((view, framed) => {
        const doc = view.document;
        // The other device may lack this plugin or have an older one. The
        // viewport query must run inside the frame, not against the outer desk.
        const strip = framed ? doc.createElement('style') : null;
        if (strip) { strip.dataset.touchGrip = ''; strip.textContent = grip + conversationChrome; doc.head.append(strip); }
        const stopKeepingTabVisible = keepRightTabCloseVisible(view, coarse);
        let start = null, locked = false;
        const begin = e => {
          start = null; locked = false;
          // dsh-web-mobile already owns the phone-width drawer in the top document.
          if (!coarse.matches || (!framed && phone.matches) || off() || e.touches.length !== 1 || nativeRightControl(e.target)) return;
          if (doc.querySelector(framed ? '[aria-modal="true"]:not([data-shortcut-modal="sidebar"])' : '[aria-modal="true"]') || document.querySelector('[aria-modal="true"]')) return;
          const t = e.touches[0];
          start = { x: t.clientX, y: t.clientY, at: e.timeStamp, target: e.target };
        };
        const move = e => {
          if (!start) return;
          if (e.touches.length !== 1) { start = null; return; }
          const t = e.touches[0], dx = t.clientX - start.x, dy = t.clientY - start.y;
          if (!locked) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < LOCK) return;
            const selecting = view.getSelection?.()?.isCollapsed === false;
            if (e.defaultPrevented || Math.abs(dx) <= Math.abs(dy) * 1.2 || e.timeStamp - start.at > LONG_PRESS || selecting || claimed(start.target, dx, view)) { start = null; return; }
            locked = true;
          }
          if (e.cancelable) e.preventDefault(); // also stops the browser's swipe-back
        };
        const end = e => {
          const s = start, was = locked; start = null; locked = false;
          if (!s || !was) return;
          const t = e.changedTouches[0], f = frame(), panel = rightPanel(view);
          if (!f) return;
          const action = decide({ dx: t.clientX - s.x, dy: t.clientY - s.y, ms: e.timeStamp - s.at, collapsed: f.hasAttribute('data-sidebar-collapsed'), right: panel.state, edge: s.x > view.innerWidth * 0.7 });
          if (action?.startsWith('left')) ctx.layout.toggleSidebar();
          else if (action) panel.button.click();
        };
        const cancel = () => { start = null; locked = false };
        // A framed session's dsh-web-mobile would open the sidebar hidden there and
        // swallow the next stroke, so it sees no moves until this one is given up.
        const quiet = e => { if (framed && start && e.pointerType === 'touch') e.stopPropagation() };
        const on = [['touchstart', begin, { capture: true, passive: true }], ['touchmove', move, { capture: true, passive: false }], ['touchend', end, true], ['touchcancel', cancel, true], ['pointermove', quiet, true]];
        for (const a of on) view.addEventListener(...a);
        return () => {
          try { stopKeepingTabVisible(); strip?.remove(); for (const [n, f, o] of on) view.removeEventListener(n, f, o) } catch {}
        };
      });
    }
    const DESK = 'dsh-relay.sessions';
    // Layout uses null for conversations. Hopper is a main panel too, but
    // returning to it must restore its own session selection, not the local one.
    function createPanelTabs() {
      const tabs = new Set();
      let recent = [];
      return {
        tabs, session: null, active: null,
        select(id) {
          if (id === null || id === DESK) {
            this.session = id;
            this.active = null;
            recent = [];
          } else {
            tabs.add(id);
            this.active = id;
            recent = [id, ...recent.filter(key => key !== id)];
          }
        },
        close(id) {
          tabs.delete(id);
          recent = recent.filter(key => key !== id);
          // undefined means no navigation, null explicitly opens a local chat.
          if (this.active !== id) return;
          this.active = recent[0] ?? null;
          return this.active ?? this.session;
        },
      };
    }
    function pluginTabs({ layout }) {
      if (!layout?.panelInfo || window.frameElement?.matches('iframe[data-native-view]')) return;
      const coarse = matchMedia('(pointer:coarse)');
      const { panelInfo } = layout;
      const start = () => {
        const state = createPanelTabs(), rows = new Map();
        const bar = document.createElement('div');
        bar.dataset.touchPluginTabs = '';
        bar.setAttribute('role', 'group');
        const button = (key, click) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.dataset[key] = '';
          b.addEventListener('click', click);
          return b;
        };
        function navigate(id, key) {
          pending = key || (id === DESK ? chatKey : null);
          try { layout.selectPanel(id) }
          catch {
            // An uninstalled plugin is no longer a valid main slot.
            if (id === null) return;
            if (state.tabs.has(id)) close(id);
            else if (id === DESK) layout.selectPanel(null);
          }
        }
        function close(id) {
          const next = state.close(id);
          rows.get(id)?.remove();
          rows.delete(id);
          if (!state.tabs.size) bar.remove();
          if (next !== undefined) navigate(next);
        }
        const session = button('pluginTab', () => navigate(state.session));
        session.dataset.pluginTab = 'session';
        bar.append(session);
        function add(id) {
          const row = document.createElement('div');
          row.dataset.pluginTab = id;
          const label = button('pluginTabSelect', () => navigate(id));
          const x = button('pluginTabClose', () => close(id));
          x.textContent = '×';
          row.append(label, x);
          rows.set(id, row);
          bar.append(row);
          return row;
        }
        const root = document.documentElement;
        const mainSlot = '[data-slot="main"]';
        // Hopper unmounts its tab strip when a plugin opens. Keep just the
        // tab names and keys until its own controls return.
        const nativeTop = '[data-dsh-local-tabs] .rdTop, [data-dsh-session-desk] .rdTop';
        const switcher = 'select[data-desk-switch]';
        let chatKey, pending, frame, reveal = false;
        function rememberChats() {
          const top = document.querySelector(nativeTop);
          const picker = top?.querySelector(switcher);
          chatKey = picker?.value;
          const options = Array.from(picker?.options || []).filter(o => o.value);
          const labels = top?.querySelectorAll('.rdTabLabel span');
          bar.querySelectorAll('button[data-chat-key]').forEach(b => b.remove());
          for (const [i, option] of options.entries()) {
            const key = option.value;
            const b = button('pluginTab', () => navigate(state.session, key));
            b.dataset.pluginTab = 'session';
            b.dataset.chatKey = key;
            b.title = option.textContent;
            b.textContent = labels[i]?.textContent?.trim() || option.textContent;
            bar.insertBefore(b, session);
          }
        }
        // The desk can initially show its device picker. Use its normal change
        // handler once the target exists, even when closing the final plugin.
        function resumeChat() {
          if (!pending) return;
          const picker = document.querySelector(nativeTop)?.querySelector(switcher);
          if (!picker) return;
          const key = pending;
          pending = null;
          if (picker.value === key || !Array.from(picker.options).some(o => o.value === key)) return;
          picker.value = key;
          picker.dispatchEvent(new Event('change', { bubbles: true }));
        }
        function mount(main, top, zh) {
          // Add only our own controls. Hopper still owns chat selection, pinning
          // and closing, including the compact switcher on phones.
          if (top && bar.parentElement !== top) top.insertBefore(bar, top.querySelector(':scope > .rdTabSplit'));
          if (!top && bar.nextSibling !== main) main.before(bar);
          const chats = bar.querySelectorAll('button[data-chat-key]');
          for (const chat of chats) chat.hidden = state.active === null;
          session.hidden = !!top || (state.active !== null && chats.length > 0);
          const text = zh ? '会话' : 'Session';
          if (session.textContent !== text) session.textContent = text;
          bar.setAttribute('aria-label', zh ? '会话和插件' : 'Sessions and plugins');
          session.setAttribute('aria-pressed', String(state.active === null));
        }
        function paint() {
          frame = 0;
          resumeChat();
          const main = document.querySelector(mainSlot);
          if (!main || !state.tabs.size) return;
          const zh = /^zh/i.test(root.lang);
          const top = state.active === null && document.querySelector(nativeTop);
          mount(main, top, zh);
          for (const id of state.tabs) {
            const row = rows.get(id) || add(id);
            const [label, x] = row.children;
            const active = state.active === id;
            // Panel ids come from the layout store. The translated sidebar
            // label is available only after React has committed its selection.
            if (active) {
              const current = document.querySelector('nav[class*="_panelList"] button[aria-current="page"]');
              const name = current?.getAttribute('aria-label') || main.firstElementChild?.getAttribute('aria-label')
                || main.querySelector('h1,h2,[role="heading"]')?.textContent?.trim() || label.textContent || id;
              if (label.textContent !== name) label.textContent = name;
            }
            label.setAttribute('aria-pressed', String(active));
            x.setAttribute('aria-label', (zh ? '关闭 ' : 'Close ') + label.textContent);
          }
          if (reveal) {
            const target = rows.get(state.active) || (!top && session);
            if (target) {
              const r = target.getBoundingClientRect(), box = bar.getBoundingClientRect();
              if (r.left < box.left) bar.scrollLeft += r.left - box.left;
              else if (r.right > box.right) bar.scrollLeft += r.right - box.right;
            }
            reveal = false;
          }
        }
        function schedule() {
          if (!frame && (state.tabs.size || pending)) frame = requestAnimationFrame(paint);
        }
        function sync() {
          const id = panelInfo.getSnapshot().activePanelId;
          if (id !== state.session) pending = null;
          if (state.active === null && id !== null && id !== DESK) rememberChats();
          state.select(id);
          reveal = true;
          schedule();
        }
        const off = panelInfo.subscribe(sync);
        const dom = new MutationObserver(changes => {
          if (!state.tabs.size && !pending) return;
          // Ignore changes inside messages and plugin content. Only the main
          // slot, a newly mounted header and the sidebar selection affect us.
          if (!bar.isConnected || changes.some(c => c.type === 'attributes' ||
            c.target.matches?.(mainSlot) || (state.active === null && !bar.closest('.rdTop') &&
            c.target.matches?.('[data-dsh-local-tabs], [data-dsh-session-desk], [class*="_mainPanel"]')))) schedule();
        });
        dom.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current'] });
        dom.observe(root, { attributes: true, attributeFilter: ['lang'] });
        sync();
        return () => { off(); dom.disconnect(); cancelAnimationFrame(frame); bar.remove() };
      };
      let stop;
      function update() { stop?.(); stop = coarse.matches ? start() : null }
      coarse.addEventListener('change', update);
      update();
      return () => { coarse.removeEventListener('change', update); stop?.() };
    }
    const TAB_KEY = 'touch-adapt.sidebar-tab.v1';
    /** Plugins / Workspaces switch in the sidebar's top row, touch pointers only. */
    function tabs() {
      const root = document.documentElement, coarse = matchMedia('(pointer:coarse)');
      let tab = 'workspaces';
      try { if (localStorage.getItem(TAB_KEY) === 'plugins') tab = 'plugins' } catch {}
      const bar = document.createElement('div');
      bar.dataset.touchTabs = '';
      bar.setAttribute('role', 'tablist');
      const buttons = ['workspaces', 'plugins'].map(name => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.tab = name;
        b.setAttribute('role', 'tab');
        b.addEventListener('click', () => {
          tab = name;
          try { localStorage.setItem(TAB_KEY, name) } catch {}
          paint();
        });
        bar.append(b);
        return b;
      });
      function paint() {
        const zh = /^zh/i.test(root.lang);
        for (const b of buttons) {
          b.textContent = b.dataset.tab === 'plugins' ? (zh ? '插件' : 'Plugins') : (zh ? '工作区' : 'Workspaces');
          b.setAttribute('aria-selected', String(b.dataset.tab === tab));
        }
        // Without a mounted bar neither list may be hidden.
        if (bar.isConnected) root.dataset.touchTab = tab; else delete root.dataset.touchTab;
      }
      function ensure() {
        if (coarse.matches === bar.isConnected) return;
        if (coarse.matches) document.querySelector('[data-slot="sidebar"] [class*="_logoRow"]')?.append(bar);
        else bar.remove();
        if (bar.isConnected || root.dataset.touchTab) paint();
      }
      const dom = new MutationObserver(ensure), lang = new MutationObserver(paint);
      dom.observe(document.body, { childList: true, subtree: true });
      lang.observe(root, { attributes: true, attributeFilter: ['lang'] });
      coarse.addEventListener('change', ensure);
      ensure();
      return () => { dom.disconnect(); lang.disconnect(); coarse.removeEventListener('change', ensure); bar.remove(); delete root.dataset.touchTab };
    }
    /**
     * The recommended option starts selected, so tapping it changes nothing
     * visible and still needs Enter or Submit. Tapping a single choice on the last question
     * now submits, as the host already moves on after earlier ones.
     */
    function tapAnswers() {
      return views(view => {
        const click = e => {
          if (!e.detail) return; // keyboard selection keeps its own Enter
          const option = e.target?.closest?.('[data-option-row] button[role="radio"]');
          const card = option?.closest('[data-question-key]');
          // Read the page now: the host moves to the next question during this click.
          const page = card?.querySelector('footer [class*="_progress"]')?.textContent.match(/(\d+)\s*\/\s*(\d+)/);
          if (!page || page[1] !== page[2] || option.disabled) return;
          setTimeout(() => {
            if (!option.isConnected || option.getAttribute('aria-checked') !== 'true') return;
            const submit = card.querySelector('footer [class*="_footerActions"]>button:last-of-type');
            if (submit && !submit.disabled) submit.click();
          }, 0);
        };
        view.addEventListener('click', click, true);
        return () => { try { view.removeEventListener('click', click, true) } catch {} };
      });
    }
    const wait = ms => new Promise(done => setTimeout(done, ms));
    /**
     * Open relay's agent dialog through its own sidebar button, which exists only
     * while the list is grouped by machine and this computer's group is unfolded.
     */
    async function openAgents(ctx, self) {
      let unfolded = false, opened = false;
      for (let i = 0; i < 25; i++) {
        const button = document.querySelector('[data-agent-settings]');
        if (button) { button.click(); return true }
        const fold = [...document.querySelectorAll('[data-relay-index] .rmFold[aria-expanded="false"]')].find(el => el.dataset.deskDevice === self);
        if (fold && !unfolded) { unfolded = true; fold.click() }
        else if (!opened && !document.querySelector('[data-relay-index]') && frame()?.hasAttribute('data-sidebar-collapsed')) { opened = true; ctx.layout.toggleSidebar() }
        await wait(100);
      }
      return false;
    }
    /** Put the agent entry in each device management page. */
    function agentEntry(ctx) {
      const pages = document.getElementsByClassName('dpManage'), added = new Set();
      function add(page) {
        const zh = /^zh/i.test(document.documentElement.lang), box = document.createElement('div');
        box.dataset.touchAgents = '';
        const title = document.createElement('h3'), button = document.createElement('button'), note = document.createElement('p');
        title.textContent = zh ? '本机智能体' : 'Agents on this computer';
        button.type = 'button';
        button.textContent = zh ? '接入智能体' : 'Connect an agent';
        note.setAttribute('role', 'status');
        note.hidden = true;
        button.addEventListener('click', async () => {
          button.disabled = true; note.hidden = true;
          const ok = await openAgents(ctx, page.querySelector('p>b')?.textContent.trim());
          button.disabled = false;
          if (ok) return;
          note.textContent = zh ? '没能打开。请在侧栏的「视图选项」里选「按机器」，再点一次。' : 'Could not open it. Choose the by-machine view in the sidebar view options, then try again.';
          note.hidden = false;
        });
        box.append(title, button, note);
        const join = page.querySelector('.dpJoin');
        if (join) join.after(box); else page.append(box);
        added.add(box);
      }
      function ensure() {
        for (const box of added) if (!box.isConnected) added.delete(box);
        for (const page of pages) if (!page.querySelector('[data-touch-agents]')) add(page);
      }
      const dom = new MutationObserver(ensure);
      dom.observe(document.body, { childList: true, subtree: true });
      ensure();
      return () => { dom.disconnect(); for (const box of added) box.remove() };
    }
    return {
      css,
      decide,
      tapAnswers,
      rightPanel,
      createPanelTabs,
      inject: ['layout'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.touchAdapt = '';
          style.textContent = css;
          document.head.append(style);
          // dsh-web-mobile re-appends its stylesheet on a setTimeout to stay last
          // in <head>; keep this override after it so the phone header stays clear.
          const keepLast = () => { if (style.isConnected) document.head.append(style) };
          const timer = setTimeout(keepLast, 0);
          return () => { clearTimeout(timer); style.remove() };
        }, 'touch-adapt: stylesheet');
        ctx.effect(() => swipes(ctx), 'touch-adapt: sidebar swipes');
        ctx.effect(tabs, 'touch-adapt: sidebar tabs');
        ctx.effect(() => pluginTabs(ctx), 'touch-adapt: plugin tabs');
        ctx.effect(tapAnswers, 'touch-adapt: tap to answer');
        ctx.effect(() => agentEntry(ctx), 'touch-adapt: agent entry');
      },
    };
  },
});
