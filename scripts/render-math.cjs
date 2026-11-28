const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');

const project = path.join(__dirname, '..');
const template = fs.readFileSync(path.join(project, 'src/index.html'), 'utf8');
const html = template.replace(/<(tex|tex-display)>([\s\S]*?)<\/\1>/g, (_, element, expression) => {
  const displayMode = element === 'tex-display';
  const latex = expression.trim().replaceAll('&gt;', '>').replaceAll('&lt;', '<');
  const math = katex.renderToString(latex, { displayMode, output: 'htmlAndMathml', strict: 'error', throwOnError: true });
  return displayMode ? `<div class="equation" tabindex="0">${math}</div>` : math;
});
fs.writeFileSync(path.join(project, 'index.html'), html);
