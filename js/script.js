// Theme palette: each theme defines background and accent colors.
const _themes = [
    // Slightly darker / richer accents and softer backgrounds
    { name: 'cream', bg: '#fff6e6', accent: '#1e40af' },
    { name: 'mint', bg: '#ecfbf2', accent: '#047857' },
    { name: 'lavender', bg: '#f3f0ff', accent: '#5b21b6' },
    { name: 'ocean', bg: '#e6f7ff', accent: '#075985' }
];

function applyTheme(theme){
    if(!theme) return;
    document.documentElement.style.setProperty('--bg-1', theme.bg);
    document.documentElement.style.setProperty('--accent', theme.accent);
    try{ localStorage.setItem('siteTheme', JSON.stringify(theme)); }catch(e){/* ignore */}
}

function getStoredTheme(){
    try{
        const s = localStorage.getItem('siteTheme');
        if(!s) return null;
        return JSON.parse(s);
    }catch(e){ return null; }
}

function cycleTheme(){
    const current = getStoredTheme();
    let idx = 0;
    if(current){
        idx = _themes.findIndex(t => t.name === current.name);
        idx = (idx + 1) % _themes.length;
    }
    const next = _themes[idx];
    applyTheme(next);
}

// Apply stored theme on load (if any)
document.addEventListener('DOMContentLoaded', function(){
    const stored = getStoredTheme();
    if(stored) applyTheme(stored);

    const btn = document.getElementById('changeColorBtn');
    if(btn){
        btn.addEventListener('click', function(){
            cycleTheme();
            // small feedback: animate button
            btn.classList.add('clicked');
            setTimeout(()=>btn.classList.remove('clicked'),180);
        });
    }
});

/* Optional: expose functions for debugging */
window._siteThemes = { themes: _themes, applyTheme, getStoredTheme, cycleTheme };
