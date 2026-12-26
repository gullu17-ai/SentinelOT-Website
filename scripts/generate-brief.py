"""Generate public/downloads/sentinelot-product-brief.pdf in the site's design system (see DESIGN.md).

Requires: reportlab, fonttools and brotli (pip install reportlab fonttools brotli).
Fonts come from app/fonts: the Geist variable woff2 files are instanced to static TTFs at build time,
so the brief and the website share one type source. Copy mirrors lib/content.ts; keep the two in step.
"""
import tempfile
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as RLFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'public/downloads/sentinelot-product-brief.pdf'
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

# Static instances of the site's variable fonts.
FONT_DIR = Path(tempfile.mkdtemp(prefix='sentinelot-brief-fonts-'))
for source, name, weight in [('geist-latin.woff2', 'Body', 400), ('geist-latin.woff2', 'Medium', 500),
                             ('geist-latin.woff2', 'Bold', 650), ('geist-mono-latin.woff2', 'Mono', 500)]:
    font = instantiateVariableFont(TTFont(ROOT / 'app/fonts' / source), {'wght': weight})
    font.flavor = None
    # Each instance needs its own name, or PDF viewers fold the weights into one face.
    family = 'GeistMono' if 'mono' in source else 'Geist'
    for record in font['name'].names:
        if record.nameID in (1, 4, 16): record.string = f'{family} {name}'
        elif record.nameID == 6: record.string = f'{family}-{name}'
    font.save(FONT_DIR / f'{name}.ttf')
    pdfmetrics.registerFont(RLFont(name, str(FONT_DIR / f'{name}.ttf')))

# DESIGN.md palette.
INK, INK2, MUTED = HexColor('#0b1d24'), HexColor('#3a4c52'), HexColor('#5a6a6f')
PAPER_SOFT, PAPER_SUNK = HexColor('#f6f7f6'), HexColor('#eef1ef')
LINE, LINE_STRONG = HexColor('#e2e7e5'), HexColor('#cbd4d1')
LIME, LIME_WASH, LIME_INK = HexColor('#9bbd17'), HexColor('#eef5d6'), HexColor('#4b6107')
NIGHT, NIGHT_RAISED, NIGHT_TEXT2, NIGHT_LINE = HexColor('#07181e'), HexColor('#0f262d'), HexColor('#a8bbb5'), HexColor('#23393f')
AMBER = HexColor('#c78a0c')

W, H = 595.28, 841.89
M = 44                      # page margin
CW = W - 2 * M              # content width
SITE = 'www.sentinelot.site'
DEMO_EMAIL = 'i232064@isb.nu.edu.pk'

c = canvas.Canvas(str(OUTPUT), pagesize=(W, H), pageCompression=1)
c.setTitle('SentinelOT - Product brief')
c.setAuthor('SentinelOT | FAST NUCES Islamabad')
c.setSubject('Research prototype: passive, offline-first OT/ICS monitoring')


# Helpers take a top-down y ("top") to match the page layout.
def text(x, top, value, size=10, font='Body', color=INK, tracking=0.0):
    # Character spacing is PDF text state that outlives the text object: scope it.
    c.saveState()
    t = c.beginText(x, H - top - size * .8)
    t.setFont(font, size); t.setFillColor(color); t.setCharSpace(tracking)
    t.textLine(value); c.drawText(t)
    c.restoreState()


def width(value, size, font='Body', tracking=0.0):
    return pdfmetrics.stringWidth(value, font, size) + tracking * max(len(value) - 1, 0)


def para(x, top, value, w=CW, size=9.5, color=INK2, leading=None, font='Body'):
    style = ParagraphStyle('p', fontName=font, fontSize=size, leading=leading or size * 1.5, textColor=color)
    p = Paragraph(value, style)
    _, h = p.wrap(w, H)
    p.drawOn(c, x, H - top - h)
    return h


