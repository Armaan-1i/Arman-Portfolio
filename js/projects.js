/**
 * Featured Projects Renderer & Accessible Case Study Modal Controller
 */
(function () {
  const modalState = {
    isOpen: false,
    lastFocusedElement: null
  };

  function createEl(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (textContent !== undefined) el.textContent = textContent;
    return el;
  }

  function createExternalIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '15');
    svg.setAttribute('height', '15');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M7 17 17 7M7 7h10v10');
    svg.appendChild(path);
    return svg;
  }

  function createScreenshotMedia(project) {
    const media = createEl('div', 'project-media');
    const mockup = createEl('div', 'browser-mockup');

    const chrome = createEl('div', 'browser-chrome');
    const dots = createEl('div', 'browser-dots');
    dots.append(createEl('span'), createEl('span'), createEl('span'));
    const address = createEl('div', 'browser-address', project.displayUrl);
    chrome.append(dots, address);

    const viewport = createEl('div', 'browser-viewport');
    const img = document.createElement('img');
    img.src = project.screenshots.desktop;
    img.alt = project.screenshots.alt;
    img.width = 1440;
    img.height = 900;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.className = 'project-parallax-img';

    img.addEventListener('error', () => {
      viewport.innerHTML = '';
      viewport.appendChild(
        createEl(
          'div',
          'project-placeholder',
          `Preview image unavailable (${project.screenshots.desktop})`
        )
      );
    });

    viewport.appendChild(img);

    if (project.screenshots.mobile) {
      const mobileInset = createEl('div', 'project-mobile-inset');
      const mobileImg = document.createElement('img');
      mobileImg.src = project.screenshots.mobile;
      mobileImg.alt = `${project.title} mobile responsive view`;
      mobileImg.width = 390;
      mobileImg.height = 844;
      mobileImg.loading = 'lazy';
      mobileImg.decoding = 'async';
      mobileImg.addEventListener('error', () => {
        mobileInset.remove();
      });
      mobileInset.appendChild(mobileImg);
      viewport.appendChild(mobileInset);
    }

    mockup.append(chrome, viewport);
    media.appendChild(mockup);
    return media;
  }

  function createProjectCard(project, index) {
    const article = createEl(
      'article',
      index % 2 === 1 ? 'project-showcase project-showcase--reversed' : 'project-showcase'
    );
    article.style.setProperty('--project-accent', project.accentColor);
    article.setAttribute('data-reveal', '');
    article.setAttribute('aria-labelledby', `project-title-${project.id}`);

    const media = createScreenshotMedia(project);
    const body = createEl('div', 'project-body');

    const metaTop = createEl('div', 'project-meta-top');
    const numEl = createEl('span', 'project-number', project.number);
    const catWrap = createEl('div', 'project-category-wrap');
    catWrap.appendChild(createEl('span', 'project-category', project.category));
    if (project.internshipTag) {
      catWrap.appendChild(createEl('span', 'project-internship-badge', project.internshipTag));
    }
    metaTop.append(numEl, catWrap);

    const title = createEl('h3', 'project-title', project.fullTitle);
    title.id = `project-title-${project.id}`;

    const desc = createEl('p', 'project-description', project.description);

    const featureList = createEl('ul', 'project-features');
    project.features.forEach((feature) => {
      const li = createEl('li', 'project-feature-item');
      li.appendChild(createEl('span', 'project-feature-dot'));
      li.appendChild(createEl('span', '', feature));
      featureList.appendChild(li);
    });

    const techList = createEl('ul', 'project-tech-list');
    techList.setAttribute('aria-label', `${project.title} technologies`);
    project.technologies.forEach((tech) => {
      techList.appendChild(createEl('li', 'tech-pill', tech));
    });

    const actions = createEl('div', 'project-actions');

    if (project.liveUrl) {
      const liveLink = createEl('a', 'btn btn--primary btn--sm magnetic-target', 'View Live Website');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.appendChild(createExternalIcon());
      actions.appendChild(liveLink);
    } else if (project.liveStatus) {
      actions.appendChild(createEl('span', 'project-status-tag', project.liveStatus));
    }

    if (project.githubUrl) {
      const repoLink = createEl(
        'a',
        'btn btn--secondary btn--sm magnetic-target',
        project.githubLabel || 'View Source Code'
      );
      repoLink.href = project.githubUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.appendChild(createExternalIcon());
      actions.appendChild(repoLink);
    }

    const detailsBtn = createEl('button', 'btn btn--ghost btn--sm', 'Project Details');
    detailsBtn.type = 'button';
    detailsBtn.setAttribute('data-project-id', project.id);
    detailsBtn.addEventListener('click', () => openProjectModal(project, detailsBtn));
    actions.appendChild(detailsBtn);

    body.append(metaTop, title, desc, featureList, techList, actions);
    article.append(media, body);
    return article;
  }

  function renderProjects() {
    const container = document.getElementById('projects-container');
    const data = window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects;
    if (!container || !Array.isArray(data)) return;

    const fragment = document.createDocumentFragment();
    data.forEach((project, idx) => {
      fragment.appendChild(createProjectCard(project, idx));
    });
    container.innerHTML = '';
    container.appendChild(fragment);
  }

  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hasAttribute('hidden') && el.offsetParent !== null);
  }

  function openProjectModal(project, triggerBtn) {
    const backdrop = document.getElementById('project-modal');
    const dialog = backdrop && backdrop.querySelector('.modal-dialog');
    if (!backdrop || !dialog) return;

    modalState.lastFocusedElement = triggerBtn || document.activeElement;
    modalState.isOpen = true;

    const eyebrow = document.getElementById('modal-eyebrow');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const footer = document.getElementById('modal-footer');

    eyebrow.textContent = `${project.number} · ${project.category}${
      project.internshipTag ? ` · ${project.internshipTag}` : ''
    }`;
    title.textContent = project.fullTitle;

    body.innerHTML = '';

    // Screenshots Gallery
    const gallery = createEl('div', 'modal-gallery');
    const desktopBox = createEl('div', 'modal-shot');
    const desktopImg = document.createElement('img');
    desktopImg.src = project.screenshots.desktop;
    desktopImg.alt = project.screenshots.alt;
    desktopImg.width = 1440;
    desktopImg.height = 900;
    desktopImg.addEventListener('error', () => {
      desktopBox.innerHTML = '';
      desktopBox.appendChild(
        createEl('div', 'project-placeholder', `Missing asset: ${project.screenshots.desktop}`)
      );
    });
    desktopBox.appendChild(desktopImg);
    gallery.appendChild(desktopBox);

    if (project.screenshots.mobile) {
      const mobileBox = createEl('div', 'modal-shot');
      const mobileImg = document.createElement('img');
      mobileImg.src = project.screenshots.mobile;
      mobileImg.alt = `${project.title} mobile view`;
      mobileImg.width = 390;
      mobileImg.height = 844;
      mobileImg.addEventListener('error', () => mobileBox.remove());
      mobileBox.appendChild(mobileImg);
      gallery.appendChild(mobileBox);
    }

    body.appendChild(gallery);

    // Structured Case Study Blocks
    const sections = createEl('div', 'modal-sections');
    const cs = project.caseStudy;

    const blocks = [
      { title: 'Project Overview', text: cs.overview },
      { title: 'Project Objective', text: cs.objective },
      { title: 'Problem Addressed', text: cs.problemAddressed },
      { title: 'Responsive Design Approach', text: cs.responsiveApproach }
    ];

    blocks.forEach((b) => {
      const block = createEl('div', 'modal-block');
      block.appendChild(createEl('h3', 'modal-block-title', b.title));
      block.appendChild(createEl('p', '', b.text));
      sections.appendChild(block);
    });

    const implBlock = createEl('div', 'modal-block modal-block--full');
    implBlock.appendChild(createEl('h3', 'modal-block-title', 'Technical Implementation'));
    const implList = createEl('ul', 'modal-list');
    cs.technicalImplementation.forEach((item) => {
      implList.appendChild(createEl('li', '', item));
    });
    implBlock.appendChild(implList);
    sections.appendChild(implBlock);

    const featuresBlock = createEl('div', 'modal-block');
    featuresBlock.appendChild(createEl('h3', 'modal-block-title', 'Verified Features'));
    const fList = createEl('ul', 'modal-list');
    project.features.forEach((f) => {
      fList.appendChild(createEl('li', '', f));
    });
    featuresBlock.appendChild(fList);
    sections.appendChild(featuresBlock);

    const outcomesBlock = createEl('div', 'modal-block');
    outcomesBlock.appendChild(createEl('h3', 'modal-block-title', 'Learning Outcomes & Stack'));
    outcomesBlock.appendChild(createEl('p', '', cs.learningOutcomes));
    const stackWrap = createEl('div', 'project-tech-list');
    stackWrap.style.marginTop = '0.85rem';
    project.technologies.forEach((t) => stackWrap.appendChild(createEl('span', 'tech-pill', t)));
    outcomesBlock.appendChild(stackWrap);
    sections.appendChild(outcomesBlock);

    body.appendChild(sections);

    // Footer Links
    footer.innerHTML = '';
    const linkGroup = createEl('div', 'project-actions');
    if (project.liveUrl) {
      const liveBtn = createEl('a', 'btn btn--primary btn--sm', 'Open Live Deployment');
      liveBtn.href = project.liveUrl;
      liveBtn.target = '_blank';
      liveBtn.rel = 'noopener noreferrer';
      liveBtn.appendChild(createExternalIcon());
      linkGroup.appendChild(liveBtn);
    } else if (project.liveStatus) {
      linkGroup.appendChild(createEl('span', 'project-status-tag', project.liveStatus));
    }

    if (project.githubUrl) {
      const ghBtn = createEl('a', 'btn btn--secondary btn--sm', 'GitHub Repository');
      ghBtn.href = project.githubUrl;
      ghBtn.target = '_blank';
      ghBtn.rel = 'noopener noreferrer';
      ghBtn.appendChild(createExternalIcon());
      linkGroup.appendChild(ghBtn);
    }

    const doneBtn = createEl('button', 'btn btn--ghost btn--sm', 'Close Case Study');
    doneBtn.type = 'button';
    doneBtn.addEventListener('click', closeProjectModal);

    footer.append(linkGroup, doneBtn);

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    dialog.scrollTop = 0;

    const closeBtn = document.getElementById('modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    if (!modalState.isOpen) return;
    const backdrop = document.getElementById('project-modal');
    if (!backdrop) return;

    modalState.isOpen = false;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (modalState.lastFocusedElement && typeof modalState.lastFocusedElement.focus === 'function') {
      modalState.lastFocusedElement.focus();
    }
  }

  function initModalEvents() {
    const backdrop = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!backdrop) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeProjectModal);
    }

    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!modalState.isOpen) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeProjectModal();
        return;
      }

      if (event.key === 'Tab') {
        const dialog = backdrop.querySelector('.modal-dialog');
        const focusables = getFocusableElements(dialog);
        if (!focusables.length) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  window.PortfolioProjects = {
    init() {
      renderProjects();
      initModalEvents();
    }
  };
})();
