const paths={
book:'M2 5q5-2 10 2 5-4 10-2v14q-5-2-10 2-5-4-10-2z M12 7v14 M6 2l6 2 6-2',
learn:'M2 8l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
scan:'M3 8V4h5M16 4h5v4M3 16v4h5M16 20h5v-4M6 10h12M6 14h8',
save:'M6 3h12a1 1 0 011 1v17l-7-5-7 5V4a1 1 0 011-1Z',
info:'M12 8v.1M12 12v4M22 12A10 10 0 112 12a10 10 0 0120 0',
moon:'M21 13a9 9 0 11-10-10 8 8 0 0010 10',
sun:'M17 12a5 5 0 11-10 0 5 5 0 0110 0M2 12h2m16 0h2M12 2v2m0 16v2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
menu:'M3 6h18M3 12h18M3 18h18',x:'M5 5l14 14M5 19L19 5',
search:'M17 10a7 7 0 11-14 0 7 7 0 0114 0M15 15l6 6',
right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',down:'M6 9l6 6 6-6',
play:'M7 4l13 8-13 8Z',pause:'M6 5h3v14H6zM15 5h3v14h-3z',
repeat:'M17 2l4 4-4 4M21 6H8a5 5 0 00-5 5M7 22l-4-4 4-4M3 18h13a5 5 0 005-5',
wave:'M2 10v4M6 6v12M10 3v18M14 8v8M18 5v14M22 10v4',
bulb:'M9 18v-1c0-3-4-3-4-8a7 7 0 0114 0c0 5-4 5-4 8v1zM10 21h4',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
clock:'M22 12a10 10 0 11-20 0 10 10 0 0120 0M12 6v6l4 2',
join:'M4 4v4q0 4 4 4h12m-5-5 5 5-5 5M4 20v-4q0-4 4-4',
tune:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 11-4 0 2 2 0 014 0M17 17a2 2 0 11-4 0 2 2 0 014 0',
home:'M3 10l9-7 9 7v10h-6v-7H9v7H3z'
}
export function icon(name){return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${['play','pause'].includes(name)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`}
