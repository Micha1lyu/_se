# HW10｜Studyflow 公開套件

三個套件的版本皆為 `1.0.0`。Node.js 套件沿用 HW9 部署到 Cloudflare Workers 的 Studyflow 網站。Python 套件計算任務進度和到期統計，Rust 套件依任務優先程度和建立時間排序。

| 資料夾 | 套件名稱 | 發布狀態 |
| --- | --- | --- |
| `python/` | `studyflow-task-stats` | PyPI 待授權 |
| `node/` | `@micha1lyu/studyflow` | [JSR 已發布 1.0.0](https://jsr.io/@micha1lyu/studyflow@1.0.0) |
| `rust/` | `studyflow-task-priority` | crates.io 待授權 |

## 執行 JSR 版 Studyflow

安裝 Deno 後，執行 `deno run --allow-net=127.0.0.1 jsr:@micha1lyu/studyflow@1.0.0`，再用瀏覽器開啟 `http://127.0.0.1:8787/`。

Deno 2.9 預設會等待新版本發布滿 24 小時。要立即試用這個指定版本，可以只在本次指令加上 `--min-dep-age=0`。[Deno 最低依賴發布時間文件](https://docs.deno.com/runtime/packages/supply_chain/#minimum-dependency-age)

```powershell
deno run --min-dep-age=0 --allow-net=127.0.0.1 jsr:@micha1lyu/studyflow@1.0.0
```

## 本機體驗

在 `HW10` 目錄打開 PowerShell。已封裝的檔案位於 `dist/`，可以在公開上架前使用。

```powershell
python -m pip install .\dist\studyflow_task_stats-1.0.0-py3-none-any.whl
python -m unittest discover -s .\python\tests -v

npm.cmd --prefix .\node test
npm.cmd --prefix .\node start
# 在瀏覽器開啟 http://127.0.0.1:8787/，按 Ctrl+C 停止。

cargo test --manifest-path .\rust\Cargo.toml
```

各套件資料夾的 `README.md` 有 API 範例和安裝方式。

## 公開發布

PyPI 使用 [API token](https://pypi.org/manage/account/)。首次建立專案時，請在本機的安全提示輸入可建立專案的 token，使用者名稱填 `__token__`。npm 可以透過瀏覽器完成登入和兩階段驗證。crates.io 使用含 `publish-new` 權限的 [API token](https://crates.io/settings/tokens)。

在 `HW10` 目錄執行對應的指令：

```powershell
# PyPI
python -m pip install twine
python -m twine check .\dist\studyflow_task_stats-1.0.0.tar.gz .\dist\studyflow_task_stats-1.0.0-py3-none-any.whl
python -m twine upload --username __token__ .\dist\studyflow_task_stats-1.0.0.tar.gz .\dist\studyflow_task_stats-1.0.0-py3-none-any.whl

# npm
npm.cmd login --auth-type=web --browser=false
npm.cmd publish .\dist\hw10-studyflow-1.0.0.tgz --access public --browser=false

# crates.io
cargo login
cargo publish --manifest-path .\rust\Cargo.toml --locked --allow-dirty
```

執行 npm 登入指令後，把 `Login at:` 下方的完整網址貼到瀏覽器並授權，讓 PowerShell 保持開啟。若發布時再顯示授權連結，也用瀏覽器開啟。

### 發布 JSR 的後續版本

npm 登入頁出現存取限制後，Studyflow 1.0.0 已改發布到 JSR。發布後續版本時，先更新 `node/deno.json` 的版本號碼，再執行以下指令並在瀏覽器授權。

```powershell
Set-Location .\node
deno publish --dry-run --allow-dirty
deno publish --allow-dirty
```

本機可以用 `deno run --allow-net=127.0.0.1 .\deno.ts` 預覽網站。

## 確認上架

上架後，可以用這些指令確認套件庫已收錄 `1.0.0`：

```powershell
python -m pip index versions studyflow-task-stats
npm.cmd view hw10-studyflow@1.0.0 version
cargo info studyflow-task-priority@1.0.0
```
