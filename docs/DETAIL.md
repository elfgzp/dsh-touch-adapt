# Phone and iPad touch layout

Applies to touch phones and tablets and changes no other plugin's files. The folded-rail, question-card and agent-entry changes apply everywhere.

- Relay: device names kept to one line where they fit, list and session controls tightened from 44px to 28-34px, a portrait toolbar beside the floating button, and a resume card that leaves the pane buttons reachable.
- Positions use 36px rows with up to two lines for long names. Tap the name to open the session, the device icon to see its name, or the arrow to show tasks and session actions. Touch screens show the arrow alone. Desktop mouse users still see the count.
- Other plugin pages: controls about 32px high and 16px text inputs, which prevents iPadOS focus zoom.
- Right-side Tasks panel: compacts its header, buttons, inputs, toolbars and tabs so 44px touch controls do not crowd narrow screens.
- Sidebar: swipe right to open and left to close in landscape, wide portrait and relay sessions; with it folded, or from the right edge, a left swipe opens the right panel and a right swipe closes it; the folded rail shows icons only.
- Right-panel browser: on a touch screen, tap the close button on any visible tab. The tab strip, expand button and resize handles keep their built-in controls. Swipe right from the 24px gutter beside the web page to close the panel, and left in the chat to reopen it.
- Relay "connect an agent": moved from the sidebar to the device management page, on desktop too.
- Settings: tighter rows, navigation and theme buttons on iPad and phones.
- Sidebar top: touch screens hide the logo and New session; use the + beside a device or workspace.
- Phones: new-chat chips wrap, the Gongfeng list gives titles their own line, and Knot stacks its panes.
- On phones and tablets, opening a plugin page adds a tab next to your chats. Reopening the same plugin selects its existing tab. Tap a chat to go back, swipe to see more tabs, or tap × to close a plugin. Reloading clears plugin tabs. Each plugin handles its own unsaved content.
- The sidebar has Workspaces and Plugins tabs and remembers the last one. Touch only; the folded iPad rail keeps its icons.
- Question cards: long details scroll in a capped box, so the options stay in view; Skip and Submit, hidden by mistake by dsh-sidebar-entries, are visible again; tapping a single choice on the last question submits it without Enter, on desktop too. Multiple choice and typed answers still need Submit.
- On wider touch screens the title, mode, views and tools share a row. Narrow panes use two rows with the More button next to the views. This applies to standalone and embedded conversations.
- Local and remote session tab bars omit the Device management shortcut on all devices. Open Settings → Session Hopper → Device management instead.
- Phone chat header: the relay desk top bar no longer overlaps the conversation; the stylesheet is re-appended last so it wins over dsh-web-mobile.

Disable the plugin to restore the original layout. The rules rely on class names of the adapted plugins and may need an update after a redesign.
