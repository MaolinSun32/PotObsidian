/**
 * Obsidian Vocab - Pot-App Collection Plugin
 *
 * Appends translated vocabulary to an Obsidian markdown file
 * in Spaced Repetition flashcard format.
 *
 * File path is configured directly in Pot-App plugin settings.
 */

/**
 * Format translation target to readable text.
 * Handles both plain strings and structured dictionary objects.
 */
function formatTarget(target) {
    if (typeof target === 'string') {
        return target;
    }

    if (typeof target === 'object' && target.explanations) {
        let result = '';
        for (const explanation of target.explanations) {
            const trait = explanation.trait || '';
            const explains = explanation.explains || [];
            if (trait) {
                result += trait + '. ';
            }
            result += explains.join('; ');
            result += '\n';
        }
        return result.trim();
    }

    return String(target);
}

/**
 * Append content to file on Windows using PowerShell.
 * Uses Add-Content with UTF-8 encoding to support CJK and special characters.
 */
async function appendFileWindows(filePath, content, run) {
    const escapedContent = content
        .replace(/`/g, '``')
        .replace(/"/g, '`"')
        .replace(/\$/g, '`$')
        .replace(/\r?\n/g, '`n');

    const escapedPath = filePath.replace(/'/g, "''");
    await run('powershell', [
        '-NoProfile', '-Command',
        `Add-Content -Path '${escapedPath}' -Value "${escapedContent}" -Encoding UTF8 -NoNewline`
    ]);
}

/**
 * Append content to file on Unix (macOS / Linux).
 */
async function appendFileUnix(filePath, content, run) {
    const escapedContent = content
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\$/g, '\\$')
        .replace(/`/g, '\\`');

    const escapedPath = filePath.replace(/'/g, "'\\''");
    await run('sh', ['-c', `printf "%b" "${escapedContent}" >> '${escapedPath}'`]);
}

/**
 * Main collection function called by Pot-App on every "collect" action.
 *
 * @param {string}        source  - Original word / phrase
 * @param {string|object} target  - Translation result
 * @param {object}        options - { utils: { run, osType }, config: { file_path } }
 */
async function collection(source, target, options = {}) {
    const { utils } = options;
    const { run, osType } = utils;

    const filePath = (options.config?.file_path ?? '').trim();
    if (!filePath) {
        throw new Error(
            '请先在 Pot-App 的插件设置中填写 Obsidian 文件绝对路径\n' +
            '示例：D:\\Vault\\flashcards.md'
        );
    }

    const formattedTarget = formatTarget(target);
    const flashcard = `\n${source}\n?\n${formattedTarget}\n\n`;

    if (osType === 'Windows_NT') {
        await appendFileWindows(filePath, flashcard, run);
    } else {
        await appendFileUnix(filePath, flashcard, run);
    }
}
