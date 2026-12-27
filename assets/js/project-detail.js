(function () {
  'use strict';

  var source = window.PROJECTS || (typeof PROJECTS !== 'undefined' ? PROJECTS : []);
  var data = source.slice();
  // expose as window.PROJECTS for other scripts
  window.PROJECTS = data;

  function getParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var container = document.getElementById('projectDetail');
  if (!container) return;

  var id = getParam('id');
  var project = data.find(function (p) { return p.id === id; });

  if (!project) {
    container.innerHTML =
      '<div class="container">' +
        '<div class="project-not-found reveal visible">' +
          '<p class="eyebrow"><span class="eyebrow-line"></span><span>Project not found</span></p>' +
          '<h1 class="section-title">This project doesn\'t exist.</h1>' +
          '<p class="section-lead">The project link may be incorrect or the project was removed.</p>' +
          '<div class="mt-4 d-flex gap-3 flex-wrap">' +
            '<a class="btn btn-accent" href="index.html#projects"><i class="bi bi-arrow-left me-2"></i>Back to Projects</a>' +
            '<a class="btn btn-outline-light-custom" href="index.html#home">Go Home</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.title = 'Project Not Found | Portfolio';
    return;
  }

  document.title = project.title + ' | Portfolio';
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', project.summary);

  function list(items) {
    return (items || []).map(function (item) {
      return '<li>' + escapeHtml(item) + '</li>';
    }).join('');
  }

  function tags(items) {
    return (items || []).map(function (item) {
      return '<span class="detail-tech-tag">' + escapeHtml(item) + '</span>';
    }).join('');
  }

  var featureList = list(project.features);
  var techList = tags(project.tech);

  var githubLink = project.github
    ? '<a class="btn btn-outline-light-custom" href="' + escapeHtml(project.github) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-github me-2"></i>View Code</a>'
    : '';
  var demoLink = project.demo
    ? '<a class="btn btn-accent" href="' + escapeHtml(project.demo) + '" target="_blank" rel="noopener noreferrer">Live Demo <i class="bi bi-arrow-up-right ms-2"></i></a>'
    : '';

  // Build a nice visual panel per project type
  function visualFor(p) {
    if (p.id === 'sales-dashboard') {
      return '<div class="project-visual visual-analytics detail-visual">' +
        '<div class="visual-ui">' +
          '<div class="visual-ui-bar"><span></span><span></span><span></span><em>sales_dashboard.pbix</em></div>' +
          '<div class="visual-ui-body">' +
            '<div class="mini-kpis">' +
              '<div class="mini-kpi"><span class="mini-kpi-label">Revenue</span><span class="mini-kpi-val">$128k</span></div>' +
              '<div class="mini-kpi"><span class="mini-kpi-label">Growth</span><span class="mini-kpi-val up">+24%</span></div>' +
              '<div class="mini-kpi"><span class="mini-kpi-label">Orders</span><span class="mini-kpi-val">1.4k</span></div>' +
            '</div>' +
            '<div class="mini-chart">' +
              '<div class="bar" style="height:35%"></div><div class="bar" style="height:55%"></div><div class="bar" style="height:45%"></div>' +
              '<div class="bar" style="height:70%"></div><div class="bar" style="height:60%"></div><div class="bar" style="height:85%"></div><div class="bar" style="height:75%"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
    if (p.id === 'etl-pipeline') {
      return '<div class="project-visual visual-pipeline detail-visual">' +
        '<div class="visual-ui">' +
          '<div class="visual-ui-bar"><span></span><span></span><span></span><em>pipeline_flow.py</em></div>' +
          '<div class="visual-ui-body pipeline-flow">' +
            '<div class="pipe-node"><i class="bi bi-cloud-arrow-down"></i><span>Ingest</span></div>' +
            '<div class="pipe-line"></div>' +
            '<div class="pipe-node"><i class="bi bi-gear"></i><span>Transform</span></div>' +
            '<div class="pipe-line"></div>' +
            '<div class="pipe-node"><i class="bi bi-database-check"></i><span>Load</span></div>' +
          '</div>' +
          '<div class="pipeline-status"><span class="status-ok"></span> Pipeline healthy &bull; 12k rows synced</div>' +
        '</div>' +
      '</div>';
    }
    if (p.id === 'task-manager') {
      return '<div class="project-visual visual-fullstack detail-visual">' +
        '<div class="visual-ui">' +
          '<div class="visual-ui-bar"><span></span><span></span><span></span><em>task-manager.app</em></div>' +
          '<div class="visual-ui-body"><div class="mock-app">' +
            '<div class="mock-sidebar"><div class="mock-side-dot active"></div><div class="mock-side-dot"></div><div class="mock-side-dot"></div><div class="mock-side-dot"></div></div>' +
            '<div class="mock-main">' +
              '<div class="mock-task done"><span class="mock-check"><i class="bi bi-check"></i></span>Design UI layout</div>' +
              '<div class="mock-task done"><span class="mock-check"><i class="bi bi-check"></i></span>Build REST API</div>' +
              '<div class="mock-task"><span class="mock-check"></span>Connect database</div>' +
              '<div class="mock-task"><span class="mock-check"></span>Deploy app</div>' +
            '</div>' +
          '</div></div>' +
        '</div>' +
      '</div>';
    }
    if (p.id === 'reporting-bot') {
      return '<div class="project-visual visual-automation detail-visual">' +
        '<div class="visual-ui">' +
          '<div class="visual-ui-bar"><span></span><span></span><span></span><em>automation_bot.py</em></div>' +
          '<div class="visual-ui-body code-ui">' +
            '<div class="code-line"><span class="code-dim"># auto-generate weekly report</span></div>' +
            '<div class="code-line"><span class="code-key">def</span> <span class="code-fn">generate_report</span>():</div>' +
            '<div class="code-line indent">data = <span class="code-fn">fetch_data</span>()</div>' +
            '<div class="code-line indent">report = <span class="code-fn">build_pdf</span>(data)</div>' +
            '<div class="code-line indent"><span class="code-fn">send_email</span>(report)</div>' +
            '<div class="code-line"><span class="code-ok">&#10003; Report sent successfully</span></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
    if (p.id === 'customer-insights') {
      return '<div class="project-visual visual-explore detail-visual">' +
        '<div class="visual-ui">' +
          '<div class="visual-ui-bar"><span></span><span></span><span></span><em>customer_analysis.ipynb</em></div>' +
          '<div class="visual-ui-body explore-ui">' +
            '<div class="explore-legend"><span><i class="dot dot-a"></i>Segment A</span><span><i class="dot dot-b"></i>Segment B</span></div>' +
            '<svg class="scatter-plot" viewBox="0 0 260 120" aria-hidden="true">' +
              '<line x1="20" y1="100" x2="245" y2="100" class="axis"/><line x1="20" y1="10" x2="20" y2="100" class="axis"/>' +
              '<circle cx="55" cy="72" r="4" class="pt-a"/><circle cx="75" cy="60" r="4" class="pt-a"/><circle cx="90" cy="78" r="4" class="pt-a"/><circle cx="110" cy="55" r="4" class="pt-a"/><circle cx="70" cy="45" r="4" class="pt-a"/><circle cx="125" cy="66" r="4" class="pt-a"/>' +
              '<circle cx="155" cy="38" r="4" class="pt-b"/><circle cx="175" cy="28" r="4" class="pt-b"/><circle cx="195" cy="42" r="4" class="pt-b"/><circle cx="210" cy="22" r="4" class="pt-b"/><circle cx="225" cy="32" r="4" class="pt-b"/><circle cx="185" cy="18" r="4" class="pt-b"/>' +
              '<path d="M40 85 L 130 50 L 235 15" class="trend"/>' +
            '</svg>' +
          '</div>' +
        '</div>' +
      '</div>';
    }
    // portfolio-website
    return '<div class="project-visual visual-web detail-visual">' +
      '<div class="visual-ui">' +
        '<div class="visual-ui-bar"><span></span><span></span><span></span><em>portfolio.website</em></div>' +
        '<div class="visual-ui-body web-ui">' +
          '<div class="web-hero-block"><div class="web-line lg"></div><div class="web-line md"></div><div class="web-btn-mock"></div></div>' +
          '<div class="web-cards"><div class="web-card-mock"></div><div class="web-card-mock"></div><div class="web-card-mock"></div></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // Prev/next
  var index = data.findIndex(function (p) { return p.id === project.id; });
  var prev = data[index - 1];
  var next = data[index + 1];
  var prevLink = prev
    ? '<a class="project-nav-link" href="project.html?id=' + encodeURIComponent(prev.id) + '"><span class="nav-dir"><i class="bi bi-arrow-left me-1"></i> Previous</span><span class="nav-title">' + escapeHtml(prev.title) + '</span></a>'
    : '<span></span>';
  var nextLink = next
    ? '<a class="project-nav-link next" href="project.html?id=' + encodeURIComponent(next.id) + '"><span class="nav-dir">Next <i class="bi bi-arrow-right ms-1"></i></span><span class="nav-title">' + escapeHtml(next.title) + '</span></a>'
    : '<span></span>';

  container.innerHTML =
    '<section class="detail-hero">' +
      '<div class="container">' +
        '<a class="back-link reveal visible" href="index.html#projects"><i class="bi bi-arrow-left me-2"></i>Back to Projects</a>' +
        '<div class="row align-items-end g-4">' +
          '<div class="col-lg-8 reveal visible delay-1">' +
            '<div class="eyebrow"><span class="eyebrow-line"></span><span>' + escapeHtml(project.category) + '</span></div>' +
            '<h1 class="detail-title">' + escapeHtml(project.title) + '</h1>' +
            '<p class="detail-lead">' + escapeHtml(project.summary) + '</p>' +
          '</div>' +
          '<div class="col-lg-4 reveal visible delay-2">' +
            '<div class="detail-meta-card">' +
              '<div class="detail-meta-row"><span class="detail-meta-label">Role</span><span class="detail-meta-value">' + escapeHtml(project.role) + '</span></div>' +
              '<div class="detail-meta-row"><span class="detail-meta-label">Category</span><span class="detail-meta-value">' + escapeHtml(project.category) + '</span></div>' +
              '<div class="detail-meta-row"><span class="detail-meta-label">Stack</span><span class="detail-meta-value">' + escapeHtml(project.meta) + '</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section pt-0">' +
      '<div class="container">' +
        '<div class="row g-5">' +
          '<div class="col-lg-7 reveal">' +
            visualFor(project) +
          '</div>' +
          '<div class="col-lg-5 reveal delay-1">' +
            '<div class="detail-block">' +
              '<h2 class="detail-block-title">Overview</h2>' +
              '<p class="detail-text">' + escapeHtml(project.overview) + '</p>' +
            '</div>' +
            '<div class="detail-actions">' +
              githubLink + demoLink +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section section-alt">' +
      '<div class="container">' +
        '<div class="row g-4">' +
          '<div class="col-md-6 reveal">' +
            '<div class="detail-card">' +
              '<div class="detail-card-icon"><i class="bi bi-exclamation-diamond"></i></div>' +
              '<h3 class="detail-card-title">The Problem</h3>' +
              '<p class="detail-text mb-0">' + escapeHtml(project.problem) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="col-md-6 reveal delay-1">' +
            '<div class="detail-card">' +
              '<div class="detail-card-icon"><i class="bi bi-check2-circle"></i></div>' +
              '<h3 class="detail-card-title">The Solution</h3>' +
              '<p class="detail-text mb-0">' + escapeHtml(project.solution) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section">' +
      '<div class="container">' +
        '<div class="row g-5">' +
          '<div class="col-lg-7 reveal">' +
            '<div class="section-label"><span class="label-line"></span><span class="label-text">Key Features</span></div>' +
            '<h2 class="section-title">What was <span class="text-accent">built.</span></h2>' +
            '<ul class="detail-feature-list">' + featureList + '</ul>' +
          '</div>' +
          '<div class="col-lg-5 reveal delay-1">' +
            '<div class="section-label"><span class="label-line"></span><span class="label-text">Tech Stack</span></div>' +
            '<h2 class="section-title">Tools <span class="text-accent">used.</span></h2>' +
            '<div class="detail-tech-list">' + techList + '</div>' +
            '<div class="detail-outcome">' +
              '<h3 class="detail-outcome-title"><i class="bi bi-graph-up-arrow me-2"></i>Outcome</h3>' +
              '<p class="detail-text mb-0">' + escapeHtml(project.outcome) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section pt-0">' +
      '<div class="container">' +
        '<div class="project-nav reveal">' +
          prevLink +
          '<a class="project-nav-all" href="index.html#projects" aria-label="All projects"><i class="bi bi-grid"></i></a>' +
          nextLink +
        '</div>' +
      '</div>' +
    '</section>';

  // Re-trigger reveal for dynamically injected elements
  var reveals = container.querySelectorAll('.reveal:not(.visible)');
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }
})();
