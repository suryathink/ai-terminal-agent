import { query } from "@anthropic-ai/claude-agent-sdk";
import chalk from "chalk";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";
import { handleMessage, MessageHandlerOptions } from "./message-handler.js";
import { buildModeOptions, type CliMode } from "./modes.js";

export type RunQueryOptions = {
    mode?: CliMode;
    verbose?: boolean;
}
marked.use(markedTerminal());

export async function runQuery(prompt: string, options: RunQueryOptions){
    try {
        const { mode = "agent", verbose = false } = options;
        const modeOptions = buildModeOptions(mode);

        for await (const message of query({
            prompt,
            options: modeOptions,
        })){
           handleMessage(message, { verbose: true });
        }
    } catch (error) {
        console.error(chalk.red("Error: "), error);
    }
}