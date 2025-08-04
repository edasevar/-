(function() {
	const vscode = acquireVsCodeApi();
	let theme = null;
	let editor = null;

	// When the default-theme.json has been fetched:
	window.addEventListener('theme-loaded', () => {
		theme = JSON.parse(JSON.stringify(window.defaultTheme));

		setupFilter();
		buildControls();
		updateRaw();
		initMonaco();
	});

	function setupFilter() {
		const filter = document.getElementById('filter');
		filter.addEventListener('input', () => {
			const q = filter.value.toLowerCase();
			document.querySelectorAll('#controls > div').forEach(row => {
				const key = row.querySelector('label').title.toLowerCase();
				row.style.display = key.includes(q) ? '' : 'none';
			});
		});
	}

	function buildControls() {
		const controls = document.getElementById('controls');
		controls.innerHTML = '';  // clear any prior
		for (const [key, col] of Object.entries(theme.colors)) {
			const row = document.createElement('div');
			row.innerHTML = `
        <label title="${key}">${key}</label>
        <input type="color" data-key="${key}" value="${col}">
        <span class="hex">${col}</span>
      `;
			controls.appendChild(row);
		}

		controls.querySelectorAll('input[type=color]').forEach(input => {
			input.addEventListener('input', e => {
				const key = e.target.dataset.key;
				const val = e.target.value;
				theme.colors[key] = val;
				e.target.nextElementSibling.textContent = val;

				updateRaw();
				if (editor) {
					monaco.editor.defineTheme('customTheme', theme);
					monaco.editor.setTheme('customTheme');
				}
			});
		});

		document.getElementById('saveBtn').addEventListener('click', () => {
			vscode.postMessage({ command: 'saveTheme', theme });
		});
	}

	function initMonaco() {
		require.config({ paths: { vs: 'https://unpkg.com/monaco-editor@0.34.0/min/vs' } });
		require(['vs/editor/editor.main'], () => {
			monaco.editor.defineTheme('customTheme', theme);
			editor = monaco.editor.create(document.getElementById('editor'), {
				value: '// ✏️ Type some code…',
				language: 'javascript',
				theme: 'customTheme'
			});
		});
	}

	function updateRaw() {
		const pre = document.getElementById('raw');
		pre.textContent = JSON.stringify(theme, null, 2);
	}
})();
