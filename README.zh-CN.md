# 米酥 · 住在 Codex 里的暹罗猫

[English](README.md)

你工作时，米酥也会敲她的薄荷绿小键盘。需要你确认时，她会歪头等你。结果准备好了，她就眯起眼睛举起对勾牌。

| 正在工作 | 等你回应 | 结果就绪 |
| :---: | :---: | :---: |
| ![米酥敲键盘](assets/working.gif) | ![米酥歪头等你](assets/waiting.gif) | ![米酥举起对勾牌](assets/ready.gif) |

## [点这里下载米酥，Windows 和 Mac 通用 ↓](https://github.com/23091003JIANG/miso-codex-pet/releases/latest/download/Miso-Codex.zip)

**Miso-Codex.zip** 约 323 KB。请先确认桌面客户端的设置里有「智能伙伴」或「Pets」，并支持自定义伙伴。安装只需解压和复制文件夹，无需运行脚本。

[版本说明](https://github.com/23091003JIANG/miso-codex-pet/releases/tag/v3.2) · [查看九组动作图集](miso-siamese-v32/spritesheet.webp)

## 三步安装

1. **解压下载的 ZIP。** 找到 `miso-siamese-v32` 文件夹，打开就能看到 `pet.json` 和 `spritesheet.webp`。返回上一级，复制整个 `miso-siamese-v32` 文件夹。
2. **打开下表中的位置，粘贴文件夹。** Windows 和 Mac 选自己对应的一行即可。
3. **选中米酥。** 在「设置 → 迷你界面和智能伙伴」或「设置 → Pets」里，点伙伴列表右上角的刷新按钮，选择 **米酥 · V3.2**。如果桌面还没显示她，在应用里输入 `/pet` 唤醒。

| 电脑 | 打开安装位置 |
| --- | --- |
| Windows | 按 **Win + E**，把 `%USERPROFILE%\.codex\pets` 粘贴到文件资源管理器顶部的地址栏，按回车。 |
| Mac | 打开访达，按 **Shift + Command + G**，粘贴 `~/.codex/pets`，按回车。 |

如果提示找不到文件夹，Windows 先打开 `%USERPROFILE%\.codex`，Mac 先打开 `~/.codex`，在里面新建 `pets` 文件夹。自行设置过 `CODEX_HOME` 的用户请使用该目录下的 `pets`。

**粘贴后，对照这个目录检查一下**

```text
pets/
└── miso-siamese-v32/
    ├── pet.json
    └── spritesheet.webp
```

<details>
<summary>还是没看到米酥？</summary>

- 检查是否多套了一层文件夹。从 `pets` 打开 `miso-siamese-v32`，应当直接看到上面两个文件。
- 如果下载了 GitHub 自动生成的源码压缩包，解压后只复制里面的 [miso-siamese-v32](miso-siamese-v32/) 文件夹。
- 再点一次刷新，必要时完全退出并重新打开桌面客户端。如果能看到米酥但没有动画，检查系统有没有开启「减少动态效果」。详见 [官方伙伴说明](https://learn.chatgpt.com/docs/pets)。

</details>

想卸载时，先切换到其他伙伴，再删除当初复制的 `miso-siamese-v32` 文件夹。

[制作与修改](source/README.md) · [MIT 许可](LICENSE)

由 JJYeah 制作的社区项目。