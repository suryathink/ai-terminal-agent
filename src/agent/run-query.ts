import { query } from "@anthropic-ai/claude-agent-sdk";
import chalk from "chalk";
import { marked } from "marked";
import { markedTerminal } from "marked-terminal";
import { handleMessage, MessageHandlerOptions } from "./message-handler.js";
// import { buildModeOptions, type CliMode } from "./modes.js";

// export type RunQueryOptions = {
//     mode?: CliMode;
//     verbose?: boolean;
// }
marked.use(markedTerminal());

export async function runQuery(prompt: string, p0: { verbose: boolean | undefined; }){
    try {
        for await (const message of query({
            prompt,
            options: {
                model:"claude-haiku-4-5",
                maxTurns:15,
                allowedTools:['Read','Glob','Grep'],
                permissionMode:"acceptEdits",
            },
        })){
           handleMessage(message, { verbose: true });
        //    if (message.type === "result" && message.subtype === "success") {
        //         console.log(chalk.green.bold("\nFinal Result:"));
        //         console.log(marked.parse(message.result));
        //     }
        }
    } catch (error) {
        console.error(chalk.red("Error: "), error);
    }
}