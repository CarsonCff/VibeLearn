# -*- coding: utf-8 -*-
"""把开源字体裁成课件要用的字。
用法：python tools/yuwen_font.py <霞鹜文楷GB.ttf> <andika-latin.woff2> <andika-latin-ext.woff2>
会扫描 assets/yuwen/*.js 里的汉字，新增一册后重跑一次即可。两种字体都是 OFL 许可，允许这样裁剪给网页用。
"""
import glob, os, sys
from fontTools import subset
from fontTools.ttLib import TTFont

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "yuwen")
text = "".join(open(f, encoding="utf-8").read() for f in glob.glob(DIR + "/*.js") if "strokes" not in f)
han = {c for c in text if "\u3000" <= c <= "\u9fff" or c in "“”‘’…·—□◯，。！？：；（）→←↔" or "\uff00" <= c <= "\uffef"}
latin = set("abcdefghijklmnopqrstuvwxyzüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ")


def cut(src, chars, out):
    f = TTFont(src)
    o = subset.Options(flavor="woff2", layout_features=["*"], name_IDs=["*"])
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f)
    f.flavor = "woff2"; f.save(os.path.join(DIR, out))
    print(out, len(chars), os.path.getsize(os.path.join(DIR, out)))


cut(sys.argv[1], han, "kai.woff2")
cut(sys.argv[2], latin, "pinyin.woff2")
cut(sys.argv[3], latin, "pinyin-ext.woff2")
