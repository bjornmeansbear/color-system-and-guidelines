// The 13 color kits of To Really Appreciate Design You (trady.ookb.co), by
// the token names this site reads from kit.css. They mirror the [data-kit]
// blocks at the top of ~/Code/toreallyappreciatedesignyou/trady.css, where
// --wjerk-black and --wjerk-white are aliases for black-9 and white-0.
// Change a kit there, change it here, or its votes stop lining up.
// Every kit passes validTrio, so trady's votes and the voter's share a table.
export const TRADY_KITS: { name: string; ground: string; text: string; accent: string }[] = [
	{ name: 'cream', ground: 'yellow-0', text: 'black-9', accent: 'pink-5' },
	{ name: 'blush', ground: 'pink-1', text: 'black-9', accent: 'pink-6' },
	{ name: 'sage', ground: 'wjerk-light-green-gray', text: 'black-9', accent: 'pink-7' },
	{ name: 'mustard', ground: 'wjerk-yellow', text: 'black-9', accent: 'pink-7' },
	{ name: 'sky', ground: 'wjerk-light-blue', text: 'black-9', accent: 'pink-7' },
	{ name: 'goldenrod', ground: 'wjerk-goldenrod', text: 'black-9', accent: 'pink-7' },
	{ name: 'lilac', ground: 'wjerk-purple', text: 'black-9', accent: 'pink-8' },
	{ name: 'pink', ground: 'pink-5', text: 'white-0', accent: 'yellow-0' },
	{ name: 'brick', ground: 'wjerk-red', text: 'white-0', accent: 'yellow-0' },
	{ name: 'navy', ground: 'wjerk-navy', text: 'white-0', accent: 'pink-2' },
	{ name: 'night', ground: 'brown-9', text: 'brown-0', accent: 'pink-3' },
	{ name: 'oxblood', ground: 'pink-7', text: 'pink-0', accent: 'yellow-0' },
	{ name: 'umber', ground: 'wjerk-brown', text: 'white-0', accent: 'pink-3' }
];

export const setKey = (s: { ground: string; text: string; accent: string }) =>
	`${s.ground}|${s.text}|${s.accent}`;

export const TRADY_BY_KEY = new Map(TRADY_KITS.map((k) => [setKey(k), k.name]));
