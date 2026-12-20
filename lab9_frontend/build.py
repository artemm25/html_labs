"""Проверка ресурсов и подготовка статического каталога публикации."""
import os, shutil, re
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

os.chdir(Path(__file__).parent)
local = "http://127.0.0.1:8000"
url = (os.getenv("SITE_URL") or os.getenv("URL") or local).rstrip("/")
if url != local and (not url.startswith("https://") or not urlsplit(url).netloc):
    raise ValueError("Для публикации нужен абсолютный адрес HTTPS")
if os.getenv("GITHUB_ACTIONS") and url == local:
    raise ValueError("GitHub Pages не вернул адрес")
target = Path("dist")
target.mkdir(exist_ok=True)
names = "index about friends hobbies group sps".split()
for page in names:
    f = Path(page + ".html")
    html = f.read_text(encoding="utf-8")
    for path in re.findall(r'(?:src|href|srcset)="([^"]+)"', html):
        if not path.startswith("#") and not Path(path.split("#")[0]).is_file():
            raise FileNotFoundError(path)
    for name in names:
        assert 'href="' + name + '.html"' in html
    shutil.copy(f, target)
    print("OK", f)
for path in ["images", "fonts"]:
    shutil.copytree(path, target/path, dirs_exist_ok=True)
for path in ["style.css", "script.js"]:
    shutil.copy(path, target)
for file in ["robots.txt", "sitemap.xml"]:
    data = Path(file).read_text(encoding="utf-8").replace(local, url)
    (target/file).write_text(data, encoding="utf-8")
links = [x.text for x in ET.parse(target/"sitemap.xml").iterfind(".//{*}loc")]
assert links == [url + "/" + s + ".html" for s in names]
print("OK sitemap.xml, robots.txt", url)
