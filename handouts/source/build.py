"""Build the Wilson article and lab worksheet (student + key) in Classroom Print Style.
python3 build.py OUTDIR   (reads bundle.css and lab.json next to this file)
"""
import json, pathlib, sys
HERE = pathlib.Path(__file__).parent
OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/wl/hd')
CSS = (HERE / 'bundle.css').read_text()
LAB = json.loads((HERE / 'lab.json').read_text())
ST = {s['id']: s for s in LAB['stations']}

PAGE_CSS = r"""
@page{size:letter;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff}
body{-webkit-print-color-adjust:exact;print-color-adjust:exact;font-family:Archivo,Arial,sans-serif;color:#111}
.sheet{width:8.5in;height:11in;padding:.5in .55in .42in;display:flex;flex-direction:column;overflow:hidden;page-break-after:always;position:relative}
.sheet:last-child{page-break-after:auto}
.grow{flex:1;display:flex;flex-direction:column;min-height:0}
.cp-hh .title{font-size:33px}
.cp-hh .sub{font-size:12px;letter-spacing:.24em;text-transform:uppercase}
.nameline{display:flex;gap:19px;font-size:13.3px;font-weight:700;margin:4px 0 8px}
.nameline span{flex:1;border-bottom:1.5px solid #111;padding-bottom:2px}
.dir{background:#efefef;border-top:2px solid #111;padding:6px 11px;font-size:11.4px;line-height:1.4}
.dir b{font-weight:800}
.dir ol{margin:2px 0 0;padding-left:18px}
.eqb{display:flex;align-items:center;gap:12px;border:3px solid #111;padding:6px 10px;margin-bottom:6px}
.eqb .t{background:#111;color:#fff;font-weight:900;font-size:9.5px;letter-spacing:.18em;padding:4px 7px;white-space:nowrap}
.eqb .q{font-weight:800;font-size:15px}
.cp-pp{font-size:11.5px;line-height:1.35;margin-bottom:4px}
.cp-pp b{font-weight:800}
.cp-pq{font-size:12px;line-height:1.3;padding:5px 12px;margin:1px 0 6px 33px}
.cp-pq .w{font-size:9.2px;letter-spacing:.08em;margin-top:3px}
.art{display:grid;grid-template-columns:1fr 2.05in;gap:14px;margin-top:8px}
.side{border:2.5px solid #111;padding:7px 9px;align-self:start}
.side h4{margin:0 0 1px;font-size:10px;font-weight:900;letter-spacing:.16em;text-transform:uppercase}
.side .s{font-size:9.6px;color:#444;margin-bottom:6px}
.bar{margin-bottom:4px}
.bar .n{font-size:10.4px;font-weight:800;display:flex;justify-content:space-between}
.bar .n small{font-weight:600;font-size:9px;color:#444}
.bar .tr{height:11px;border:1.5px solid #111;margin-top:2px}
.bar .tr i{display:block;height:100%;background:#111}
.bar.h .tr i{background:repeating-linear-gradient(45deg,#111 0,#111 1.5px,#fff 1.5px,#fff 4px)}
.side .ev{font-size:9.6px;line-height:1.3;border-top:1.5px solid #111;padding-top:5px;margin-top:2px}
table.lw{width:100%;border-collapse:collapse;margin:2px 0 8px;font-size:10.4px}
table.lw th{background:#111;color:#fff;font-weight:900;font-size:9.4px;letter-spacing:.12em;text-transform:uppercase;text-align:left;padding:3px 6px;border:1.5px solid #111}
table.lw td{border:1.5px solid #111;padding:3px 6px;vertical-align:top;line-height:1.28}
table.lw td.y{font-weight:900;width:.48in}
table.lw td.l{font-weight:800;width:2.05in;white-space:nowrap}
table.lw td.s{width:.85in;font-weight:700}
.src{font-size:7.6px;line-height:1.3;color:#333;margin-top:auto;padding-top:3px}
.ftr{display:flex;justify-content:space-between;border-top:1px solid #bdbdbd;padding-top:5px;margin-top:7px;font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#555}
.ftr b{color:#111}
.qq{margin-top:4px}
.qq p{margin:0 0 2px;font-size:11.6px;line-height:1.35}
.qq p b{font-weight:900}
.wl{height:var(--h,52px);background:repeating-linear-gradient(180deg,transparent 0,transparent 25px,#8a8a8a 25px,#8a8a8a 26px);position:relative}
/* worksheet */
.tab{display:flex;align-items:stretch;margin-top:9px}
.tab .n{background:#111;color:#fff;font-weight:900;font-size:18px;width:.42in;display:flex;align-items:center;justify-content:center}
.tab .t{background:#111;color:#fff;font-weight:900;letter-spacing:.14em;font-size:11.5px;text-transform:uppercase;padding:5px 10px 4px;border-left:1.5px solid #fff}
.tab .t small{font-weight:700;letter-spacing:.04em;text-transform:none;font-size:10.5px;margin-left:6px}
.box{border:2.5px solid #111;padding:3px 10px 4px;display:flex;flex-direction:column}
.row{display:grid;grid-template-columns:1.15in 1fr;gap:8px;padding:3px 0;border-bottom:1px solid #bdbdbd}
.row:last-child{border-bottom:none}
.row .k{font-size:9.6px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;line-height:1.2;padding-top:2px}
.row .k small{display:block;letter-spacing:0;text-transform:none;font-weight:600;font-size:9.4px;color:#444;margin-top:1px}
.row .v p{margin:0 0 1px;font-size:11.3px;line-height:1.32}
.row .v p b{font-weight:800}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:2px 14px}
.opts span{display:flex;align-items:center;gap:6px;font-size:10.8px;line-height:1.2}
.opts span i{font-style:normal;flex:none;width:17px;height:17px;border:1.8px solid #111;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:9.5px}
.fin{font-size:11.6px;line-height:1.3}
.fin b{font-weight:900}
.blank{display:inline-block;border-bottom:1.5px solid #111;min-width:2.1in;height:14px;vertical-align:-3px}
.lab{font-weight:800;font-size:10px;letter-spacing:.16em;text-transform:uppercase;display:flex;align-items:center;gap:8px;margin:8px 0 3px}
.lab:after{content:"";flex:1;height:1.5px;background:#111}
table.ev{width:100%;border-collapse:collapse;table-layout:fixed}
table.ev th{background:#111;color:#fff;font-size:9.6px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;padding:4px 7px;text-align:left;border:1.5px solid #111}
table.ev td{border:1.5px solid #111;height:.46in;font-size:10px;padding:3px 7px;vertical-align:top}
table.ev td.rl{width:1.1in;background:#f2f2f2;font-weight:900;font-size:9.6px;letter-spacing:.1em;text-transform:uppercase}
.eq{background:#efefef;border-top:2px solid #111;padding:6px 10px;font-size:11.6px;font-weight:700;margin:4px 0}
.eq i{font-weight:900;font-style:normal}
/* key */
.key{color:#d0021b;font-family:'Courier Prime',monospace;font-weight:700;font-size:11px;line-height:1.25}
.wl .key{position:absolute;left:4px;top:5px;right:4px;line-height:26px;font-size:11.2px}
i.pick{border-color:#d0021b !important;box-shadow:0 0 0 2px #d0021b}
"""

