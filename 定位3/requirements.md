
# PinkLocate - Product Requirement Document (PRD)

## 1. Core Map & Real-time Tracking

### 1.1 Bottom Sheet Interaction (Draggable Panel)
*   **Three-State Logic**: The bottom panel must support three distinct height states:
    1.  **Min (Collapsed)**: Height ~160px.
        *   *Content*: Only displays the Title ("Tracking on(x)") and the "Add Tracker" button.
        *   *Behavior*: The member list is strictly hidden (`display: none` or `opacity: 0`) to prevent visual clutter.
    2.  **Half (Default)**: Height ~45% of screen.
        *   *Content*: Title + Scrollable member list (visible ~2.5 items) + "Add Tracker" button.
    3.  **Full (Expanded)**: Height ~92% of screen.
        *   *Content*: Full screen list view.
*   **Trigger Mechanisms**:
    *   **Drag**: User drags the top handle or the header area. Threshold > 30px determines state switch.
    *   **Tap**: Clicking the header (when not dragging) cycles through states: Min -> Half -> Full -> Min.
    *   **Backdrop Click**: In **Full** state, clicking the exposed top map area (blurred region) must force the sheet to collapse to **Half**.
*   **Floating Elements**:
    *   The "Phone number location" pill card must ride on top of the sheet.
    *   **Transition**: When entering **Full** state, this pill must fade out and translate up to avoid overlapping the header. It reappears in Half/Min states.

### 1.2 Map Markers & Clusters
*   **Visual Logic**:
    *   **Battery Indicator**: Must be displayed below the avatar. Color logic: <20% (Red), >20% (Green/Blue).
    *   **Status Text**:
        *   If `lastUpdate` < 5 mins: Display "Just now".
        *   If `lastUpdate` > 5 mins: Display relative time (e.g., "10 min ago").
    *   **Z-Index**: Selected user's marker must always be on top of others.

### 1.3 Map Layer Controls
*   **Layer Selection**: Supported types: Standard (Light), Dark Mode, Satellite.
*   **Persistence**: The app should remember the last selected layer across sessions.
*   **Interaction**: Opening the layer dialog does *not* obscure the entire screen; it uses a bottom-sheet modal pattern.

---

## 2. Geo-Fence (Safe/Danger Zones)

### 2.1 Zone Creation Wizard
The creation process is broken into 3 mandatory steps.

*   **Step 1: Identity**
    *   **Name**: Required. Max length 30 chars.
    *   **Type**: User must select a preset (Home, Work, School, Coffee) or Custom.
        *   *Logic*: Selection determines the default icon and color scheme of the zone on the map.
*   **Step 2: Geography**
    *   **Radius Slider**:
        *   Minimum: 50 meters (Hardware GPS limitation buffer).
        *   Maximum: 1000 meters.
        *   Step: 50 meters.
    *   **Visual Feedback**: As the slider moves, the map circle overlay must scale in real-time.
    *   **Center Point**: Defaults to current map center. User drags map to adjust.
*   **Step 3: Members & Triggers**
    *   **Member Selection**: Multi-select from existing friend list.
    *   **Triggers**:
        *   `Arrives`: Device GPS enters radius.
        *   `Leaves`: Device GPS exits radius.
        *   `Low Battery`: Device reports <15% battery while INSIDE the zone.
*   **Empty State Rule**: Users *can* create a zone without members, but it must be flagged visually (e.g., Greyed out or "Inactive" tag) in the list view.

### 2.2 Delete Protection
*   **Requirement**: Deleting a zone requires a secondary confirmation modal ("Are you sure?").

---

## 3. Device Connection & Invitation

### 3.1 Invitation Code Logic
*   **Format**: 6-character alphanumeric string (e.g., "TRK92X"). Case-insensitive input (auto-convert to Uppercase).
*   **Validity**: Codes are static per user ID (for this version).
*   **Input Validation**:
    *   Length check (must be 6 chars).
    *   Self-add check: User cannot enter their own code.

### 3.2 QR Scanning
*   **Camera Permission**: Must check permission before opening scanner.
*   **Recognition**:
    *   Successful scan automatically closes the camera, vibrates (haptic feedback), and populates the input field or auto-submits.
    *   Timeout: If no code is found in 60s, prompt user to switch to manual input.

