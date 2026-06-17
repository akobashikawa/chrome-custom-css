document.getElementById('applyBtn').addEventListener('click', async () => {
  const css = document.getElementById('cssInput').value;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: injectCSS,
    args: [css]
  });
});

function injectCSS(css) {
  let style = document.getElementById('custom-css-extension');
  if (style) {
    style.remove();
  }

  if (css.trim()) {
    style = document.createElement('style');
    style.id = 'custom-css-extension';
    style.textContent = css;
    document.head.appendChild(style);
  }
}