window.__ModuleLoader__.load({
  id: '@local/dsh-touch-adapt',
  factory() {
    // Touch tablets only. Mouse-driven windows and phones never match.
    // Relay renders its own <style> in the body, hence the !important marks.
    const css = `
@media (pointer:coarse) and (min-width:700px){
  /* ---- dsh-relay: device list ---- */
  [data-relay-index] .rmHeading button:not(.rmFold,.rmConnect){flex:0 0 36px!important;width:36px!important;min-width:36px!important;padding-inline:0!important;justify-content:center}
  [data-relay-index] .rmFold{gap:5px!important;padding-inline:2px!important}
  [data-relay-index] .rmHeading .rmFold>span:last-of-type{font-size:13px;line-height:1.3}
  [data-relay-index] .rmTools select{padding-inline:10px 6px!important;justify-content:space-between}
  [data-relay-index] .rmModes>div{padding:2px!important}

  /* ---- dsh-relay: session desk ---- */
  [data-dsh-session-desk] .rdTop{min-height:48px;padding-block:2px}
  [data-dsh-session-desk] .rdTop button,[data-dsh-session-desk] .dpManage button{min-height:44px;touch-action:manipulation}
  [data-dsh-session-desk] .rdTop .rdClose{min-width:44px}
  [data-dsh-session-desk] .rdNativeTop{padding-block:0!important}
  [data-dsh-session-desk] .rdNativeTop button{width:44px;min-height:40px;flex:none;touch-action:manipulation}
  [data-dsh-session-desk] .dpManage [data-pair-input]{min-height:44px;font-size:16px}
  [data-dsh-session-desk] .dpMember label{min-height:44px}
  [data-dsh-session-desk] .dpMember input[type=checkbox]{width:20px;height:20px;flex:none}
  [data-dsh-session-desk] .dpManage :is(.dpJoin>div>button,.dpMember>button,.dpLeave){border:1px solid var(--rd-line)}

  /* The resume card must not cover the pane's expand and close buttons. */
  body:has([data-dsh-session-desk]) [data-plugin="@deepseek-ai/dsh-session-auto-resume"]>[class*="_panel"]{top:calc(var(--dsh-frame-chrome-top,0px) + 196px);max-height:calc(100% - var(--dsh-frame-chrome-top,0px) - 212px)}
  [data-plugin="@deepseek-ai/dsh-session-auto-resume"]>[class*="_panel"] button{min-height:40px}

  /* ---- plugin pages ---- */
  [data-slot="main"][data-plugin="dsh-flowboard"] :is(button,select,input:not([type=checkbox],[type=radio])){min-height:40px!important}
  .gf-root :is(.gf-select,.gf-btn,.gf-search){height:40px!important}
  .gf-root .gf-iconbtn{min-height:40px;min-width:40px}
  .gf-root .gf-tab{height:40px}
  .gf-root .gf-th-btn{height:40px}
  .gf-float .gf-option,.gf-project-item,.gf-star-toggle{min-height:40px}
  .gf-star-btn{width:40px!important;height:40px!important}
  .dp-root :is(.dp-btn,.dp-project-btn,.dp-input,.dp-select){min-height:40px}
  .dp-project-menu>button,.dp-combo-item,.dp-multi-item{min-height:40px}
  .htc :is(button,select,input){min-height:40px!important}
  .co-root :is(button,select,input:not([type=checkbox])){min-height:40px}
  .co-root input[type=checkbox]{width:20px;height:20px}
  .co-root .co-auto{min-height:40px}
  .knot-root :is(.knot-btn,.knot-pickerButton,.knot-search,.knot-send,.knot-menuItem,.knot-pickerItem){min-height:40px}
  .knot-root .knot-iconBtn{min-width:40px;min-height:40px}
  .knot-root .knot-pickerPanel{top:44px}
  .knot-root .knot-sessionItem{min-height:44px}
  [data-slot="main"][data-plugin="@elfgzp/dsh-company"] button{min-height:40px}

  /* iPadOS zooms the page when a focused field is under 16px. */
  .gf-root input,.gf-float input,.dp-root :is(input,select,textarea),.dp-modal :is(input,select,textarea),.htc :is(input,select),.co-root :is(input,select,textarea),.knot-root :is(input,textarea),
  [data-slot="main"][data-plugin="dsh-flowboard"] :is(input,select,textarea){font-size:16px!important}
}
/* Landscape iPad: keep the device list in view below an expanded plugin list. */
@media (pointer:coarse) and (min-width:1024px) and (max-height:900px){
  body:has([data-relay-index]) nav.dse-rail{max-height:min(var(--dse-plugin-cap,30%),34dvh)!important;overscroll-behavior:auto!important}
}
/* Portrait iPad mini: dsh-web-mobile opens an 80vw drawer around a 280px list. */
@media (pointer:coarse) and (min-width:700px) and (width < 768px){
  [data-mobile-nav="sidebar"]>[data-slot="sidebar"]>*{width:100%!important}
  /* Put the desk toolbar beside the floating button, not below an empty band. */
  [data-mobile-nav="center"] [data-global-panel="true"]:has([data-dsh-session-desk]){padding-top:0!important}
  [data-dsh-session-desk] .rdTop{min-height:60px!important;padding-left:58px!important}
  [data-dsh-session-desk] .rdPane[data-expanded] .rdNativeTop{min-height:60px;padding-left:62px!important}
}
`;
    return {
      css,
      inject: [],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.touchAdapt = '';
          style.textContent = css;
          document.head.append(style);
          return () => style.remove();
        }, 'touch-adapt: stylesheet');
      },
    };
  },
});
