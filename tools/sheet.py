# 拼總表：python3 -I tools/sheet.py 輸出.jpg 每張寬 欄數 圖...
import sys, os
from PIL import Image, ImageDraw
out, tw, cols, files = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4:]
ims = [Image.open(f).convert('RGB') for f in files]; th = max(int(tw * i.height / i.width) for i in ims); rows = -(-len(ims) // cols)
S = Image.new('RGB', (cols * (tw + 4), rows * (th + 4)), (30, 30, 30)); d = ImageDraw.Draw(S)
for k, (i, f) in enumerate(zip(ims, files)):
    x, y = (k % cols) * (tw + 4), (k // cols) * (th + 4); S.paste(i.resize((tw, int(tw * i.height / i.width)), Image.LANCZOS), (x, y)); d.text((x + 6, y + 4), os.path.basename(f)[:-4], fill=(255, 255, 255), stroke_width=2, stroke_fill=(0, 0, 0))
q = 86
while True:
    S.save(out, quality=q)
    if os.path.getsize(out) < 490000 or q < 40: break
    q -= 6
print(out, S.size, os.path.getsize(out) // 1024, 'KB')
