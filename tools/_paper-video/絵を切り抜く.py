"""Codex の絵を動画用に整える。マゼンタの背景を透明にして、WebP で 絵/ に置く。
使い方：~/envs/python/bin/python -I -B 絵を切り抜く.py 元のフォルダ…"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).parent / '絵'
SCENES = {'B1_shop': 'shop', 'B2_lab': 'lab', 'C1_hai_key_visual': 'hai_key', 'C2_icmi_key_visual': 'icmi_key',
          'E1_departure': 'end_dep', 'E2_unilateral': 'end_uni', 'E3_coordinated': 'end_coord'}
CUTS = {'A2_person_stand_left': 'stand', 'A3_person_wave_left': 'wave', 'A4_person_walk_right_1': 'walk1', 'A5_person_walk_right_2': 'walk2',
        'A6_person_walk_right_wave_1': 'walkwave1', 'A7_person_walk_right_wave_2': 'walkwave2', 'A8_person_bow_left': 'bow', 'A9_person_lookback': 'lookback',
        'A12_customer_b': 'customer_b', 'A13_customer_c': 'customer_c', 'A10_robot_idle': 'robot', 'A11_robot_wave': 'robot_wave', 'C3_annotators': 'annotators',
        'D1_words': 'words', 'D2_voice': 'voice', 'D3_video': 'video', 'D4_sheet': 'sheet', 'D5_clock': 'clock', 'D6_hands': 'bubbles'}


def key(im):
    c = np.asarray(im.convert('RGB')).astype(float)
    back = np.median(np.concatenate([c[:12].reshape(-1, 3), c[-12:].reshape(-1, 3)]), axis=0)
    k = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]
    full = min(back[0], back[2]) - back[1]
    a = 1 - np.clip((k - 26) / (full - 60), 0, 1)
    a[a < .04] = 0
    f = np.where(a[..., None] > 0, (c - (1 - a[..., None]) * back) / np.maximum(a[..., None], .04), 0)
    f = np.clip(f, 0, 255)
    f[..., 1] = np.minimum(255, np.maximum(f[..., 1] * 1.012, np.minimum(f[..., 0], f[..., 2])))   # 絵の中に混ざった赤紫を消す
    edge = (a > 0) & (a < 1)                       # ふちに残る赤紫を消す
    f[edge, 0] = np.minimum(f[edge, 0], f[edge, 1] + 45)
    f[edge, 2] = np.minimum(f[edge, 2], f[edge, 1] + 45)
    return Image.fromarray(np.dstack([f, a * 255]).round().astype('uint8'), 'RGBA')


def main():
    files = {p.stem: p for d in sys.argv[1:] for p in Path(d).glob('*.png')}
    OUT.mkdir(exist_ok=True)
    for src, name in SCENES.items():
        if src in files:
            Image.open(files[src]).convert('RGB').save(OUT / f'{name}.webp', quality=90, method=6)
    cut = {name: key(Image.open(files[src])) for src, name in CUTS.items() if src in files}
    boxes = {n: im.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox() for n, im in cut.items()}
    groups = [[n for n in cut if n in {'stand', 'wave', 'walk1', 'walk2', 'walkwave1', 'walkwave2', 'bow', 'lookback', 'customer_b', 'customer_c'}], [n for n in cut if n.startswith('robot')]]
    for g in groups:                                # 同じ人物は、足もとと大きさがずれないように同じ枠で切る
        half = max(max(cut[n].width / 2 - boxes[n][0], boxes[n][2] - cut[n].width / 2) for n in g)
        for n in g:
            b, w = boxes[n], cut[n].width
            top = min(boxes[m][1] for m in g)
            foot = b[3]
            boxes[n] = (int(w / 2 - half - 6), foot - (max(boxes[m][3] for m in g) - top) - 6, int(w / 2 + half + 6), foot)
    for n, im in cut.items():
        im.crop(boxes[n]).save(OUT / f'{n}.webp', quality=92, method=6)
        print(n, im.crop(boxes[n]).size)


main()
