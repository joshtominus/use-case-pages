/**
 * Roles pagination: 10 roles per page, each row = role card (left) + 6-card grid (5 solutions + See More).
 * See More expands to show all solutions in the grid.
 */
(function () {
  const ROLES_PER_PAGE = 10;
  const INITIAL_SOLUTIONS_SHOWN = 5;

  const container = document.getElementById('roles-page-content');
  const paginationEl = document.getElementById('roles-pagination');
  if (!container || !paginationEl) return;

  const roles = window.ROLES_WITH_SOLUTIONS || [];
  let currentPage = 1;
  const totalPages = Math.max(1, Math.ceil(roles.length / ROLES_PER_PAGE));

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function renderSolutionCard(sol) {
    return '<a href="' + escapeHtml(sol.href || '#') + '" class="role-solution-card">' + escapeHtml(sol.label) + '</a>';
  }

  function renderRoleRow(role, rowIndex) {
    const solutions = role.solutions || [];
    const initialSolutions = solutions.slice(0, INITIAL_SOLUTIONS_SHOWN);
    const hasMore = solutions.length > INITIAL_SOLUTIONS_SHOWN;
    const roleId = 'role-row-' + escapeHtml(role.id);
    const rowClass = 'role-row' + (rowIndex % 2 === 1 ? ' role-row--right' : '');

    let solutionsMarkup = initialSolutions.map(renderSolutionCard).join('');
    if (hasMore) {
      solutionsMarkup +=
        '<button type="button" class="role-see-more-card" data-role-id="' + escapeHtml(role.id) + '" aria-expanded="false">' +
        'See More' +
        '</button>';
    }

    const allSolutionsMarkup = solutions.map(renderSolutionCard).join('');

    return (
      '<div class="' + rowClass + '" id="' + roleId + '" data-role-id="' + escapeHtml(role.id) + '">' +
        '<div class="role-card-cell">' +
          '<a href="' + escapeHtml(role.href || '#') + '" class="role-card">' + escapeHtml(role.label) + '</a>' +
        '</div>' +
        '<div class="role-solutions-cell">' +
          '<div class="role-solutions-grid role-solutions-grid--collapsed" data-role-id="' + escapeHtml(role.id) + '">' +
            solutionsMarkup +
          '</div>' +
          '<div class="role-solutions-grid role-solutions-grid--expanded" data-role-id="' + escapeHtml(role.id) + '" hidden>' +
            allSolutionsMarkup +
            (hasMore ? '<button type="button" class="role-show-less-card" data-role-id="' + escapeHtml(role.id) + '">Show less</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderCtaBlock() {
    return (
      '<div class="roles-cta-block" aria-label="Sign up">' +
        '<div class="roles-cta-inner">' +
          '<h3 class="roles-cta-heading">Ready to automate?</h3>' +
          '<p class="roles-cta-message">Find your use cases and build automations in minutes. Connect your apps once and let workflows run without the busywork.</p>' +
          '<a href="#" class="btn btn-primary roles-cta-btn">Sign up free</a>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPage() {
    const start = (currentPage - 1) * ROLES_PER_PAGE;
    const pageRoles = roles.slice(start, start + ROLES_PER_PAGE);
    const parts = [];
    pageRoles.forEach(function (role, i) {
      parts.push(renderRoleRow(role, i));
      if ((i + 1) === 5) {
        parts.push(renderCtaBlock());
      }
    });
    container.innerHTML = parts.join('');

    container.querySelectorAll('.role-see-more-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const roleId = btn.getAttribute('data-role-id');
        const row = document.getElementById('role-row-' + roleId);
        if (!row) return;
        const collapsed = row.querySelector('.role-solutions-grid--collapsed');
        const expanded = row.querySelector('.role-solutions-grid--expanded');
        if (collapsed && expanded) {
          collapsed.setAttribute('hidden', '');
          expanded.removeAttribute('hidden');
          btn.setAttribute('aria-expanded', 'true');
          row.classList.add('role-row--expanded');
        }
      });
    });

    container.querySelectorAll('.role-show-less-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const roleId = btn.getAttribute('data-role-id');
        const row = document.getElementById('role-row-' + roleId);
        if (!row) return;
        const collapsed = row.querySelector('.role-solutions-grid--collapsed');
        const expanded = row.querySelector('.role-solutions-grid--expanded');
        const seeMoreBtn = row.querySelector('.role-see-more-card');
        if (collapsed && expanded) {
          collapsed.removeAttribute('hidden');
          expanded.setAttribute('hidden', '');
          if (seeMoreBtn) seeMoreBtn.setAttribute('aria-expanded', 'false');
          row.classList.remove('role-row--expanded');
        }
      });
    });
  }

  function renderPagination() {
    if (totalPages <= 1) {
      paginationEl.innerHTML = '';
      paginationEl.hidden = true;
      return;
    }
    paginationEl.hidden = false;
    let html = '<div class="roles-pagination-inner">';
    if (currentPage > 1) {
      html += '<a href="#" class="roles-pagination-prev" data-page="' + (currentPage - 1) + '" aria-label="Previous page">Previous</a>';
    }
    html += '<span class="roles-pagination-pages">';
    for (let p = 1; p <= totalPages; p++) {
      if (p === currentPage) {
        html += '<span class="roles-pagination-current" aria-current="page">' + p + '</span>';
      } else {
        html += '<a href="#" class="roles-pagination-page" data-page="' + p + '">' + p + '</a>';
      }
    }
    html += '</span>';
    if (currentPage < totalPages) {
      html += '<a href="#" class="roles-pagination-next" data-page="' + (currentPage + 1) + '" aria-label="Next page">Next</a>';
    }
    html += '</div>';
    paginationEl.innerHTML = html;

    paginationEl.querySelectorAll('a[data-page]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        const page = parseInt(a.getAttribute('data-page'), 10);
        if (page >= 1 && page <= totalPages) {
          currentPage = page;
          renderPage();
          renderPagination();
          container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  renderPage();
  renderPagination();
})();
