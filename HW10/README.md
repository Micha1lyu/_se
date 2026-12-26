# HW10｜Studyflow 公開套件

Studyflow 是繁體中文學習任務管理網站，支援任務搜尋、到期日和完成進度。這份作業將 HW9 部署到 Cloudflare Workers 的網站打包，並發布到 JSR。[查看 `@micha1lyu/studyflow@1.0.0`](https://jsr.io/@micha1lyu/studyflow@1.0.0)

## 執行 JSR 版 Studyflow

安裝 Deno 後，在 PowerShell 執行：

```powershell
deno run --allow-net=127.0.0.1 jsr:@micha1lyu/studyflow@1.0.0
```

用瀏覽器開啟 `http://127.0.0.1:8787/`。若 Deno 2.9 提示版本發布未滿 24 小時，可在本次指令加上 `--min-dep-age=0`。[Deno 最低依賴發布時間文件](https://docs.deno.com/runtime/packages/supply_chain/#minimum-dependency-age)

## 用 Node.js 在本機執行

在 `HW10` 目錄開啟 PowerShell，使用 Node.js 22 以上版本執行：

```powershell
npm.cmd --prefix .\node test
npm.cmd --prefix .\node start
```

預設網址為 `http://127.0.0.1:8787/`。在 PowerShell 按 `Ctrl+C` 可停止伺服器。
