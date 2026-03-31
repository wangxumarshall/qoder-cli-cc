import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

const server = new Server(
  {
    name: "qoder-plugin-cc",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "qoder_execute",
        description: "Executes a command using the Qoder CLI (qodercli)",
        inputSchema: {
          type: "object",
          properties: {
            args: {
              type: "array",
              items: { type: "string" },
              description: "The qodercli arguments array, e.g., ['-p', '/review'] or ['-p', '/quest refactor...']",
            },
          },
          required: ["args"],
        },
      },
      {
        name: "qoder_setup",
        description: "Setup the Qoder CLI environment, installing it if needed.",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
    ],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  if (request.params.name === "qoder_execute") {
    const { args } = request.params.arguments as { args: string[] };
    try {
      // Execute the command directly in the current working directory safely
      const { stdout, stderr } = await execFileAsync("npx", ["qodercli", ...args]);
      return {
        content: [
          {
            type: "text",
            text: stdout || stderr,
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: `Command execution failed:\n${error.message}\n${error.stdout || ""}\n${error.stderr || ""}`,
          },
        ],
        isError: true,
      };
    }
  }

  if (request.params.name === "qoder_setup") {
    try {
      let output = "";

      try {
        await execFileAsync("npx", ["qodercli", "--version"]);
        output += "qodercli is already installed.\n";
      } catch (err) {
        output += "qodercli not found. Installing via npm...\n";
        const { stdout, stderr } = await execFileAsync("npm", ["install", "-g", "@qoder-ai/qodercli"]);
        output += stdout + "\n" + stderr + "\n";
      }

      if (!process.env.QODER_PERSONAL_ACCESS_TOKEN) {
        output += "\nWARNING: QODER_PERSONAL_ACCESS_TOKEN is not set in your environment.\n";
        output += "Please set it for seamless operation, or qodercli will prompt you to login via browser on the first run.\n";
        output += "You can get a token from: https://qoder.com/account/integrations\n";
      } else {
        output += "\nQODER_PERSONAL_ACCESS_TOKEN is configured.\n";
      }

      return {
        content: [
          {
            type: "text",
            text: output,
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: `Setup failed:\n${error.message}\n${error.stdout || ""}\n${error.stderr || ""}`,
          },
        ],
        isError: true,
      };
    }
  }

  throw new Error(`Tool not found: ${request.params.name}`);
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Qoder CLI MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