TC = '''<div class="cp-tc" style="position:absolute;right:0;top:8px"><svg viewBox="0 0 100 100" role="img" aria-label="Teacher credit"><defs><path id="tcArc" d="M 14,50 A 36,36 0 0 1 86,50"/></defs><circle cx="50" cy="50" r="47.5" fill="none" stroke="#111" stroke-width="3.6"/><text font-family="Archivo, Arial, sans-serif" font-weight="800" font-size="10" letter-spacing="1.1" fill="#555"><textPath href="#tcArc" startOffset="50%" text-anchor="middle">TEACHER CREDIT</textPath></text></svg></div>'''
KICK = 'Progressivism &middot; Wilson&rsquo;s America Today'
NAME = '<div class="nameline"><span>Name</span><span style="flex:.35">Period</span></div>'

def header(title, sub, key=False):
    kt = '<span class="keytag">ANSWER KEY</span>' if key else ''
    return f'<div class="cp-topbar"></div><div class="cp-hh" style="padding-right:100px"><div><div class="kick">{KICK}</div><div class="title">{title}</div><div><span class="sub">{sub}</span>{kt}</div></div>{TC}</div>'

def ftr(name, n, tot, turn=False):
    return f'<div class="ftr"><span><b>{name}</b> &nbsp;|&nbsp; Progressivism</span><span>Page {n} of {tot}{" &middot; Turn over" if turn else ""}</span></div>'