### 3.3 Management
*   **Two-way Relationship**:
    *   **Trackers**: People I can see.
    *   **Tracking Me**: People who can see me.
*   **Revocation**: Removing a user from "Tracking Me" must immediately kill their access to the user's location data on the server side.

---

## 4. History & Route Playback

### 4.1 Data Visualization
*   **Timeline Logic**:
    *   Group data points by "Stay Points" (locations where speed < 1km/h for > 5 mins).
    *   Filter out transient GPS noise/drift points.
*   **Route Animation**:
    *   **Seek Bar**: User can drag slider to jump to specific time.
    *   **Auto-Play**: Markers move linearly between recorded points.
    *   **Map Follow**: The map camera should pan to keep the moving marker centered during playback.

---

## 5. Safety Assistant (AI Integration)

### 5.1 Context Injection
*   **Hidden Prompting**: When a user asks a question (e.g., "Is this area safe?"), the app must silently append the current viewport's central coordinates or the user's location to the LLM prompt.
    *   *Format*: `Context: User is at Lat: {x}, Lng: {y}. Query: {user_input}`.
*   **Output Formatting**:
    *   **Map Links**: If the AI returns location references (`groundingChunks`), they must be parsed into clickable pills/buttons that open Google Maps or an external browser.

---

## 6. SOS Emergency System

### 6.1 Activation Flow
1.  **Pre-activation**: User taps SOS.
2.  **Countdown**: 5-second buffer to allow cancellation (prevents false positives).
3.  **Active State**:
    *   **UI**: Full screen Red pulsing overlay.
    *   **Network**: High-frequency location upload (every 10s instead of standard interval).
    *   **Notification**: Sends "Critical Alert" push notifications to all connected trackers, bypassing Do Not Disturb (if OS permits).

---

## 7. Camera (Evidence Mode)

### 7.1 Watermarking
*   **Requirement**: Photos taken within the app must *not* be raw.
*   **Overlay Data**:
    *   Current Timestamp (Date + Time).
    *   Reverse Geocoded Address (e.g., "Central Park, NY").
    *   GPS Coordinates (Optional, small font).
*   **Implementation**: Canvas synthesis of Video Feed + Overlay Layer -> Export as PNG/JPG.

---

## 8. Number Locator (号码定位)

### 8.1 功能概述
| 项目 | 描述 |
|------|------|
| **功能名称** | Number Locator / 号码定位 |
| **功能场景** | 用户通过输入手机号码查询对方位置 |
| **前置条件** | 用户已进入 Number Locator 页面 |
| **后置流程** | 点击 Continue 后进入搜索动画 → 订阅引导 → 结果展示 |
| **目标用户** | 想要追踪亲友位置的用户 |

### 8.2 完整用户流程 (User Journey)

#### P13: 号码输入页面 (Input Screen)

##### 8.2.1 页面布局
| 元素 | 位置 | 规格 |
|------|------|------|
| Header | 顶部 | 返回按钮 + 标题 "Number Locator" + 占位 |
| 主标题 | 内容区顶部 | "Enter the phone number to see their location" |
| 输入区 | 主标题下方 | 国家选择器 + 手机号输入框 |
| Continue 按钮 | 输入区下方 | 52px 高度, 77px 圆角, 渐变色 |
| 通讯录选择 | 按钮下方 | "Select from Contacts" 文字链接 |
| 提示卡片 | 中部 | 免责声明 + 示例号码 |
| 广告位 | 底部固定 | 360×236 原生广告占位 |

##### 8.2.2 功能需求
1. **国家区号选择**
   - 默认显示 US (+1)
   - 点击展开国家选择弹窗
   - 弹窗支持搜索和字母索引
   - 显示国旗图标 + 国家代码 + 区号

2. **手机号输入**
   - 仅接受数字输入
   - 自动过滤空格和横线
   - 最大长度 15 位
   - Placeholder: "2015550123"
   - 输入框聚焦时下划线变紫色

3. **Continue 按钮状态**
   - 默认状态：禁用，灰色背景
   - 有效状态：号码长度 ≥ 6 位时启用
   - 启用样式：渐变色 #9333EA → #F06393 (左到右)

