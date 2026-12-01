# Keystream field guide

Keystream is a browser-based learning project about keyboard-first tools.

## Launcher shortcuts

- Cmd+K or Ctrl+K focuses the command palette.
- Up and Down move between matching entries.
- Enter opens a command, copies a sample item, or applies a window preset.
- Escape returns to the command list or leaves the search field.

Try filtering clipboard entries by color, link, or text. The demo uses sample
entries. It only writes to your clipboard when you choose Copy and your browser
allows it.

## Workflows to try

- In Calculator, enter an expression such as `128 * 3`.
- In Assist Chat, choose “Draft a handoff” or “Summarize notes”.
- In Snippets, expand `/followup` and compare the keyword with the full draft.
- In Quicklinks, search for “design” or “workspace”.

## Starter command

Give each command a label and an action. This small TypeScript example filters
commands from the same list that renders their labels.

```ts
type Command = { label: string; run: () => void };

function matches(commands: Command[], query: string): Command[] {
  const term = query.trim().toLowerCase();
  return commands.filter(command => command.label.toLowerCase().includes(term));
}

const commands: Command[] = [
  { label: 'Open notes', run: () => { window.location.hash = 'tools'; } },
  { label: 'Find a snippet', run: () => { window.location.hash = 'automation'; } },
];

matches(commands, 'notes')[0]?.run();
```

Connect an input to the search query. Render its matching labels, retain the
active result as the user presses the arrow keys, and call its action on Enter.
Try a query with zero results and make sure Enter leaves the page unchanged.
