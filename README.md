# Game Character Yelp Entry

A one-line Yelp-style review written by a video game character about the
player who controls them: save-scumming every conversation until everyone
adores them, while the character remembers every discarded timeline.

## Run

Requires Node.js 22.18 or newer. No dependencies.

```sh
node main.ts
```

The program writes the review to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` when
that variable is set, otherwise `/output`, falling back to a local `out/`
directory. It validates that the line is 1–199 characters, a single line,
and free of leading or trailing whitespace before writing.
