![Deepanshu Samota — Linux, Bash and C](https://raw.githubusercontent.com/Deepanshusamota07/Deepanshusamota07/main/horizon.svg)

I'm **Deepanshu**, a Computer Science and Engineering student at **Bennett University**. I build Linux tools for questions I run into at the terminal. Where did the disk space go? Why did that command slow down? Can I recover yesterday's files?

### Start with [SysPulse](https://github.com/Deepanshusamota07/SysPulse)

A Linux diagnostics and recovery CLI. Watch a process, follow a rotating log, or take a directory snapshot and verify it before restoring. I use Bash for the commands and a small C probe for system metrics.

### Inside my toolbox

| When I want to… | I reach for |
| :--- | :--- |
| Measure a command's runtime, CPU use and peak memory | [RunGauge](https://github.com/Deepanshusamota07/RunGauge) |
| Check whether the slowest requests are getting slower | [StreamStat](https://github.com/Deepanshusamota07/StreamStat) |
| Compare file sizes with space actually allocated on disk | [SpaceLens](https://github.com/Deepanshusamota07/SpaceLens) |
| Find broken symlinks and loops | [LinkAudit](https://github.com/Deepanshusamota07/LinkAudit) |
| Catch trailing whitespace, long lines and missing newlines | [LineGuard](https://github.com/Deepanshusamota07/LineGuard) |

### Try a tiny experiment

How high can one spike push the average? Here's what [StreamStat](https://github.com/Deepanshusamota07/StreamStat) reports for 99 fast requests and one slow one.

```console
$ { yes 10 | head -99; echo 5010; } | bin/streamstat summary -
n=100 mean=60.000 p50=10.000 p95=10.000 p99=10.000 max=5010.000
```

The mean jumps from 10 to 60 ms. Even p99 misses the spike, so I keep the maximum in the report.
