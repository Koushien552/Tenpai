# Tenpai Python

GitHub Pages と GitHub Codespaces で Python をオンライン実行するための最小構成です。

```text
https://koushien552.github.io/Tenpai/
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