def pp(n, t): return f'<p class="cp-pp"><span class="num">{n}</span>{t}</p>'
def pq(q, w): return f'<div class="cp-pq">&ldquo;{q}&rdquo;<div class="w">{w}</div></div>'
def doc(title, pages): return f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>{title}</title><style>{CSS}{PAGE_CSS}</style></head><body>{"".join(pages)}</body></html>'

# ---------------------------------------------------------------- article
def bar(name, party, pct, ev, hatch=False):
    return f'<div class="bar{" h" if hatch else ""}"><div class="n"><span>{name}</span><span>{pct}%</span></div><div class="n"><small>{party}</small><small>{ev} electoral votes</small></div><div class="tr"><i style="width:{pct/50*100:.1f}%"></i></div></div>'

ART = [
 'Woodrow Wilson was born in Virginia in 1856, just before the Civil War. He grew up in Georgia and South Carolina, in a South that had fought to keep slavery. He became a professor who studied how governments work, and in 1902 he became president of Princeton University. In 1910 New Jersey elected him governor. There he passed reforms that took power away from <b>party bosses</b>, the leaders who ran politics through favors and deals.',
 'In 1912 four men ran for president. The Republican Party split in two. President William Howard Taft ran again, but former president Theodore Roosevelt left the party and ran for a new <b>Progressive Party</b>, nicknamed the Bull Moose Party. Eugene Debs ran for the Socialist Party. With the Republican vote divided, Wilson, a Democrat, won. He got only about 42 percent of the votes, but he carried 40 of the 48 states.',
 'All four candidates said big business had too much power. They disagreed about the cure. Roosevelt called his plan the <b>New Nationalism</b>: accept giant companies, and let a strong government watch over them. Wilson called his plan the <b>New Freedom</b>. He wanted to break up <b>monopolies</b>, which are companies so big they have no real competition, so small businesses and farmers could have a fair chance.',
 'Wilson moved fast. Democrats controlled both houses of Congress, and in his first two years he signed five major laws. Each one still shapes the economy you live in today. In the lab, you will visit each one.',
 'Wilson&rsquo;s progress did not reach everyone. In April 1913, his cabinet agreed to a plan to separate Black and white federal workers. By the end of the year, Black clerks in several departments worked behind screens, ate in separate lunchrooms, and used separate restrooms. Some were moved to lower jobs. Federal job applications began to require a photograph.',
 'Black Americans fought back. In November 1914, newspaper editor William Monroe Trotter led a group to the White House to protest. Wilson defended the policy, and the meeting ended in an angry argument.',
 'So was Wilson a great reformer? Historians still argue. His laws made big business, banks, and taxes answer to the public. His government also pushed Black workers out of good jobs, and for most of his time in office he opposed a national right for women to vote. As you play, keep one question in mind: <b>Progress for whom?</b>',
]
LAWS = [
 ('1913', 'Underwood Tariff', 'Cut taxes on imported goods from about 40% to about 26%.', 'Imports'),
 ('1913', 'Income tax (16th Amendment)', 'Taxed incomes over $3,000. About 3 in 100 Americans paid it.', 'PayDay'),
 ('1913', 'Federal Reserve Act', 'Created a central bank system that can lend to banks in a panic.', 'MyBank'),
 ('1914', 'Federal Trade Commission Act', 'Created an agency to stop unfair business practices.', 'ShopNow'),
 ('1914', 'Clayton Antitrust Act', 'Named unfair business practices and said a worker&rsquo;s labor &ldquo;is not a commodity.&rdquo;', 'WorkerHub'),
]

