/**
 * Confirm Writes
 *
 * Pede autorização antes de:
 *  - write / edit (qualquer arquivo)
 *  - bash (qualquer comando, exceto leituras simples da lista SAFE_COMMANDS)
 *
 * Opções no prompt: "Sim", "Sim, sempre nesta sessão" (vale para aquela
 * ferramenta até sair do pi ou dar /reload) e "Não".
 * Sem interface (pi -p, RPC sem UI) tudo que precisaria de confirmação é bloqueado.
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

// Comandos considerados só-leitura. Pipes entre eles são permitidos
// (ex.: "grep foo x | head"); redirecionamento, ;, &&, $(...) etc. sempre pedem.
const SAFE_COMMANDS = new Set([
	"ls", "cat", "head", "tail", "less", "grep", "rg", "pwd", "wc", "which",
	"file", "stat", "du", "df", "tree", "diff", "sort", "uniq", "cut", "nl",
	"realpath", "readlink", "basename", "dirname", "whoami", "uname", "date",
	"nvidia-smi", "lscpu", "free", "ps",
]);
const SAFE_GIT = new Set(["status", "diff", "log", "show", "blame"]);

export function needsConfirmation(command: string): boolean {
	// redirecionamentos inofensivos
	const cmd = command
		.replace(/\d?>&\d/g, "")
		.replace(/\d?>\s*\/dev\/null/g, "")
		.trim();

	if (cmd === "") return true;
	// metacaracteres que podem escrever ou encadear comandos arbitrários
	if (/[;&`\n<>]|\$\(/.test(cmd)) return true;

	for (const segment of cmd.split("|")) {
		const words = segment.trim().split(/\s+/);
		// variável no início (FOO=bar cmd) pode mudar o comportamento: pede confirmação
		const [prog, sub] = words;
		if (!prog || prog.includes("=")) return true;

		if (prog === "git") {
			if (!SAFE_GIT.has(sub ?? "")) return true;
		} else if (prog === "find") {
			if (/\s-(exec|execdir|ok|okdir|delete|fprint|fprintf|fls)\b/.test(segment)) return true;
		} else if (!SAFE_COMMANDS.has(prog)) {
			return true;
		}
	}
	return false;
}

export default function (pi: ExtensionAPI) {
	const alwaysAllow = new Set<string>(); // ferramentas liberadas nesta sessão

	pi.on("tool_call", async (event, ctx) => {
		const tool = event.toolName;
		const input = event.input as Record<string, any>;
		let detail: string;

		if (tool === "write" || tool === "edit") {
			detail = `${tool} → ${input.path ?? "(caminho desconhecido)"}`;
		} else if (tool === "bash") {
			const command = String(input.command ?? "");
			if (!needsConfirmation(command)) return undefined;
			detail = `bash:\n\n  ${command}`;
		} else {
			return undefined;
		}

		if (alwaysAllow.has(tool)) return undefined;

		if (!ctx.hasUI) {
			return { block: true, reason: `${tool} bloqueado: sem interface para pedir confirmação` };
		}

		const ALWAYS = `Sim, sempre (${tool}) nesta sessão`;
		const choice = await ctx.ui.select(`Permitir?\n\n${detail}`, ["Sim", ALWAYS, "Não"]);

		if (choice === ALWAYS) {
			alwaysAllow.add(tool);
			return undefined;
		}
		if (choice === "Sim") return undefined;
		return { block: true, reason: `O usuário negou: ${tool}` };
	});
}
