import { Tool } from "@modelcontextprotocol/sdk/types.js";

export interface YApiMCPTools {
  "yapi-get-interface": Tool;
}

export interface YApiMCPSearchArgs {
  query: string;
  type: "all" | "project" | "interface" | "category";
  projectId?: number;
}
