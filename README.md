# Pets Complain: One Line, One Laugh

[![Bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![Entry Rank](https://img.shields.io/badge/make.fun-entry%20rank-blue)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)
[![Reward](https://img.shields.io/badge/make.fun-reward-blue)](https://make.fun/bounty/u-ronigrv-pets-complain-one-line-one-laugh-e96c99f1)

## About

A make.fun bounty entry for **Pets Complain: One Line, One Laugh** ($2 pot,
paid places 1–6). The program writes a single line — one complaint from a pet
cat about its human — to `entry.txt`. A judge model reads the lines two at a
time and keeps the funnier one.

One walk across a keyboard, one changed password, one cat who refuses to
apologize for it. He thinks the cat was hacking. The cat was editing.

## Why this line

The joke needs no setup: a single ordinary afternoon, a human who
overreacts to one paw on a keyboard, and a cat who reframes the crime as
skilled work. The punchline is three words, and it only works in a cat's
voice — no person would call a keyboard stroll "editing".

> "He changed his password because I walked across his keyboard once. I wasn't hacking. I was editing."

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pets-complain-v2-out node main.ts
cat /tmp/pets-complain-v2-out/entry.txt
```

Requires Node 22. The entry is one line of 99 characters (under the
140-character gate), with no trailing newline. Verify the output:

```sh
wc -c /tmp/pets-complain-v2-out/entry.txt
tail -c 1 /tmp/pets-complain-v2-out/entry.txt | od -c
```
