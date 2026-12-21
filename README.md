# Miso · A Siamese kitten for Codex

[简体中文安装指南](README.zh-CN.md)

Miso types along on a mint keyboard, tilts her head when she needs you, and holds up a little check mark when your result is ready.

| Working | Waiting for you | Ready |
| :---: | :---: | :---: |
| ![Miso typing on a mint keyboard](assets/working.gif) | ![Miso tilting her head](assets/waiting.gif) | ![Miso raising a check mark](assets/ready.gif) |

## [Download Miso for Windows & macOS ↓](https://github.com/23091003JIANG/miso-codex-pet/releases/latest/download/Miso-Codex.zip)

**Miso-Codex.zip** · 323 KB · Requires a desktop app with **Settings → Pets** and custom pets enabled. You only need the ZIP and your file manager. No terminal or extra apps required.

[Release notes](https://github.com/23091003JIANG/miso-codex-pet/releases/tag/v3.2) · [All nine animations](miso-siamese-v32/spritesheet.webp)

## Install in three steps

1. **Unzip the download.** Find the folder named `miso-siamese-v32`. Open it to check that you can see `pet.json` and `spritesheet.webp` together. Copy that whole folder.
2. **Paste it into your pets folder.** Use the instructions for your computer below.
3. **Choose Miso.** In **Settings → Pets**, click **Refresh** and select **米酥 · V3.2**. If she’s hidden, enter `/pet` in the app to show her.

| Computer | Open the destination folder |
| --- | --- |
| Windows | Press **Win + E**, paste `%USERPROFILE%\.codex\pets` into the address bar and press **Enter**. |
| Mac | In Finder, press **Shift + Command + G**, paste `~/.codex/pets` and press **Return**. |

If the folder is missing, open `%USERPROFILE%\.codex` on Windows or `~/.codex` on Mac and create a folder called `pets`. If you use a custom `CODEX_HOME`, use its `pets` folder.

**Check the final layout**

```text
pets/
└── miso-siamese-v32/
    ├── pet.json
    └── spritesheet.webp
```

<details>
<summary>Miso still missing?</summary>

- An extra folder is easy to miss. Opening `miso-siamese-v32` directly inside `pets` should show both files immediately.
- If you downloaded GitHub’s **Source code** ZIP, open it and copy only the [miso-siamese-v32](miso-siamese-v32/) folder.
- Refresh the list again. If needed, quit and reopen the desktop app. If Miso is visible but still, check your system’s reduced motion setting. See the [official Pets guide](https://learn.chatgpt.com/docs/pets).

</details>

To remove Miso, choose a different pet and delete only the `miso-siamese-v32` folder you copied.

[Build or customize Miso](source/README.md) · [MIT license](LICENSE)

An independent community project by JJYeah.