4. **从通讯录选择**
   - 点击触发系统通讯录权限请求
   - 授权后打开通讯录选择器
   - 选中后自动填充到输入框

5. **免责声明卡片**
   - 标题："Notice: You need enter full of number to be able to find the location."
   - 示例："For example: +1-2015550123"
   - 底部小字："*This content is intended for reference purpose only and its accuracy is not guaranteed."

##### 8.2.3 边界行为
| 场景 | 行为 |
|------|------|
| 号码长度 < 6 | Continue 按钮禁用，显示灰色 |
| 输入非数字字符 | 自动过滤，只允许数字 |
| 国家选择中返回 | 保持原选择不变 |
| 网络异常 | 显示 Toast 提示 "Network error, please try again" |

---

#### P14: 搜索中页面 (Searching Screen)

##### 8.2.4 页面布局
| 元素 | 位置 | 规格 |
|------|------|------|
| 返回按钮 | 左上角 | 透明背景，白色/深色图标 |
| 地图背景 | 全屏 | asset/地图1 1.png |
| 状态卡片 | 顶部偏下 | 深色圆角卡片，居中 |
| 定位标记 | 地图中央 | 脉冲动画效果 |

##### 8.2.5 功能需求
1. **状态卡片内容**
   - 显示用户输入的完整号码
   - 状态文字："Searching location" (渐变色)
   - 进度条：渐变填充动画

2. **进度动画**
   - 持续时间：2.5 秒
   - 进度从 0% 到 100%
   - 渐变色彩与按钮一致

3. **定位标记动画**
   - 中心定位图标
   - 外圈脉冲扩散效果
   - 渐变色彩

4. **状态切换**
   - 100% 后显示 "Verified location"
   - 显示绿色/渐变勾选图标
   - 1.5 秒后自动跳转到订阅页

##### 8.2.6 边界行为
| 场景 | 行为 |
|------|------|
| 用户点击返回 | 中断搜索，返回输入页 |
| 搜索超时 | 显示 "Search timeout" 提示，提供重试按钮 |
| 号码无效 | 显示 "Invalid number" 提示，返回输入页 |

---

#### P15: 订阅引导页面 (Subscription Screen)

##### 8.2.7 页面布局
| 元素 | 位置 | 规格 |
|------|------|------|
| 返回按钮 | 左上角 | 透明背景 |
| 地图背景 | 上半部分 (45%) | 带状态卡片叠加 |
| 底部面板 | 下半部分 (55%) | 白色圆角上滑面板 |
| 标题 | 面板顶部 | "Get Real-time Location of your Lover" |
| 功能列表 | 标题下方 | 3 项功能，带渐变勾选 |
| 套餐选择 | 中部 | Weekly/Monthly 卡片 |
| Continue 按钮 | 底部 | 同输入页样式 |
| 取消提示 | 最底部 | Shield 图标 + "Cancel Anytime" |

##### 8.2.8 功能需求
1. **状态卡片**
   - 显示已验证的号码
   - "Verified location" 状态
   - 渐变勾选图标

2. **功能列表**
   - Phone number location
   - Unlock 30 days of location history
   - 100% No Ads
   - 每项左侧渐变圆形勾选图标

3. **套餐选择**
   - Weekly: $2.99/week，标记 "POPULAR"
   - Monthly: $9.99/month
   - 单选模式，选中后边框变紫色
   - 默认选中 Weekly

4. **选择交互**
   - 点击卡片切换选择
   - 视觉反馈：边框高亮 + 内部 radio 填充渐变
   - 选中卡片背景变为淡紫色

##### 8.2.9 边界行为
| 场景 | 行为 |
|------|------|
| 用户点击返回 | 返回搜索页 |
| 未选择套餐 | 默认 Weekly 已选中，不会出现 |
| 支付失败 | 显示错误提示，留在当前页 |

---

#### P16: 结果展示页面 (Result Screen)

##### 8.2.10 页面布局
| 元素 | 位置 | 规格 |
|------|------|------|
| 返回按钮 | 左上角 | 白色圆形背景 |
| 地图控制 | 右上角 | 图层切换 + 定位按钮 |
| 地图背景 | 上半部分 (55%) | 带定位标记 |
| 底部面板 | 下半部分 (45%) | 白色圆角上滑面板 |
| 信息列表 | 面板顶部 | Carrier/Country/Accuracy |
| 邀请码卡片 | 中部 | 灰色背景信息卡片 |
| Share 按钮 | 底部 | 渐变色按钮 |
| 帮助链接 | 最底部 | "How to use?" |

