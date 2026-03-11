# Obsidian Vocab

Pot-App 生词本插件，将翻译结果以 Flashcard 格式追加到 Obsidian 的 Markdown 文件中，兼容 [Obsidian Spaced Repetition](https://github.com/st3v3nmw/obsidian-spaced-repetition) 插件。

**无需安装 Obsidian 端插件**，直接在 Pot-App 插件设置中填写文件路径即可。

## 功能

- 在 Pot-App 设置中直接配置目标文件路径，开箱即用
- 翻译结果以 Flashcard 格式保存，兼容 Obsidian Spaced Repetition
- 支持 Windows / macOS / Linux

## 输出格式

```markdown
apple
?
n. 苹果

```

兼容 [Obsidian Spaced Repetition](https://github.com/st3v3nmw/obsidian-spaced-repetition) 插件，可直接用于间隔重复复习。

## 安装

1. 下载 [Release](https://github.com/MaolinSun32/pot-app-obsidian-vocab/releases) 中的 `.potext` 文件
2. 打开 Pot-App 设置 → 服务设置 → 生词本
3. 点击「添加外部插件」，导入 `.potext` 文件

## 配置

1. 在 Pot-App 中打开本插件的设置
2. 在「Obsidian 文件绝对路径」中填入目标 Markdown 文件的完整路径

   > 在 Windows 文件资源管理器中找到文件，点击地址栏复制路径，再补上文件名即可。
   >
   > 示例：`D:\Vault-4\Notes\English-flashcards.md`

3. 点击「保存」

目标文件需提前创建，插件只负责追加内容，不会自动新建文件。

## 使用

1. 完成上述配置
2. 在 Pot-App 中将本插件设为默认生词本
3. 翻译单词后点击收藏按钮，单词和翻译自动追加到指定文件

## 许可证

GPL-3.0