def article():
    side = f'''<div class="side"><h4>The Election of 1912</h4><div class="s">Share of the popular vote</div>
{bar('Wilson','Democrat',41.8,435)}{bar('Roosevelt','Progressive',27.4,88,True)}{bar('Taft','Republican',23.2,8,True)}{bar('Debs','Socialist',6.0,0,True)}
<div class="ev"><b>Electoral votes:</b> Wilson won 435 of 531. Roosevelt and Taft together got more votes than Wilson, but split them.</div></div>'''
    table = '<table class="lw"><tr><th>Year</th><th>Law</th><th>What it did</th><th>Station</th></tr>' + ''.join(
        f'<tr><td class="y">{y}</td><td class="l">{l}</td><td>{w}</td><td class="s">{s}</td></tr>' for y, l, w, s in LAWS) + '</table>'
    page = f'''<div class="sheet">{header('Woodrow Wilson&rsquo;s America', 'Background Reading')}{NAME}
<div class="dir"><b>Directions:</b> Read before the lab. <b>Underline</b> ONE change Wilson made that still touches your life today. <b>Circle</b> ONE group of people his progress left out.</div>
<div class="grow"><div class="art"><div>{pp(1,ART[0])}{pp(2,ART[1])}{pp(3,ART[2])}</div>{side}</div>
{pq('Our duty is to cleanse, to reconsider, to restore, to correct the evil without impairing the good', 'Woodrow Wilson, First Inaugural Address, March 4, 1913')}
{pp(4,ART[3])}{table}
{pp(5,ART[4])}{pp(6,ART[5])}
{pq('Segregation is not humiliating, but a benefit, and ought to be so regarded by you gentlemen.', 'Wilson to Trotter&rsquo;s group, November 12, 1914, as printed in <i>The Crisis</i>')}
{pp(7,ART[6])}
<div class="qq"><p><b>Before you play:</b> Name ONE way Wilson made the economy fairer and ONE group his progress left out.</p><div class="wl" style="--h:52px"></div></div>
<div class="src"><b>Sources:</b> Written for this lesson from the Miller Center, the American Presidency Project (1912 results), Federal Reserve History, the Equal Justice Initiative, and PBS <i>American Experience</i>. Quotes: First Inaugural Address (Avalon Project, Yale Law School); <i>The Crisis</i>, January 1915, pp. 119 to 120.</div></div>
{ftr('Woodrow Wilson&rsquo;s America', 1, 1)}</div>'''
    return doc('Woodrow Wilsons America', [page])

# ---------------------------------------------------------------- worksheet
CARDQ = {
 'shopnow': ('Cards 3 and 4', 'What were patent medicines? Why didn&rsquo;t the 1906 law stop their wild promises?',
             'Bottled &ldquo;cures&rdquo; (often alcohol, opium, morphine) sold with fake testimonials. The 1906 law covered labels, not advertising.'),
 'payday': ('Cards 2 and 5', 'Before 1913, how did the government pay its bills? How many Americans owed the 1913 income tax?',
            'Tariffs on imports plus taxes on alcohol and tobacco, hidden in prices. About 3 in 100 Americans.'),
 'mybank': ('Cards 3 and 5', 'Who stopped the Panic of 1907? What could a bank do once the Federal Reserve existed?',
            'Private banker J.P. Morgan. A sound bank short on cash could borrow in an emergency.'),
 'workerhub': ('Cards 3 and 5', 'How did courts use the Sherman Act against unions? What did the Clayton Act promise workers?',
               'Ruled boycotts illegal (Danbury Hatters) and issued injunctions. Labor &ldquo;is not a commodity&rdquo;; limits on injunctions.'),
 'imports': ('Cards 3 and 5', 'Who really paid the tariff? What replaced the money when Wilson cut it?',
             'The shopper at the counter, through higher prices. The income tax, in the same law.'),
}
LET = 'ABCD'

def opts(lst):
    return '<div class="opts">' + ''.join(f'<span><i>{LET[i]}</i>{o}</span>' for i, o in enumerate(lst)) + '</div>'

def station(s, key):
    q = CARDQ[s['id']]
    who = s['gov']['who']
    line = s['gov']['line'].replace('{gov}', '<span class="blank"></span>')
    ans = f'<div class="key">{q[2]}</div>' if key else ''
    keyline = '<div class="key">Any choice. Look for a reason tied to the meters or a fact from the cards.</div>' if key else ''
    return f'''<div class="tab"><div class="n">{s['n']}</div><div class="t">{s['name']}<small>{s['reform']}</small></div></div>
<div class="box">
<div class="row"><div class="k">In 1913<small>{q[0]}</small></div><div class="v"><p>{q[1]}</p>{ans if key else '<div class="wl" style="--h:52px"></div>'}</div></div>
<div class="row"><div class="k">As myself<small>Circle what you chose.</small></div><div class="v"><p><b>{s['d1']['q']}</b></p>{opts([o['t'] for o in s['d1']['options']])}</div></div>
<div class="row"><div class="k">As {who}<small>Circle what you chose.</small></div><div class="v">{opts([o['t'] for o in s['gov']['options']])}</div></div>
<div class="row"><div class="k">Finish the line<small>From the case file.</small></div><div class="v"><p class="fin">{line} <b>{s['gov']['ask']}</b></p>{keyline}<div class="wl" style="--h:52px"></div></div></div>
</div>'''

