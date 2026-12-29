"""Generate the profile animation using only GitHub's public contribution grid."""
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import urlopen

class Calendar(HTMLParser):
    def __init__(self):
        super().__init__()
        self.days = {}

    def handle_starttag(self, tag, attrs):
        row = dict(attrs)
        if tag == 'td' and 'data-date' in row and 'data-level' in row:
            self.days[date.fromisoformat(row['data-date'])] = int(row['data-level'])

calendar = Calendar()
with urlopen('https://github.com/users/Deepanshusamota07/contributions', timeout=30) as response:
    calendar.feed(response.read().decode())
days = calendar.days
if len(days) < 350:
    raise ValueError('Incomplete calendar')
first = min(days)
offset = (first.weekday()+1) % 7
cells = {divmod((d-first).days+offset, 7): value for d,value in days.items()}
width = max(x for x,y in cells)+1

# Move left to right, alternating direction on each vertical turn.
route = [(x,3) for x in range(-9,0)]
for x in range(width):
    y = route[-1][1]
    route.append((x,y))
    targets = [j for j in range(7) if cells.get((x,j))]
    if not targets and x % 5 == 2:
        targets = [1 if x % 10 == 2 else 5]
    for dest in sorted(targets, reverse=y>3):
        while y != dest:
            y = y + (1 if dest>y else -1)
            route.append((x,y))
route.extend((x,route[-1][1]) for x in range(width,width+12))
arrival = {}
for i,pos in enumerate(route):
    arrival.setdefault(pos,i)
assert all(pos in arrival for pos,v in cells.items() if v)
steps = len(route)+10
duration = steps*.105
palette = ['#232e4a','#276662','#279d86','#44cf99','#86f7ba']
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width*17+36} 176" width="{width*17+36}" height="176">',
       '<title>Deepanshu’s contribution snake</title>',
       '<rect width="100%" height="100%" rx="16" fill="#0c1429"/>',
       '<style>@media(prefers-reduced-motion:reduce){.snake{display:none}.day{animation:none!important}}']
for pos,v in cells.items():
    if v:
        t = (arrival[pos]+1)*100/steps
        svg.append(f'@keyframes eat{arrival[pos]}{{0%,{t:.3f}%{{fill:{palette[v]}}}{t+.1:.3f}%,96%{{fill:{palette[0]}}}100%{{fill:{palette[v]}}}}}')
svg.append('</style>')
for (x,y),v in cells.items():
    effect = f' style="animation:eat{arrival[x,y]} {duration}s linear infinite"' if v else ''
    svg.append(f'<rect class="day" x="{20+x*17}" y="{19+y*17}" width="14" height="14" rx="3" fill="{palette[v]}"{effect}/>')
for i,c in enumerate(palette):
    svg.append(f'<rect x="{width*17-75+i*19}" y="146" width="13" height="13" rx="3" fill="{c}"/>')
svg.append(f'<text x="20" y="157" fill="#b7c7e9" font-size="13" font-family="monospace">{first:%b %Y} — {max(days):%b %Y}</text>')
for lag in range(7,-1,-1):
    coords = [route[0]]*lag + route + [route[-1]]*(steps-len(route)-lag)
    values = ';'.join(f'{20+x*17} {19+y*17}' for x,y in coords+[route[0]])
    size = 16-lag
    svg.append(f'<g class="snake" transform="translate(-40 0)"><animateTransform attributeName="transform" type="translate" dur="{duration}s" repeatCount="indefinite" values="{values}"/>')
    svg.append(f'<rect x="{7-size/2}" y="{7-size/2}" width="{size}" height="{size}" rx="4" fill="hsl({31-lag*3},100%,{73-lag*3}%)"/>')
    if not lag:
        svg.append('<path d="M9 3v3m0 2v3" stroke="#351f3c" stroke-width="2.5"/>')
    svg.append('</g>')
Path('snake.svg').write_text('\n'.join(svg+['</svg>','']))
print(len(days), 'days,',sum(bool(v) for v in cells.values()),'active days')
