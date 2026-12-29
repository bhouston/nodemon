# VerifyScript case study

This branch checks nodemon with the VerifyScript CLI. From the root of this checkout, run

```sh
vsc check --isolated lib/cli/parse.js lib/config/command.js lib/cli/index.js
```

The study covers `secondsToMillis`, `scriptIndex`, `leadingCharacter`, `endsQuote`. Read each contract for its input assumptions. Checks apply to these helpers in isolation. They do not establish that every caller satisfies those assumptions.

The study extracts token, delay and argument positioning logic into named helpers.
