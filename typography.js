(() => {
  const blockedTags = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'NOSCRIPT']);
  // [^\S ] — пробельный символ, но не неразрывный пробел: иначе повторный
  // проход съедает только что вставленный nbsp и цепочки вроде «at the» не связываются
  const prepositions = /(^|[\s([{"'«„—–-])((?:благодаря|ввиду|вдоль|взамен|внутри|вне|вокруг|вопреки|вроде|вслед|вследствие|между|мимо|насчет|около|перед|после|против|ради|среди|сквозь|кроме|через|без|для|под|над|при|про|в|во|на|к|ко|с|со|у|о|об|обо|от|ото|до|за|из|по|а|и|the|a|an|and|or|but|nor|of|to|in|on|at|by|for|with|as|not|no|via|per))[^\S ]+(?=[A-Za-zА-Яа-я0-9])/giu;

  const format = (value) => value
    .replace(/\u0451/g, 'е')
    .replace(/\u0401/g, 'Е')
    // два прохода: после первого перед следующим коротким словом остаётся уже
    // заменённый неразрывный пробел, и второй проход связывает цепочки вроде «of the» и «and a»
    .replace(prepositions, '$1$2\u00A0')
    .replace(prepositions, '$1$2\u00A0');

  const formatTextNode = (node) => {
    if (!node?.parentElement || blockedTags.has(node.parentElement.tagName)) return;
    const nextValue = format(node.nodeValue);
    if (nextValue !== node.nodeValue) node.nodeValue = nextValue;
  };

  const formatTree = (root) => {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      formatTextNode(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || blockedTags.has(root.tagName)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) formatTextNode(node);
  };

  const start = () => {
    formatTree(document.body);
    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === 'characterData') formatTextNode(record.target);
        record.addedNodes.forEach(formatTree);
      });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