def box(x, top, w, h, fill=None, stroke=None, radius=0, line=.7):
    if stroke: c.setStrokeColor(stroke); c.setLineWidth(line)
    if fill: c.setFillColor(fill)
    c.roundRect(x, H - top - h, w, h, radius, stroke=1 if stroke else 0, fill=1 if fill else 0)


def hline(x1, x2, top, color=LINE, w=.7):
    c.setStrokeColor(color); c.setLineWidth(w); c.line(x1, H - top, x2, H - top)


def vline(x, top1, top2, color=LINE, w=.7):
    c.setStrokeColor(color); c.setLineWidth(w); c.line(x, H - top1, x, H - top2)


def dot(x, top, r, color):
    c.setFillColor(color); c.circle(x, H - top, r, stroke=0, fill=1)


def chip(x, top, label, lab):
    w = width(label, 6.8, 'Medium') + 12
    box(x, top, w, 13, fill=LIME_WASH if lab else PAPER_SUNK, radius=6.5)
    text(x + 6, top + 3.4, label, 6.8, 'Medium', LIME_INK if lab else INK2)
    return w


def logo(x, top, scale=.082):
    c.saveState(); c.translate(x, H - top - 290 * scale); c.scale(scale, scale)
    for pts in [
        [(45, 135), (45, 225), (100, 290), (515, 290), (480, 235), (365, 235), (365, 185), (307, 185), (307, 235), (125, 235), (100, 205), (290, 205), (255, 150), (45, 150)],
        [(0, 0), (53, 57), (153, 57), (225, 128), (282, 128), (282, 0), (225, 0), (225, 70), (178, 23), (155, 0)],
    ]:
        p = c.beginPath(); p.moveTo(*pts[0])
        for v in pts[1:]: p.lineTo(*v)
        p.close(); c.setFillColor(INK); c.drawPath(p, stroke=0, fill=1)
    p = c.beginPath(); p.moveTo(42, 84)
    for v in [(185, 84), (240, 137), (389, 137), (389, 161), (220, 161), (165, 108), (65, 108)]: p.lineTo(*v)
    p.close(); c.setFillColor(LIME); c.drawPath(p, stroke=0, fill=1)
    c.setStrokeColor(LIME); c.setLineWidth(21); c.circle(419, 150, 27, stroke=1, fill=0)
    c.restoreState()


def header():
    logo(M, 34)
    text(M + 50, 38, 'Sentinel', 15, 'Bold', INK, -.35)
    text(M + 50 + width('Sentinel', 15, 'Bold', -.35), 38, 'OT', 15, 'Bold', LIME_INK, -.35)
    label = 'Product brief  ·  December 2026'
    text(W - M - width(label, 8, 'Medium'), 42, label, 8, 'Medium', MUTED)
    hline(M, W - M, 72)


def footer(number):
    hline(M, W - M, 800)
    text(M, 810, f'Research prototype  ·  FAST NUCES Islamabad  ·  {SITE}', 7, 'Body', MUTED)
    label = f'{number} / 2'
    text(W - M - width(label, 7), 810, label, 7, 'Body', MUTED)
    c.linkURL(f'https://{SITE}/', (M + 150, H - 818, M + 240, H - 808), relative=0, thickness=0)


# ---------- Page 1: the product ----------
header()
headline = ['See what’s talking to your PLCs.', 'Know why it was flagged.']
size = 30
while width(headline[0], size, 'Bold', -size * .035) > CW: size -= .5
for i, line in enumerate(headline):
    text(M, 98 + i * size * 1.08, line, size, 'Bold', INK, -size * .035)
top = 98 + 2 * size * 1.08 + 14
top += para(M, top, 'SentinelOT watches a copy of your OT traffic, maps the assets talking on it, and explains each alert '
            'with the decoded operation and the rule that matched. Your data stays on site.', w=CW * .86, size=10.5, leading=16)