def worksheet(key=False):
    tot = 3
    NM = 'Wilson&rsquo;s America Today &middot; Lab Worksheet' + (' &middot; Key' if key else '')
    S = [ST[i] for i in ('shopnow', 'payday', 'mybank', 'workerhub', 'imports')]
    lo = ST['leftout']
    p1 = f'''<div class="sheet">{header('Wilson&rsquo;s America Today', 'Lab Worksheet', key)}{NAME}
<div class="eqb"><span class="t">COMPELLING QUESTION</span><span class="q">Progress for whom?</span></div>
<div class="dir"><b>Directions:</b> Fill this in as you play. You do not type anything in the lab.<ol><li>Play the stations in order. Read every card. Each card lights up an object in the 1913 room.</li><li>Answer the <b>In 1913</b> question from the cards it names.</li><li><b>Circle</b> the letter of what you chose, first as yourself on the phone, then as the government.</li><li>The case file ends with a sentence to finish. Finish it here in your own words.</li></ol></div>
<div class="grow">{station(S[0], key)}{station(S[1], key)}</div>{ftr(NM, 1, tot, True)}</div>'''
    p2 = f'''<div class="sheet">{NAME}<div class="grow">{station(S[2], key)}{station(S[3], key)}{station(S[4], key)}</div>{ftr(NM, 2, tot, True)}</div>'''
    starts = lo['starts']
    k = (lambda t: f'<div class="key">{t}</div>') if key else (lambda t: '')
    formk = k('Photograph of applicant. It let hiring officials see an applicant&rsquo;s race before anyone met them. The rule lasted until 1940.')
    p3 = f'''<div class="sheet">{NAME}<div class="grow">
<div class="tab"><div class="n">6</div><div class="t">{lo['name']}<small>{lo['reform']}</small></div></div>
<div class="box">
<div class="row"><div class="k">The 1913 form<small>Step 1</small></div><div class="v"><p>Which line on the 1913 job application was new, and why did it matter?</p>{formk if key else '<div class="wl" style="--h:52px"></div>'}</div></div>
<div class="row"><div class="k">In 1913<small>Cards 2 and 3</small></div><div class="v"><p>Segregation was &ldquo;more than a seat.&rdquo; Name TWO ways it hurt Black federal workers.</p>{k('Screens, separate rooms, lunchrooms and restrooms; moved to lower jobs or to divisions about to close; lost promotions.') if key else '<div class="wl" style="--h:52px"></div>'}</div></div>
<div class="row"><div class="k">People fought back<small>Card 5</small></div><div class="v"><p>Who confronted Wilson, and what reason did Wilson give for the policy?</p>{k('William Monroe Trotter (with the NAACP protests). Wilson said it would reduce &ldquo;friction.&rdquo;') if key else '<div class="wl" style="--h:26px"></div>'}</div></div>
</div>
<div class="lab">Step 2 &middot; Your museum label</div>
<p class="fin" style="margin:0 0 4px">The lab builds a museum label for Wilson from your picks. Circle the starting line you chose.</p>
{opts(starts + ['I chose a different line in the lab.'])}
<table class="ev" style="margin-top:7px"><tr><th style="width:1.1in"></th><th style="width:1.5in">Station</th><th>What I chose as the government, and how it supports my label</th></tr>
<tr><td class="rl">Evidence 1</td><td></td><td></td></tr><tr><td class="rl">Evidence 2</td><td></td><td></td></tr><tr><td class="rl">Fact from the 1913 office</td><td colspan="2"></td></tr></table>
<div class="lab">Explain your label</div>
<div class="qq" style="margin-top:0"><p>Why does your starting line fit Wilson? Use your two pieces of evidence and your fact.</p><div class="wl" style="--h:104px"></div></div>
<div class="lab">Answer the compelling question</div>
<div class="eqb" style="margin:2px 0 4px"><span class="t">COMPELLING QUESTION</span><span class="q">Progress for whom?</span></div>
<div class="eq">Use TWO key terms from the lab, such as <i>income tax, tariff, Federal Reserve, FTC, Clayton Act, union, monopoly, segregation</i>. Underline them.</div>
<div class="wl" style="flex:1;--h:auto;min-height:78px"></div>
</div>{ftr(NM, 3, tot)}</div>'''
    return doc('Wilsons America Today Lab Worksheet' + (' Key' if key else ''), [p1, p2, p3])

OUT.mkdir(parents=True, exist_ok=True)
(OUT / 'article.html').write_text(article())
(OUT / 'worksheet.html').write_text(worksheet())
(OUT / 'worksheet_key.html').write_text(worksheet(True))
print('ok')
