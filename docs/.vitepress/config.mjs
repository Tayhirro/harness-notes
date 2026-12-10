import { defineConfig } from 'vitepress';

const site = 'https://tayhirro.github.io';
const base = '/harness-notes/';

export default defineConfig({
	site,
	base,
	trailingSlash: false,
	cleanUrls: true,
	title: 'Harness Notes',
	description: 'Agent Harness / Sandbox / Agent Infra 学习笔记',
	lang: 'zh-CN',
	themeConfig: {
		siteTitle: 'Harness Notes',
		nav: [
			{ text: '首页', link: '/' },
			{ text: '笔记', link: '/notes/overview', activeMatch: '/notes/' },
			{ text: '缺口', link: '/gaps' },
			{ text: 'GitHub', link: 'https://github.com/Tayhirro/harness-notes' },
		],
		sidebar: [
			{
				text: 'Harness 笔记',
				items: [
					{ text: '总览：从 weights 到 harness', link: '/notes/overview' },
					{ text: '工具系统七层模型', link: '/notes/tool-layers' },
					{ text: '编排层：五单元与 MCP / A2A', link: '/notes/orchestration' },
					{ text: '输出契约边界', link: '/notes/output-contract' },
				],
			},
			{
				text: '关于',
				items: [{ text: '待补的缺口', link: '/gaps' }],
			},
		],
		outline: { level: [2, 3], label: '本页目录' },
		search: { provider: 'local' },
		footer: {
			message: '内容同步自 Tayhirro/Database，仅供学习交流',
			copyright: '请勿商业化',
		},
		socialLinks: [{ icon: 'github', link: 'https://github.com/Tayhirro' }],
	},
});
