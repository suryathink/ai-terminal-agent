import chalk from "chalk";
import { Command } from "commander";
import { printBanner } from "./ui/banner.js";
import { requireApiKey } from "./config/env.js";
import { parseCliMode } from "./agent/modes.js";
import { startChat } from "./commands/chat.js";
import { wakeUp } from "./commands/wake-up.js";
const { runQuery } = await import("./agent/run-query.js");

export function createCli() {
  const program = new Command()
    .name("ai-terminal-cli")
    .description("Learn the Claude Agent SDK through a Cursor-like CLI")
    .version("0.1.0");

  program
    .command("hello")
    .description("Print a greeting")
    .action(() => {
      console.log("Hello World");
    });

  program
    .command("banner")
    .description("Show the welcome banner")
    .action(() => {
      printBanner();
    });

  program
    .command("doctor")
    .description("Check environment is ready")
    .action(async () => {
      const { execa } = await import("execa");
      const { stdout } = await execa("node", ["-v"]);
      if (Number(stdout.slice(1)) < 18) {
        throw new Error("Node.js version 18 or higher is required");
      }
      // 2. Check Anthropic API key is set
      const apiKey = requireApiKey();
      if (!apiKey) {
        throw new Error("ANTHROPIC_API_KEY is not set");
      }
      console.log(chalk.green("✅ Node.js is >= 18"));
      console.log(chalk.green("✅ Anthropic API key is set"));
    });

  program
    .command("talk")
    .description("Send one shot prompt to the agent")
    .argument("<prompt>", "The prompt to send to the agent")
    .option("-v, --verbose", "Show verbose output")
    .action(async (prompt: string, opts: { verbose?: boolean }) => {
      requireApiKey();
      await runQuery(prompt, { verbose: opts.verbose });
    });

  program
    .command("chat")
    .description("Start an interactive chat session")
    .option("-m, --mode <mode>", "Mode to start in: agent, ask or plan", "agent")
    .option("-v, --verbose", "Show verbose output")
    .action(async (opts: { mode: string; verbose?: boolean }) => {
      const mode = parseCliMode(opts.mode);
      if (!mode) {
        return program.error(`error: unknown mode '${opts.mode}' (use agent, ask or plan)`);
      }
      requireApiKey();
      await startChat({ mode, verbose: opts.verbose });
    });

  program
    .command("wakeup")
    .description("Banner, preflight, mode picker, then chat")
    .action(async () => {
      await wakeUp();
    });


  program.action(() => {
    program.help();
  });

  return program;
}
