from pathlib import Path
import math
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont
from moviepy.editor import VideoFileClip, VideoClip, concatenate_videoclips


ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path(r"C:\Users\Krishidev Ghosh\Downloads\TraceConnect-Product-Journey-traceability-2026-12-30 (1).mp4")
OUTPUT = ROOT / "TraceConnect_Berhampur_Patta_Documentary.mp4"
W, H, FPS = 1920, 1080, 24
GREEN = (5, 35, 27)
EMERALD = (23, 111, 77)
IVORY = (247, 243, 230)
GOLD = (207, 170, 94)


def font(size, bold=False, serif=False):
    choices = []
    if serif:
        choices += [r"C:\Windows\Fonts\georgiab.ttf" if bold else r"C:\Windows\Fonts\georgia.ttf"]
    choices += [r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf"]
    for p in choices:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def fit_text(draw, xy, text, fnt, fill, anchor=None, stroke_width=0, stroke_fill=(0, 0, 0, 0)):
    draw.text(xy, text, font=fnt, fill=fill, anchor=anchor, stroke_width=stroke_width, stroke_fill=stroke_fill)


def logo(draw, x, y, scale=1.0, alpha=255):
    c = (GOLD[0], GOLD[1], GOLD[2], alpha)
    white = (IVORY[0], IVORY[1], IVORY[2], alpha)
    pts = [(x, y + 19*scale), (x + 18*scale, y), (x + 36*scale, y + 19*scale), (x + 54*scale, y)]
    draw.line(pts, fill=c, width=max(2, round(2*scale)))
    for px, py in pts:
        r = 4*scale
        draw.ellipse((px-r, py-r, px+r, py+r), fill=c)
    fit_text(draw, (x + 72*scale, y + 9*scale), "TRACECONNECT", font(round(27*scale), True), white, anchor="lm")


def intro_frame(t):
    xx, yy = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
    dx, dy = (xx-W*0.52)/(W*0.68), (yy-H*0.45)/(H*0.8)
    glow = np.maximum(0, 1-np.sqrt(dx*dx+dy*dy))*7
    im = Image.fromarray(np.stack((np.full((H,W), 3, dtype=np.uint8),
                                   np.clip(24+16*yy/H+glow, 0,255).astype(np.uint8),
                                   np.clip(20+9*yy/H+glow, 0,255).astype(np.uint8)), axis=2), "RGB").convert("RGBA")
    d = ImageDraw.Draw(im, "RGBA")
    # abstract cartographic grid, with no unverified boundary depiction
    for x in range(150, 1810, 72):
        d.line((x, 160, x, 850), fill=(231, 221, 185, 13), width=1)
    for y in range(190, 850, 58):
        d.line((120, y, 1800, y), fill=(231, 221, 185, 11), width=1)
    # soft, connected origin path
    points = [(440, 640), (650, 520), (850, 570), (1080, 405), (1280, 480), (1460, 360)]
    d.line(points[:max(2, min(len(points), int(t*1.25)+2))], fill=(71, 191, 133, 110), width=3)
    pulse = (math.sin(t*3)+1)/2
    for i, (x, y) in enumerate(points):
        r = 5 + 2*pulse if i == min(3, int(t*1.25)) else 4
        d.ellipse((x-r-9, y-r-9, x+r+9, y+r+9), outline=(207,170,94,45), width=1)
        d.ellipse((x-r, y-r, x+r, y+r), fill=(207,170,94,220))
    # composition and refined title reveal
    logo(d, 155, 130, 1.0)
    d.line((155, 205, 1765, 205), fill=(207,170,94,90), width=1)
    fit_text(d, (155, 310), "A JOURNEY OF CRAFT", font(22, True), (207,170,94,245))
    fit_text(d, (155, 390), "Berhampur Patta", font(70, True, True), (247,243,230,255))
    fit_text(d, (158, 475), "Handloom textile  ·  Ganjam, Odisha", font(30), (227,231,218,235))
    # route label anchored to the supplied place only
    d.rounded_rectangle((155, 555, 580, 615), radius=25, fill=(7,53,40,220), outline=(207,170,94,120), width=1)
    d.ellipse((180, 578, 194, 592), fill=(207,170,94,255))
    fit_text(d, (212, 585), "ORIGIN  /  GANJAM, ODISHA", font(17, True), (247,243,230,245), anchor="lm")
    fit_text(d, (155, 790), "Every Product Has a Journey. We Make It Traceable.", font(25), (247,243,230,240))
    # subtle closing vignette at head and foot
    d.rectangle((0, 0, W, 24), fill=(207,170,94,35))
    return np.asarray(im.convert("RGB"))


def outro_frame(t, hero):
    base = Image.fromarray(hero).convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
    # cinematic contrast with a left-side forest-green veil for legible typography
    base = ImageEnhance.Contrast(base).enhance(1.08)
    base = ImageEnhance.Color(base).enhance(1.10)
    overlay = Image.new("RGBA", (W, H), (0,0,0,0))
    pix = overlay.load()
    for x in range(W):
        a = int(205 * max(0, 1 - x/(W*0.91)))
        for y in range(H):
            pix[x, y] = (3, 29, 22, a)
    base = Image.alpha_composite(base.convert("RGBA"), overlay)
    d = ImageDraw.Draw(base, "RGBA")
    logo(d, 145, 135, 0.95)
    d.line((145, 205, 1040, 205), fill=(207,170,94,110), width=1)
    fit_text(d, (145, 330), "FROM ORIGIN TO DESTINATION.", font(24, True), (207,170,94,255))
    fit_text(d, (145, 395), "Every Step Accounted For.", font(48, True, True), (247,243,230,255))
    fit_text(d, (145, 490), "Berhampur Patta  ·  Ganjam, Odisha", font(23), (232,232,219,245))
    # connected line and location marker; no QR or verification claim
    d.line((150, 590, 655, 590), fill=(207,170,94,175), width=2)
    for x in (150, 402, 655):
        d.ellipse((x-6, 584, x+6, 596), fill=(207,170,94,255))
    fit_text(d, (145, 690), "TRACECONNECT  –  Complete Transparency.", font(22, True), (247,243,230,255))
    fit_text(d, (145, 730), "Trusted Traceability.", font(22, True), (247,243,230,255))
    fade = min(1.0, max(0.0, t/0.65), max(0.0, (4.2-t)/1.0))
    if fade < 1:
        black = Image.new("RGBA", (W,H), (0,0,0,int((1-fade)*255)))
        base = Image.alpha_composite(base, black)
    return np.asarray(base.convert("RGB"))


def main_frame(frame):
    # The supplied export places its actual 16:9 film inside a pale green template.
    # Crop to the visible film area so the documentary fills the widescreen frame.
    im = Image.fromarray(frame[66:656, 115:1165]).convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
    im = ImageEnhance.Contrast(im).enhance(1.045)
    im = ImageEnhance.Color(im).enhance(1.075)
    im = ImageEnhance.Brightness(im).enhance(1.015)
    d = ImageDraw.Draw(im, "RGBA")
    # slim, understated identity strap over the source footage
    d.rounded_rectangle((72, 54, 620, 114), radius=24, fill=(4,32,25,190), outline=(207,170,94,100), width=1)
    d.ellipse((94, 78, 106, 90), fill=(207,170,94,255))
    fit_text(d, (124, 84), "BERHAMPUR PATTA  ·  GANJAM, ODISHA", font(17, True), (247,243,230,250), anchor="lm")
    # gold hairline keeps image framed without concealing process detail
    d.line((72, H-58, W-72, H-58), fill=(207,170,94,105), width=1)
    return np.asarray(im)


def make_ambient(path, duration):
    # Quiet, original sustained pad for a documentary bed. No vocals or recognizable melody.
    sr = 44100
    n = int(sr*duration)
    t = np.arange(n, dtype=np.float64)/sr
    notes = [73.42, 110.0, 146.83, 220.0, 293.66]
    audio = np.zeros(n, dtype=np.float64)
    for i, freq in enumerate(notes):
        phase = (i*0.83)
        swell = 0.55 + 0.18*np.sin(2*np.pi*(0.035 + i*0.004)*t + phase)
        audio += (0.11/(i+1)) * swell * np.sin(2*np.pi*freq*t + phase)
        audio += (0.025/(i+1)) * swell * np.sin(2*np.pi*freq*2*t + phase*0.5)
    # add very low filtered-like noise texture without prominent artifacts
    rng = np.random.default_rng(420)
    noise = rng.normal(0, 1, n)
    audio += noise * 0.0015
    fade = int(min(sr*1.5, n//4))
    audio[:fade] *= np.linspace(0,1,fade)
    audio[-fade:] *= np.linspace(1,0,fade)
    peak = np.max(np.abs(audio)) or 1
    audio = np.clip(audio/peak*0.42, -1, 1)
    stereo = np.stack((audio, np.roll(audio, 190)), axis=1)
    pcm = (stereo*32767).astype("<i2")
    import wave
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())


def main():
    if not SOURCE.exists():
        raise FileNotFoundError(SOURCE)
    src = VideoFileClip(str(SOURCE))
    # Select a clear loom frame for the closing product image, without suggesting a certification state.
    hero = src.get_frame(min(max(20.0, src.duration*0.72), src.duration-0.2))[66:656, 115:1165]
    intro = VideoClip(make_frame=intro_frame, duration=5.2).set_fps(FPS)
    # Skip the source export's generic multi-industry opener; begin on its actual weaving footage.
    mainclip = src.subclip(6.5, src.duration).set_fps(FPS).fl_image(main_frame).crossfadein(0.65)
    outro = VideoClip(make_frame=lambda t: outro_frame(t, hero), duration=4.2).set_fps(FPS).crossfadein(0.65)
    # restrained dissolves bind all three sections into one film
    body = concatenate_videoclips([intro, mainclip, outro], method="compose", padding=-0.65)
    body = body.set_fps(FPS)
    soundtrack = ROOT / "traceconnect_ambient_pad.wav"
    make_ambient(soundtrack, body.duration)
    from moviepy.editor import AudioFileClip
    audio = AudioFileClip(str(soundtrack)).volumex(0.28)
    body = body.set_audio(audio)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    body.write_videofile(str(OUTPUT), fps=FPS, codec="libx264", audio_codec="aac", bitrate="9000k", audio_bitrate="192k", preset="medium", threads=4, ffmpeg_params=["-pix_fmt", "yuv420p", "-movflags", "+faststart"])
    src.close(); body.close(); audio.close()
    print(f"OUTPUT={OUTPUT}")
    print(f"DURATION={body.duration:.2f}")


if __name__ == "__main__":
    main()