top += 14
dot(M + 4, top + 5.5, 3.6, LIME)
c.setStrokeColor(LIME_WASH); c.setLineWidth(2.4); c.circle(M + 4, H - top - 5.5, 5.2, stroke=1, fill=0)
text(M + 16, top + 1.5, 'Research prototype', 8.5, 'Bold', INK)
text(M + 16 + width('Research prototype', 8.5, 'Bold'), top + 1.5, ', validated in an isolated lab. Developed at FAST NUCES Islamabad.', 8.5, 'Body', INK2)

# Console window with the real Overview capture.
win_top = top + 30
image = ImageReader(str(ROOT / 'public/media/overview-current.jpg'))
iw, ih = image.getSize()
img_h = CW * ih / iw
bar = 20
box(M, win_top, CW, bar + img_h, fill=white, stroke=LINE_STRONG, radius=7)
c.saveState()
p = c.beginPath(); p.roundRect(M, H - win_top - bar - img_h, CW, bar + img_h, 7); c.clipPath(p, stroke=0, fill=0)
c.setFillColor(PAPER_SOFT); c.rect(M, H - win_top - bar, CW, bar, stroke=0, fill=1)
c.drawImage(image, M, H - win_top - bar - img_h, width=CW, height=img_h)
c.restoreState()
box(M, win_top, CW, bar + img_h, stroke=LINE_STRONG, radius=7)
hline(M, W - M, win_top + bar, LINE)
text(M + 10, win_top + 6.6, 'sentinelot / overview', 7.5, 'Mono', INK2)
stale = 'Retained lab data'
text(W - M - 10 - width(stale, 7.5), win_top + 6.6, stale, 7.5, 'Body', MUTED)
dot(W - M - 16 - width(stale, 7.5), win_top + 10, 2.4, AMBER)
cap_top = win_top + bar + img_h + 8
text(M, cap_top, 'The running prototype, 15 December 2026. Lab devices were offline, so the counts shown are retained data marked stale.', 7.2, 'Body', MUTED)

# Protocol row.
row_top = cap_top + 24
hline(M, W - M, row_top)
text(M, row_top + 12, 'Decodes', 8.5, 'Body', MUTED)
x = M + 64
for name in ['Modbus TCP', 'Siemens S7comm', 'DNP3', 'EtherNet/IP · CIP']:
    text(x, row_top + 12, name, 8.5, 'Mono', INK, -.1)
    x += width(name, 8.5, 'Mono', -.1) + 22
hline(M, W - M, row_top + 34)

# Capabilities: two-column hairline grid.
caps = [
    ('Passive monitoring', 'Observe without getting in the way.', 'Inspect a copy of HMI and PLC communications, without becoming part of the control path.'),
    ('Asset discovery', 'Know what’s communicating.', 'Find observed endpoints, their protocols and inferred roles in one local inventory.'),
    ('Explainable detection', 'Understand why it was flagged.', 'Connect an alert to a decoded operation, a configurable rule and its supporting context.'),
    ('Offline vulnerability matching', 'Bring vulnerability context closer.', 'Match reviewed device identities against locally imported intelligence.'),
]
grid_top = row_top + 34
cell_w, cell_h = CW / 2, 64
for i, (title, benefit, summary) in enumerate(caps):
    col, row = i % 2, i // 2
    x = M + col * cell_w + (14 if col else 0)
    y = grid_top + row * cell_h + 12
    text(x, y, title, 10, 'Bold', INK, -.15)
    text(x, y + 15, benefit, 8.3, 'Medium', INK)
    para(x, y + 28, summary, w=cell_w - 18, size=7.8, leading=11.2)
    if row == 0: hline(M, W - M, grid_top + cell_h)
vline(M + cell_w, grid_top, grid_top + 2 * cell_h)
footer(1)
c.showPage()

# ---------- Page 2: how it works, scope, status, contact ----------
header()
band_top = 92
# The band's height follows its lede, so longer copy can't run into the step row.
lede_style = ParagraphStyle('band', fontName='Body', fontSize=8.8, leading=13.2)
BAND_LEDE = ('A managed-switch mirror port (SPAN), or a network TAP, a small device that copies traffic off a cable, hands SentinelOT a copy of what passes between HMI and PLC. '
             'It is not inline and does not block commands. Operator access uses a separate management connection.')
