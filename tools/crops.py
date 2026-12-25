"""把連續格裁切放大拼成一張：python3 -I tools/crops.py 輸出 欄數 x0 y0 x1 y1 格寬 圖…"""
import sys
from PIL import Image
out, cols, x0, y0, x1, y1, cw, *files = sys.argv[1:]; cols, x0, y0, x1, y1, cw = map(int, (cols, x0, y0, x1, y1, cw)); ch = round(cw * (y1 - y0) / (x1 - x0)); rows = -(-len(files) // cols); c = Image.new('RGB', (cols * cw, rows * ch))
for i, f in enumerate(files): c.paste(Image.open(f).crop((x0, y0, x1, y1)).resize((cw, ch), Image.LANCZOS), ((i % cols) * cw, (i // cols) * ch))
c.save(out, quality=88)
