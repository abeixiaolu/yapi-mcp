# YApi MCP Server

[![English](https://img.shields.io/badge/lang-English-blue.svg)](./README.md)
[![中文](https://img.shields.io/badge/语言-中文-red.svg)](./README.ZH.md)

A MCP (Model Context Protocol) server for accessing YApi interface documentation.

## Features

- 📝 Get interface details by ID
- 🔗 Support YApi URL auto-parsing

## Claude Desktop Configuration

```json
{
  "mcpServers": {
    "yapi": {
      "command": "npx",
      "args": ["-y", "yapi-mcp-server@latest"],
      "env": {
        "YAPI_BASE_URL": "http://your-yapi-server.com",
        "YAPI_TOKEN": "your-yapi-token"
      }
    }
  }
}
```

## Environment Variables

- `YAPI_BASE_URL`: Your YApi server URL
- `YAPI_TOKEN`: YApi access token

### How to Get Token

Login to YApi → Profile Settings → Copy Token

## Usage

### Direct URL

```
Please get the information for this interface: http://localhost:40001/project/11/interface/api/23
```

### Tool Name

```
Please use yapi-get-interface tool to get details for interface ID 789
```

## License

MIT
