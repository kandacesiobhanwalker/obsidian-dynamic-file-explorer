const { Plugin, getIcon } = require('obsidian');

module.exports = class AnimatedFolders extends Plugin {
  onload() {
    this.explorers = new Map();
    this.decorated = new Set();
    this.stopping = false;
    this.app.workspace.onLayoutReady(() => {
      if (!this.stopping) this.refresh();
    });
    this.registerEvent(this.app.workspace.on('layout-change', () => this.refresh()));
  }

  refresh() {
    if (this.stopping) return;
    const active = new Set();
    this.app.workspace.iterateAllLeaves(leaf => {
      if (leaf.view.getViewType() !== 'file-explorer') return;
      const root = leaf.view.containerEl;
      active.add(root);
      if (this.explorers.has(root)) return;
      const Observer = root.ownerDocument.defaultView.MutationObserver;
      const observer = new Observer(records => {
        for (const record of records) {
          // A renderer may replace just the chevron inside an existing title.
          if (record.target.nodeType === 1) {
            const title = record.target.closest('.nav-folder-title');
            if (title && root.contains(title)) this.decorate(title);
          }
          for (const node of record.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.matches('.nav-folder-title')) this.decorate(node);
            node.querySelectorAll('.nav-folder-title').forEach(title => this.decorate(title));
          }
        }
        // Avoid retaining folders deleted or replaced by the explorer.
        for (const icon of this.decorated) {
          if (!icon.isConnected) {
            icon.classList.remove('animated-folders-control');
            icon.querySelector(':scope > .animated-folders-icons')?.remove();
            this.decorated.delete(icon);
          }
        }
      });
      observer.observe(root, { childList: true, subtree: true });
      this.explorers.set(root, observer);
      root.querySelectorAll('.nav-folder-title').forEach(title => this.decorate(title));
    });
    for (const [root, observer] of this.explorers) {
      if (active.has(root)) continue;
      observer.disconnect();
      this.explorers.delete(root);
      for (const icon of this.decorated) {
        if (root.contains(icon) || !icon.isConnected) this.restore(icon);
      }
    }
  }

  decorate(title) {
    // Keep Obsidian's actual collapse control, listeners and accessibility state.
    const icon = title.querySelector(':scope > .nav-folder-collapse-indicator, :scope > .collapse-icon');
    if (!icon || icon.querySelector(':scope > .animated-folders-icons')) return;
    const closed = getIcon('lucide-folder');
    const open = getIcon('lucide-folder-open');
    if (!closed || !open) return;
    const wrapper = icon.ownerDocument.createElement('span');
    wrapper.className = 'animated-folders-icons';
    wrapper.setAttribute('aria-hidden', 'true');
    closed.classList.add('animated-folders-closed');
    open.classList.add('animated-folders-open');
    // Lucide folder-open draws its front panel as the final path.
    open.querySelector('path:last-of-type')?.classList.add('animated-folders-flap');
    wrapper.append(closed, open);
    icon.classList.add('animated-folders-control');
    icon.append(wrapper);
    this.decorated.add(icon);
  }

  restore(icon) {
    icon.querySelector(':scope > .animated-folders-icons')?.remove();
    icon.classList.remove('animated-folders-control');
    this.decorated.delete(icon);
  }

  onunload() {
    this.stopping = true;
    for (const observer of this.explorers.values()) observer.disconnect();
    this.explorers.clear();
    for (const icon of this.decorated) this.restore(icon);
  }
};
