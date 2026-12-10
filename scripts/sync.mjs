import fs from 'node:fs';
import path from 'node:path';

const VAULT = process.env.VAULT_DIR || 'vault';
const OUT_DIR = 'docs/notes';
const IMG_DIR = 'docs/public/images';
const VAULT_REPO = 'Tayhirro/Database';
const VAULT_BRANCH = 'master';
const BLOB = `https://github.com/${VAULT_REPO}/blob/${VAULT_BRANCH}`;

const PAGES = [
	{
		src: 'agent/总结.md',
		dest: 'overview.md',
		title: '总览：从 weights 到 harness',
		desc: 'LLM-Agent 的设计动机与架构演进：weights → context → harness，以及 harness 工程里的记忆、技能与协议。',
	},
	{
		src: 'agent/tool/README.md',
		dest: 'tool-layers.md',
		title: '工具系统七层模型',
		desc: '工具使用的七个分层，以及 Function Calling、MCP、SWE-ReX、ACI 各自的抽象层级。',
	},
	{
		src: 'agent/multi-agent/orchestration/MAS-Orchestration-Framework.md',
		dest: 'orchestration.md',
		title: '编排层：五单元与 MCP / A2A',
		desc: '多 Agent 系统编排框架：Planning / Policy / Execution & Control / State & Knowledge / Quality & Operations。',
	},
	{
		src: 'agent/safety/OutputContractBoundary.md',
		dest: 'output-contract.md',
		title: '输出契约边界',
		desc: '模型输出从语言结果转化为执行授权的边界集合：执行授权、隐藏推理、上下文回写、产物。',
	},
];

function stripFrontmatter(text) {
	const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
	if (!match) return { body: text, hadFrontmatter: false };
	return { body: text.slice(match[0].length), hadFrontmatter: true };
}

function escapeYaml(value) {
	return `"${String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function resolveVaultPath(fromFile, relative) {
	const base = path.posix.dirname(fromFile);
	return path.posix.normalize(path.posix.join(base, relative));
}

function transform(srcFile, body) {
	const warnings = [];

	let out = body.replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (_m, name) => {
		const trimmed = name.trim();
		const ext = path.posix.extname(trimmed);
		if (!ext) {
			warnings.push(`跳过非图片嵌入: ${trimmed}`);
			return `\`![[${trimmed}]]\``;
		}
		const candidates = [trimmed, path.posix.join('assets', trimmed)];
		const found = candidates.find((c) => fs.existsSync(path.join(VAULT, c)));
		if (!found) {
			warnings.push(`找不到图片: ${trimmed}`);
			return `\`![[${trimmed}]]\``;
		}
		fs.mkdirSync(IMG_DIR, { recursive: true });
		fs.copyFileSync(path.join(VAULT, found), path.join(IMG_DIR, path.posix.basename(trimmed)));
		return `![${path.posix.basename(trimmed, ext)}](/images/${encodeURI(path.posix.basename(trimmed))})`;
	});

	out = out.replace(/\[([^\]]*)\]\(([^)\s]+\.md)(#[^)]*)?\)/g, (m, text, target, anchor) => {
		if (/^https?:/.test(target)) return m;
		const resolved = resolveVaultPath(srcFile, target);
		return `[${text}](${BLOB}/${resolved}${anchor || ''})`;
	});

	out = out.replace(/\[([^\]]*)\]\(([^)\s]*\/)\)/g, (m, text, target) => {
		if (/^https?:/.test(target)) return m;
		const resolved = resolveVaultPath(srcFile, target);
		return `[${text}](https://github.com/${VAULT_REPO}/tree/${VAULT_BRANCH}/${resolved.replace(/\/$/, '')})`;
	});

	return { out, warnings };
}

fs.mkdirSync(OUT_DIR, { recursive: true });

let failed = false;
for (const page of PAGES) {
	const srcPath = path.join(VAULT, page.src);
	if (!fs.existsSync(srcPath)) {
		console.error(`✗ 源文件不存在: ${page.src}`);
		failed = true;
		continue;
	}

	const raw = fs.readFileSync(srcPath, 'utf8');
	const { body } = stripFrontmatter(raw);
	const { out, warnings } = transform(page.src, body);

	const frontmatter = [
		'---',
		`title: ${escapeYaml(page.title)}`,
		`description: ${escapeYaml(page.desc)}`,
		'---',
		'',
		`> 本文同步自 [\`${VAULT_REPO}/${page.src}\`](${BLOB}/${page.src})，请在原仓库修改。`,
		'',
		'',
	].join('\n');

	const destPath = path.join(OUT_DIR, page.dest);
	fs.writeFileSync(destPath, frontmatter + out, 'utf8');
	console.log(`✓ ${page.src} -> ${destPath} (${Buffer.byteLength(out)} B)`);
	for (const w of warnings) console.warn(`  ! ${w}`);
}

if (failed) {
	console.error('同步失败：部分源文件缺失');
	process.exit(1);
}
console.log(`\n同步完成，共 ${PAGES.length} 篇。`);
