# YApi MCP Server

一个用于访问 YApi 文档数据的 MCP (Model Context Protocol) 服务器。

## 功能特性

- 📝 查看接口详细信息

## 安装

1. 克隆或下载此项目
2. 安装依赖：

```bash
npm install
```

3. 构建项目：

```bash
npm run build
```

## 配置

### 环境变量配置

1. 复制环境配置文件：

```bash
cp .env.example .env
```

2. 编辑 `.env` 文件，配置你的 YApi 服务器信息：

```env
# YApi 服务器配置
YAPI_BASE_URL=http://your-yapi-server.com

# 认证配置 - 必须使用 Token（仅支持此方式）
YAPI_TOKEN=your-yapi-token
```

### 获取 YApi Token

1. 登录你的 YApi 服务器
2. 点击右上角头像 → 个人设置
3. 找到 "Token" 部分
4. 点击 "生成 Token" 或复制现有 Token
5. 将 Token 填入 `.env` 文件的 `YAPI_TOKEN` 字段

## 运行

开发模式：

```bash
npm run dev
```

生产模式：

```bash
npm start
```

使用启动脚本（推荐）：

```bash
npm run mcp
```

## 在 Claude Desktop 中使用

### 配置方式一：使用启动脚本（推荐）

```json
{
  "mcpServers": {
    "yapi": {
      "command": "/Users/abei/Documents/workspace/yapi-mcp/start-mcp-server.sh",
      "env": {
        "YAPI_BASE_URL": "http://your-yapi-server.com",
        "YAPI_TOKEN": "your-yapi-token"
      }
    }
  }
}
```

### 配置方式二：直接使用 Node.js

```json
{
  "mcpServers": {
    "yapi": {
      "command": "node",
      "args": ["/Users/abei/Documents/workspace/yapi-mcp/dist/index.js"],
      "env": {
        "YAPI_BASE_URL": "http://your-yapi-server.com",
        "YAPI_TOKEN": "your-yapi-token"
      }
    }
  }
}
```

### 配置方式三：使用 npm 脚本

```json
{
  "mcpServers": {
    "yapi": {
      "command": "npm",
      "args": ["run", "start"],
      "cwd": "/Users/abi/Documents/workspace/yapi-mcp",
      "env": {
        "YAPI_BASE_URL": "http://your-yapi-server.com",
        "YAPI_TOKEN": "your-yapi-token"
      }
    }
  }
}
```

### 配置文件位置

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`

## MCP 工具

此 MCP 服务器提供以下工具：

### `yapi-list-projects`

获取所有 YApi 项目列表。

**参数：** 无

**使用示例：**

```
请使用 yapi-list-projects 工具获取所有项目列表
```

### `yapi-get-project`

根据项目 ID 获取项目详情。

**参数：**

- `projectId` (number, 必需): 项目 ID

**使用示例：**

```
请使用 yapi-get-project 工具获取项目ID为123的详情
```

### `yapi-list-interfaces`

获取项目下的接口列表。

**参数：**

- `projectId` (number, 必需): 项目 ID
- `categoryId` (number, 可选): 分类 ID
- `limit` (number, 可选): 返回数量限制，默认 100
- `page` (number, 可选): 页码，默认 1

**使用示例：**

```
请使用 yapi-list-interfaces 工具获取项目ID为123下的接口列表
```

### `yapi-get-interface`

根据接口 ID 获取接口详情。

**参数：**

- `interfaceId` (number, 必需): 接口 ID

**使用示例：**

```
请使用 yapi-get-interface 工具获取接口ID为789的详情
```

### `yapi-list-categories`

获取项目下的分类列表。

**参数：**

- `projectId` (number, 必需): 项目 ID

**使用示例：**

```
请使用 yapi-list-categories 工具获取项目ID为123下的分类列表
```

### `yapi-search`

在 YApi 中搜索项目、接口或分类。

**参数：**

- `query` (string, 必需): 搜索关键词
- `type` (string, 可选): 搜索类型，可选值: "all", "project", "interface", "category"，默认 "all"
- `projectId` (number, 可选): 限制搜索范围到指定项目

**使用示例：**

```
请使用 yapi-search 工具搜索包含"登录"的接口
```

## 正确的使用方式

### 问题诊断

如果你的工具调用没有被触发，请检查：

1. **明确指定工具名称**：必须使用工具的完整名称
2. **提供正确的参数格式**：按照工具定义提供参数
3. **确保 MCP 服务器正常运行**

### 完整使用流程示例

```
用户: 请帮我获取YApi中项目ID为11的登录接口信息

助手: 我来帮你获取接口信息。
[调用 yapi-get-interface 工具，参数: { "interfaceId": 11 }]

用户: 请生成对应的TypeScript类型定义

助手: 基于接口信息，为你生成TypeScript类型：
[生成完整的类型定义]
```

## 故障排除

### 认证问题

**问题：请登录 / Token 无效**

如果看到 "请登录" 错误，说明 Token 认证失败：

#### 方案一：检查 Token 格式

1. 登录 YApi → 个人设置 → 生成/复制 Token
2. Token 应该是 64 位字符长度的字符串
3. 确保没有多余的空格或换行符

#### 方案二：验证 Token 有效性

1. 登录 YApi：http://localhost:40001
2. 点击右上角头像 → 个人设置
3. 在 Token 部分重新生成 Token
4. 确保复制完整的 64 位 Token

#### 方案三：常见 YApi 默认 Token 位置

- 登录后访问：http://localhost:40001/user/profile
- 在页面底部找到 "Token" 部分
- 点击 "生成 Token" 按钮

### 工具调用问题

**问题：工具没有被调用**

1. **检查 MCP 配置**：确保配置文件路径正确
2. **验证服务器状态**：重启 Claude Desktop
3. **测试基本功能**：`请使用 yapi-list-projects 工具获取项目列表`

### 路径问题

**问题：找不到文件或路径不存在**

使用启动脚本避免路径问题：

```bash
chmod +x start-mcp-server.sh
npm run mcp
```

### 网络连接问题

验证 YApi 服务器可访问：

```bash
curl http://your-yapi-server.com/api/user/status
```

## 开发

项目结构：

```
src/
├── index.ts           # MCP 服务器主文件
├── types/
│   ├── yapi.ts       # YApi 类型定义
│   └── mcp.ts        # MCP 相关类型
├── services/
│   └── yapiClient.ts # YApi API 客户端
└── tools/
    └── yapiTools.ts  # MCP 工具实现
```

### 构建

```bash
npm run build
```

### 开发模式

```bash
npm run dev
```

## TypeScript 类型生成

当你获取接口信息后，系统会自动生成对应的 TypeScript 类型定义：

```typescript
// 示例：登录接口类型
export interface LoginRequest {
  /** 用户名 - 必填 */
  username: string;
  /** 密码 - 必填 */
  password: string;
}

export interface LoginResponse {
  /** 操作是否成功 */
  success: boolean;
}
```

## 许可证

MIT License
