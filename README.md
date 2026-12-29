![Deepanshu Samota — Linux, Bash and C](https://raw.githubusercontent.com/Deepanshusamota07/Deepanshusamota07/main/horizon.svg)

I'm **Deepanshu**, a Computer Science and Engineering student at **Bennett University**. I build Linux tools in Bash and C. My favorite bugs are the ones you can reproduce with a single command.

### ✦ [Launch DeepVerse →](https://deepanshusamota07.github.io/Deepanshusamota07/)

[DeepVerse source](docs/index.html) · Explore my public repositories as planets. Drag to rotate the map, zoom in, and select a planet to see its commit stars and open the code.

[![Open DeepVerse, an interactive map of my GitHub projects](./deepverse.jpg)](https://deepanshusamota07.github.io/Deepanshusamota07/)

### 🎯 Can you spot the slowdown?

A server handles **100 requests**. 99 finish in **10 ms**. One takes **5,010 ms**.

**Which metric reports 60 ms?** Pick an answer to reveal what happened.

<details>
<summary><samp>A  ·  Median</samp></summary>

Both middle requests took **10 ms**. The one slow request sits at the very end of the sorted list. Try the metric that uses every request's duration.

</details>

<details>
<summary><samp>B  ·  Mean</samp></summary>

**You got it.** The extra 5,000 ms spread across 100 requests adds 50 ms to the original 10 ms average.

```console
$ { yes 10 | head -99; echo 5010; } | bin/streamstat summary -
n=100 mean=60.000 p50=10.000 p95=10.000 p99=10.000 max=5010.000
```

[Try it in StreamStat ↗](https://github.com/Deepanshusamota07/StreamStat) · Change 5010 to 10010 and see which numbers move.

</details>

<details>
<summary><samp>C  ·  99th percentile</samp></summary>

A tempting pick. [StreamStat](https://github.com/Deepanshusamota07/StreamStat) uses nearest rank, so p99 is request 99 in sorted order. That one still took **10 ms**. Only the maximum captures the full spike.

</details>

### 🛠 Choose a terminal demo

Expand a task to see sample output. Run each command from its linked project after `make`.

<details>
<summary>🟢 <strong>SysPulse</strong> · Preview a backup without writing files</summary>

```console
$ bin/syspulse --store /tmp/store --dry-run snapshot /home/dev/config
Would archive /home/dev/config into /tmp/store
```

[Explore SysPulse](https://github.com/Deepanshusamota07/SysPulse) · [Read the recovery code](https://github.com/Deepanshusamota07/SysPulse/blob/main/syspulse.sh)

</details>

<details>
<summary>🟣 <strong>LinkAudit</strong> · Tell a missing target from a loop</summary>

```console
$ mkdir demo && ln -s lost demo/latest && ln -s self demo/self
$ bin/linkaudit broken demo
loop-or-depth   demo/self
missing         demo/latest
links=2 missing=1 loop_or_depth=1
```

[Explore LinkAudit](https://github.com/Deepanshusamota07/LinkAudit) · The first link points back to itself. The second points to a file that doesn't exist.

</details>

<details>
<summary>🟠 <strong>SpaceLens</strong> · See why a small file can use a whole disk block</summary>

```console
$ mkdir sample && printf 'data' > sample/file
$ bin/spacelens summary sample
files=1 logical=4 allocated=4096 sparse_candidates=0
```

[Explore SpaceLens](https://github.com/Deepanshusamota07/SpaceLens) · On this filesystem, 4 bytes of data occupied 4,096 bytes on disk.

</details>

<details>
<summary>🔵 <strong>RunGauge</strong> · Measure the cost of doing almost nothing</summary>

```console
$ bin/rungauge time true
run=1 wall_ms=3.181 user_ms=0.000 sys_ms=2.583 rss_kib=384 exit=0
```

[Explore RunGauge](https://github.com/Deepanshusamota07/RunGauge) · Even a command that immediately exits takes time to launch. Swap `time` for `repeat` to compare five runs.

</details>

<details>
<summary>🟡 <strong>LineGuard</strong> · Catch invisible formatting bugs</summary>

```console
$ printf 'ok\ntest \nend' | bin/lineguard lint -
line=2 bytes=5 whitespace
line=3 bytes=3 missing-LF
lines=3 flagged=2
```

[Explore LineGuard](https://github.com/Deepanshusamota07/LineGuard) · Remove the space after `test` and add a final newline to clear both warnings.

</details>