_, lede_h = Paragraph(BAND_LEDE, lede_style).wrap(CW - 44, H)
steps_top = band_top + 22 + 54 + lede_h + 18
band_h = steps_top - band_top + 96
box(M, band_top, CW, band_h, fill=NIGHT, radius=10)
pad = 22
text(M + pad, band_top + pad, 'It reads a copy.', 20, 'Bold', white, -.7)
text(M + pad, band_top + pad + 23, 'The control path never notices.', 20, 'Bold', white, -.7)
para(M + pad, band_top + pad + 54, BAND_LEDE, w=CW - 2 * pad, size=8.8, color=NIGHT_TEXT2, leading=13.2)
hline(M + pad, W - M - pad, steps_top, LIME, 1)
steps = [('Mirror', 'The switch or TAP copies industrial traffic to the sensor’s capture interface.'),
         ('Decode', 'Protocol analyzers turn packets into operations: reads, writes, restarts, sessions.'),
         ('Explain', 'Configurable rules flag changes and keep the evidence attached to the alert.')]
step_w = (CW - 2 * pad) / 3
for i, (title, body) in enumerate(steps):
    x = M + pad + i * step_w + (12 if i else 0)
    if i: vline(M + pad + i * step_w, steps_top + 12, steps_top + 84, NIGHT_LINE)
    dot(x + 8, steps_top + 22, 8, LIME)
    label = str(i + 1)
    text(x + 8 - width(label, 8, 'Bold') / 2, steps_top + 18.5, label, 8, 'Bold', INK)
    text(x, steps_top + 38, title, 10.5, 'Bold', white, -.2)
    para(x, steps_top + 54, body, w=step_w - 22, size=7.8, color=NIGHT_TEXT2, leading=11.2)

# Protocol scope table.
sec_top = band_top + band_h + 26
text(M, sec_top, 'Four industrial protocols, with defined boundaries.', 14, 'Bold', INK, -.4)
para(M, sec_top + 20, 'Tested scope depends on installed analyzers, decoded fields and configured rules. Supporting a protocol does not mean every operation is covered.',
     size=8.3, leading=12)
protocols = [
    ('Modbus TCP', 'Lab polling and controlled writes; selected public benign and fake-command captures.', 'Coverage depends on decoded functions. Not every diagnostic or programming operation has independent validation.'),
    ('Siemens S7comm', 'Lab read/write traffic; selected public control, threshold-change and write-flood captures.', 'S7comm coverage does not imply S7comm Plus support. Lifecycle and program-transfer paths need broader evidence.'),
    ('DNP3', 'Lab traffic and selected public command, restart, communication-gap and replay scenarios.', 'Enumeration and information-gathering scenarios lack reliable signals in the current logs. Product identity remains manual.'),
    ('EtherNet/IP / CIP', 'Lab traffic; selected public controller and session-exhaustion captures.', 'Coverage follows the installed analyzer and decoded services. A physical mode change may produce no network control request.'),
]
t_top = sec_top + 50
cols = [M + 12, M + 122, M + 122 + 190]
col_w = [100, 178, CW - (122 + 190) - 12]
head_h, row_h = 18, 42
table_h = head_h + row_h * len(protocols)
box(M, t_top, CW, table_h, fill=white, stroke=LINE_STRONG, radius=7)
c.saveState(); p = c.beginPath(); p.roundRect(M, H - t_top - table_h, CW, table_h, 7); c.clipPath(p, stroke=0, fill=0)
c.setFillColor(PAPER_SOFT); c.rect(M, H - t_top - head_h, CW, head_h, stroke=0, fill=1); c.restoreState()
box(M, t_top, CW, table_h, stroke=LINE_STRONG, radius=7)
for label, x in zip(['Protocol', 'Evidence scope', 'Limitations'], cols):
    text(x, t_top + 6, label, 7, 'Medium', MUTED)
