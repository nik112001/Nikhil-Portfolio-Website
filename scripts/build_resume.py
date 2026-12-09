import sys, re
from xml.sax.saxutils import escape
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.colors import black
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, KeepTogether

src, out = sys.argv[1], sys.argv[2]
lines = [l.rstrip() for l in open(src, encoding="utf-8")]
# drop agent note
lines = [l for l in lines if not l.startswith("NOTE FOR AGENT")]
lines = [l for l in lines if l.strip()]

name = lines[0]
email = lines[1].split("-", 1)[1].strip()
body = lines[2:]

F, FB = "Helvetica", "Helvetica-Bold"
S = dict(
    name=ParagraphStyle("name", fontName=FB, fontSize=18, leading=22, alignment=TA_CENTER, textColor=black),
    contact=ParagraphStyle("contact", fontName=F, fontSize=10, leading=13, alignment=TA_CENTER, textColor=black),
    h=ParagraphStyle("h", fontName=FB, fontSize=11, leading=14, spaceBefore=9, spaceAfter=1, textColor=black),
    p=ParagraphStyle("p", fontName=F, fontSize=9.8, leading=12.6, textColor=black),
    job=ParagraphStyle("job", fontName=FB, fontSize=10, leading=13, spaceBefore=6, textColor=black),
    stack=ParagraphStyle("stack", fontName="Helvetica-Oblique", fontSize=9.3, leading=12, spaceAfter=1, textColor=black),
    b=ParagraphStyle("b", fontName=F, fontSize=9.8, leading=12.6, leftIndent=12, bulletIndent=2, spaceAfter=1, textColor=black),
)

story = [Paragraph(escape(name), S["name"]), Paragraph(escape(email), S["contact"]), Spacer(1, 4)]
section = None
pending = []

def flush():
    global pending
    if pending:
        story.append(KeepTogether(pending) if len(pending) <= 3 else pending[0])
        if len(pending) > 3:
            story.extend(pending[1:])
    pending = []

for l in body:
    if re.fullmatch(r"[A-Z][A-Z &/]+", l):
        flush()
        section = l
        story.append(Paragraph(escape(l.title() if False else l), S["h"]))
        story.append(HRFlowable(width="100%", thickness=0.6, color=black, spaceBefore=1, spaceAfter=3))
        continue
    if l.startswith("- "):
        text = escape(l[2:])
        if ":" in l[2:] and section == "TECHNICAL SKILLS":
            k, v = l[2:].split(":", 1)
            text = f"<b>{escape(k)}:</b>{escape(v)}"
        pending.append(Paragraph(text, S["b"], bulletText="•"))
        continue
    if l.startswith("Tech Stack:"):
        k, v = l.split(":", 1)
        pending.append(Paragraph(f"Tech stack:{escape(v)}", S["stack"]))
        continue
    if section in ("WORK EXPERIENCE",) and " — " in l:
        flush()
        role_co, dates = l.rsplit(" — ", 1)
        pending.append(Paragraph(f"{escape(role_co)}<font name='{F}'> | {escape(dates)}</font>", S["job"]))
        continue
    if section == "PERSONAL PROJECTS":
        flush()
        pending.append(Paragraph(escape(l), S["job"]))
        continue
    if section == "EDUCATION" and " — " in l:
        school, rest = l.split(" — ", 1)
        story.append(Paragraph(f"<b>{escape(school)}</b>, {escape(rest)}", S["p"]))
        continue
    story.append(Paragraph(escape(l), S["p"]))
flush()

doc = SimpleDocTemplate(out, pagesize=letter, leftMargin=0.6*inch, rightMargin=0.6*inch,
                        topMargin=0.5*inch, bottomMargin=0.5*inch,
                        title=f"{name} - Resume", author=name, subject="Resume")
doc.build(story)
