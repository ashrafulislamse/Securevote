from pptx import Presentation
from pptx.util import Emu

EMU_IN = 914400
prs = Presentation(r"E:\SecureVote\ai-agents-presentation\The-Evolution-of-AI-Agents.pptx")
W, H = prs.slide_width/EMU_IN, prs.slide_height/EMU_IN
print(f"canvas {W:.2f} x {H:.2f}")

def est_lines(tf, w_in):
    # rough: Segoe UI avg advance ~0.53 em; Consolas monospace 0.55 em
    total = 0.0
    for p in tf.paragraphs:
        txt = "".join(r.text for r in p.runs)
        sizes = [r.font.size.pt for r in p.runs if r.font.size]
        fs = max(sizes) if sizes else 18
        mono = any(r.font.name and "Consol" in r.font.name for r in p.runs)
        adv = (0.60 if mono else 0.53) * fs / 72.0
        n = max(1, -(-len(txt)//max(1,int(w_in/adv))) if txt else 1)
        total += n * fs * 1.28 / 72.0
    return total

issues = 0
for si, slide in enumerate(prs.slides, 1):
    boxes = []
    for sh in slide.shapes:
        if not sh.has_text_frame or not sh.text_frame.text.strip():
            continue
        x, y = sh.left/EMU_IN, sh.top/EMU_IN
        w, h = sh.width/EMU_IN, sh.height/EMU_IN
        if x < -0.01 or y < -0.01 or x+w > W+0.01 or y+h > H+0.01:
            print(f"S{si} OUT-OF-BOUNDS: '{sh.text_frame.text[:30]}' box=({x:.2f},{y:.2f},{w:.2f},{h:.2f})"); issues += 1
        est = est_lines(sh.text_frame, w)
        if est > h * 1.18 and len(sh.text_frame.text) > 2:
            print(f"S{si} OVERFLOW? est={est:.2f}in vs box h={h:.2f}in '{sh.text_frame.text[:45]!r}'"); issues += 1
        boxes.append((x, y, w, h, sh.text_frame.text[:25]))
    for i in range(len(boxes)):
        for j in range(i+1, len(boxes)):
            a, b = boxes[i], boxes[j]
            ox = min(a[0]+a[2], b[0]+b[2]) - max(a[0], b[0])
            oy = min(a[1]+a[3], b[1]+b[3]) - max(a[1], b[1])
            if ox > 0.05 and oy > 0.05:
                print(f"S{si} OVERLAP: '{a[4]}' vs '{b[4]}' ({ox:.2f}x{oy:.2f}in)"); issues += 1
print("issues:", issues)
