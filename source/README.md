# Building Miso

[Install the finished pet](../README.md) · [中文安装](../README.zh-CN.md)

The six PNG sheets here are the original AI-assisted artwork. The build script selects the poses, aligns them, adds the keyboard and telescoping sign, and packs nine animation rows into a transparent 1536 × 1872 WebP. See the [Codex atlas layout](https://github.com/openai/skills/blob/main/skills/.curated/hatch-pet/references/codex-pet-contract.md) and [frame timing](https://github.com/openai/skills/blob/main/skills/.curated/hatch-pet/references/animation-rows.md).

## Rebuild on Windows

Use Node.js 24, Python with Pillow available as `python`, and FFmpeg with libwebp. Run these commands **inside this directory**.

```sh
node assemble.cjs
node previews.cjs
```

If FFmpeg is outside PATH, pass its full executable path in quotes as the first argument to each script. The preview script reads the generated `anim.json`.

Check the generated `check.png` for alignment, clipping and paw placement. The build also decodes the WebP and compares all RGBA pixels against the atlas. The three generated GIFs correspond to working, waiting and ready.

The build writes to `source/miso-siamese-v32/`. The [installable copy](../miso-siamese-v32/) and [README previews](../assets/) stay unchanged until you copy the new outputs there. Package only the installable folder in `Miso-Codex.zip`.

## 中文

普通用户只需要首页的安装包。修改动画时，在本目录运行上面的两条命令。先查看 `check.png`，确认各姿势和爪子落点，再将生成的伙伴文件夹和三张 GIF 分别更新到仓库根目录和 `assets/`。安装 ZIP 里只放 `miso-siamese-v32` 文件夹。
