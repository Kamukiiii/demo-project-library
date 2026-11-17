# 项目库

本仓库集中保存可在本地运行的交互 Demo。每个 Demo 使用独立文件夹，所需资源放在该文件夹内。

| Demo | 说明 | 本地运行 |
| --- | --- | --- |
| [WakeSprint](./WakeSprint-demo/) | 防赖床闹钟交互原型 | 进入 `WakeSprint-demo` 后运行 `python -m http.server 4180`，打开 `http://localhost:4180/` |
| [定位1](./定位1/) | 原 `location1` 静态交互 Demo | 进入 `定位1` 后运行 `python -m http.server 3003 --bind 127.0.0.1`，打开 `http://127.0.0.1:3003/` |
| [定位2](./定位2/) | 原 `定位0303` 项目 | 进入 `定位2` 后运行 `npm ci`、`npm run dev`，打开 `http://localhost:3000/` |
| [定位3](./定位3/) | 原 `定位0303-副本` 项目 | 进入 `定位3` 后运行 `npm ci`、`npm run dev`，打开 `http://localhost:3000/` |
| [Android-血压](./Android-血压/) | 原 `BloodPressure_new` 交互 Demo | 进入 `Android-血压` 后运行 `npm ci`、`npm run dev`，打开 `http://localhost:3002/` |

各 Demo 的详细说明见对应文件夹中的 README。
