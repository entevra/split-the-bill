# Split the Bill

A small command-line tool that splits a bill evenly between people. It is written in plain JavaScript and has no dependencies.

This is a demo repository by Entevra. It is small on purpose, so you can read all of it in a few minutes.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```
node src/cli.js 30.00 3
```

```
Person 1: 10.00
Person 2: 10.00
Person 3: 10.00
```

## Run the tests

```
npm test
```

## What is in here

| File | What it does |
| --- | --- |
| `src/cli.js` | Reads the amount and the number of people, then prints each share |
| `src/split.js` | Works out the shares |
| `src/money.js` | Turns text like `12.50` into cents and back |
| `test/` | Tests for `src/split.js` and `src/money.js` |

## Open issues

Two issues are left open on purpose:

- Issue 1 is a real bug in how the shares are worked out. The tests pass because none of them covers it.
- Issue 2 asks for a small feature that is missing.

## Try a change

Choose **Use this template** on GitHub to make your own copy, then change anything you like there. Issues are not copied, so your copy starts with none.

## License

[MIT](LICENSE)
