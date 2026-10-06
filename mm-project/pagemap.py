# Map each Contents entry to its printed page number (PDF page - 1, since the cover is unnumbered).
import json, re, subprocess, sys
pdf, js = sys.argv[1], sys.argv[2]
src = open(js, encoding="utf8").read()
toc = re.findall(r'\["([^"]+)", (?:0|1)\]', src.split("const TOC = [")[1].split("];")[0])
n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout).group(1))
pages = [subprocess.run(["pdftotext", "-f", str(i), "-l", str(i), "-layout", pdf, "-"], capture_output=True, text=True).stdout for i in range(1, n + 1)]
norm = lambda t: re.sub(r"\s+", " ", t).strip()
out = {}
for t in toc:
    for i, p in enumerate(pages):
        if i < 2: continue  # skip cover + contents
        if any(norm(line) == norm(t) for line in p.splitlines()):
            out[t] = i  # pdf page i+1 -> printed page i
            break
json.dump(out, sys.stdout, ensure_ascii=False, indent=1)