for i, (name, scope, limit) in enumerate(protocols):
    y = t_top + head_h + i * row_h
    hline(M, W - M, y)
    text(cols[0], y + 9, name, 8, 'Mono', INK, -.1)
    para(cols[1], y + 8, scope, w=col_w[1], size=7.4, leading=10.4)
    para(cols[2], y + 8, limit, w=col_w[2], size=7.4, color=MUTED, leading=10.4)

# Status (left) and contact (right).
low_top = t_top + table_h + 20
# At .50 the contact intro wraps to two lines, which leaves room for three contacts above the footer.
left_w = CW * .50
text(M, low_top, 'Where SentinelOT stands', 12, 'Bold', INK, -.3)
status = [('End-to-end lab path', 'Capture, discovery, rules, matching, dashboard', True),
          ('Selected public dataset captures', 'Modbus TCP, S7comm, DNP3, EtherNet/IP paths', True),
          ('Physical SPAN / TAP capture', 'Mirror or TAP on real hardware', False),
          ('Compact sensor deployment', 'Raspberry Pi interfaces, cooling, capture performance', False),
          ('Independent field evaluation', 'Longer baselines, representative benign operation', False)]
s_top = low_top + 22
for i, (label, detail, lab) in enumerate(status):
    y = s_top + i * 27
    hline(M, M + left_w, y)
    text(M, y + 6, label, 8.2, 'Medium', INK)
    text(M, y + 17, detail, 6.9, 'Body', MUTED)
    tag = 'In the lab' if lab else 'Planned'
    chip(M + left_w - width(tag, 6.8, 'Medium') - 12, y + 7, tag, lab)
hline(M, M + left_w, s_top + 5 * 27)
text(M, s_top + 5 * 27 + 7, 'No production readiness, customer deployments or certification is claimed.', 6.9, 'Body', MUTED)

cx = M + left_w + 20
cw = W - M - cx
intro = 'A walkthrough of passive capture, asset discovery and an alert traced to the rule that matched, in our lab.'
_, intro_h = Paragraph(intro, ParagraphStyle('p', fontName='Body', fontSize=7.8, leading=11.2)).wrap(cw - 32, H)
people = [('Muhammad Abdullah', 'Project Lead & OT Security', 'i232064@isb.nu.edu.pk'),
          ('Usman Khan', 'Platform & Dashboard Development', 'i232069@isb.nu.edu.pk'),
          ('Momin Amin', 'Industrial Lab & Integration', 'i232081@isb.nu.edu.pk')]
# Each contact row: a rule, then name, role and email; the email's descenders end 34 below the rule.
rows_top, row_h = 36 + intro_h + 8, 36
# The box matches the status column, growing only when the contacts need more room.
c_h = max(s_top + 5 * 27 + 16 - low_top, rows_top + (len(people) - 1) * row_h + 34 + 12)
assert low_top + c_h <= 790, 'contact box runs into the footer'
box(cx, low_top, cw, c_h, fill=NIGHT, radius=10)
text(cx + 16, low_top + 16, 'Request a demo', 13, 'Bold', white, -.3)
para(cx + 16, low_top + 36, intro, w=cw - 32, size=7.8, color=NIGHT_TEXT2, leading=11.2)
for i, (name, role, email) in enumerate(people):
    y = low_top + rows_top + i * row_h + 5
    hline(cx + 16, cx + cw - 16, y - 5, NIGHT_LINE)
    text(cx + 16, y, name, 8.5, 'Bold', white)
    text(cx + 16, y + 11, role, 6.9, 'Body', NIGHT_TEXT2)
    text(cx + 16, y + 21, email, 7.5, 'Mono', LIME)
    c.linkURL('mailto:' + email + ('?subject=SentinelOT%20demo%20request' if email == DEMO_EMAIL else ''),
              (cx + 16, H - y - 30, cx + cw - 16, H - y - 20), relative=0, thickness=0)
footer(2)
c.save()
print(OUTPUT)
