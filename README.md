# Tenpai Python

GitHub Pages と GitHub Codespaces で Python をオンライン実行するための最小構成です。

## GitHub Pages

このリポジトリを `main` ブランチに push したあと、GitHub のリポジトリ画面で次を設定します。

1. `Settings` を開きます。
2. 左メニューの `Pages` を開きます。
3. `Build and deployment` の `Source` を `Deploy from a branch` にします。
4. `Branch` を `main`、フォルダを `/ (root)` にして `Save` します。

公開 URL は通常、次の形になります。

```text
https://koushien552.github.io/Tenpai/
```

## Push 手順

```bash
git branch -M main
git remote add origin https://github.com/Koushien552/Tenpai.git
git add .
git commit -m "Initial Python playground"
git push -u origin main
```

## Codespaces

GitHub のリポジトリ画面で `Code` を開き、`Codespaces` タブから `Create codespace on main` を選びます。
ブラウザ版 VS Code が開いたら、ターミナルで次を実行します。

```bash
python main.py
```

ライブラリを追加したい場合は `requirements.txt` に書き、Codespaces を作り直すか次を実行します。

```bash
pip install -r requirements.txt
```
