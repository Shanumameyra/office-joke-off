# Office Joke-Off

![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)
![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Shanumameyra/office-joke-off/rank.svg)
![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Shanumameyra/office-joke-off/reward.svg)

Entry for [The One-Sentence Office Joke-Off](https://make.fun/competitions/u-pucuys-the-one-sentence-office-joke-off-58c79c87) on make.fun.

## The joke

> Our open-plan office was built to boost collaboration, so now I know Dave's entire divorce timeline but still can't find the printer password.

One original sentence about office life (142 characters), written to land on a single read: the open-plan "collaboration" setup pays off in the wrong direction — total knowledge of a coworker's private life, zero knowledge of the one thing everyone actually needs.

## How it works

`main.ts` (Node 22, no dependencies, no network, no input) writes that single
sentence to `/output/entry.txt`. The program is fully deterministic: every run
produces byte-identical output, and it self-checks the gate before writing
(1–199 characters, not whitespace-only, exactly one sentence).

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
