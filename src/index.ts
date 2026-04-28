import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import * as z from 'zod/v4';

const server = new McpServer({
  name: 'agent-emulator',
  version: '1.0.0',
});

server.registerTool(
  'echo',
  {
    description: 'Returns the same text you send (minimal example tool).',
    inputSchema: {
      message: z.string().describe('Text to echo back'),
    },
  },
  async ({ message }) => ({
    content: [{ type: 'text', text: message }],
  }),
);

const transport = new StdioServerTransport();
await server.connect(transport);