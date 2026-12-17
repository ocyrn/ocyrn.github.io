document.querySelector('[data-copy]').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  button.classList.add('is-copied');
  try {
    await navigator.clipboard.writeText('https://github.com/ocyrn');
  } catch {
    // Clipboard access can be unavailable in a local preview; keep the UI silent.
  }
});