##### 8.2.11 功能需求
1. **信息展示**
   - Carrier: Unknown (或实际运营商)
   - Country: US (根据区号)
   - Accuracy: 88% (动态或静态)
   - 每项左侧灰色图标

2. **邀请码信息**
   - 文本："Invitation code for {phoneNumber} is eu5nu5, for 100% accuracy tracking, please ask {phoneNumber} to download Phone Tracker app on his/her mobile"
   - 灰色圆角卡片背景

3. **Share 按钮**
   - 点击触发系统分享
   - 分享内容包含邀请码和下载链接

4. **How to use?**
   - 点击打开帮助弹窗或跳转帮助页
   - 显示使用说明和 FAQ

##### 8.2.12 边界行为
| 场景 | 行为 |
|------|------|
| 用户点击返回 | 返回订阅页 |
| 分享失败 | 显示 "Share failed" Toast |
| 网络异常 | 显示离线提示，允许重新加载 |

---

### 8.3 数据规则

#### 8.3.1 输入验证
| 规则 | 说明 |
|------|------|
| 最小长度 | 6 位数字 |
| 最大长度 | 15 位数字 |
| 字符过滤 | 自动去除空格、横线、括号 |
| 国家代码 | 必须选择，默认 US (+1) |

#### 8.3.2 API 交互
| 接口 | 用途 | 参数 |
|------|------|------|
| POST /api/locate/search | 提交号码查询 | country_code, phone_number |
| GET /api/locate/result | 获取查询结果 | request_id |
| POST /api/subscribe | 创建订阅 | plan_type, payment_method |

### 8.4 视觉设计规范

#### 8.4.1 色彩系统
| 用途 | 色值 | 说明 |
|------|------|------|
| 主渐变起点 | #9333EA | 紫色 |
| 主渐变终点 | #F06393 | 粉色 |
| 背景色 | #FFFFFF | 白色 |
| 卡片背景 | #F8F9FA / #F3F4F6 | 浅灰 |
| 文字主色 | #1F2937 | 深灰黑 |
| 文字次要 | #6B7280 | 中灰 |
| 禁用状态 | #E5E7EB | 浅灰 |

#### 8.4.2 组件规格
| 组件 | 规格 |
|------|------|
| 主按钮 | 52px 高, 77px 圆角, 左右渐变 |
| 卡片 | 16-24px 圆角, 浅灰背景 |
| 输入框 | 下划线样式, 聚焦时紫色 |
| 图标按钮 | 40px, 圆形 |

#### 8.4.3 字体规范
| 层级 | 大小 | 字重 |
|------|------|------|
| 页面标题 | 18px | Semibold |
| 主标题 | 20px | Bold |
| 正文 | 14-16px | Regular/Medium |
| 辅助文字 | 12px | Regular |

### 8.5 性能要求
- 页面加载时间 < 2s
- 搜索动画流畅 60fps
- 图片资源懒加载
- 支持离线缓存静态资源

### 8.6 错误处理
| 错误码 | 场景 | 用户提示 |
|--------|------|----------|
| 400 | 号码格式错误 | "Please enter a valid phone number" |
| 404 | 号码未找到 | "Location data not available for this number" |
| 429 | 请求过于频繁 | "Too many requests, please try again later" |
| 500 | 服务器错误 | "Server error, please try again" |
| 网络错误 | 无网络连接 | "No internet connection" |

---

## 9. Permissions & System Settings

### 9.1 Escalation Flow
The app must request permissions in a specific order to reduce abandonment:
1.  **Foreground Location**: Requested on first "Track" attempt.
2.  **Background Location**:
    *   *Trigger*: After Foreground is granted.
    *   *UI*: Must show a custom educational dialog explaining *why* (Geo-fence requires it) before triggering the system dialog.
3.  **Notifications**: Requested when setting up Alerts or SOS.

### 9.2 Android 13+ Logic
*   For Android 13+, explicit notification permission is required. If denied, the "Geo-Fence" feature should be visually disabled or show a warning badge.
