/**
 * Build page: fake chatbot for prototype demo. Injects the contextual prompt
 * from the URL (?prompt=...) as a user message, then shows a "starting build"
 * animation so viewers understand the flow. No real API or functionality.
 */
(function () {
  function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Back button: return to previous page
  var backEl = document.getElementById('build-chat-back');
  if (backEl) {
    backEl.addEventListener('click', function (e) {
      e.preventDefault();
      if (window.history.length > 1) {
        window.history.back();
      } else if (document.referrer) {
        window.location.href = document.referrer;
      } else {
        window.location.href = '/';
      }
    });
  }

  var messagesEl = document.getElementById('build-chat-messages');
  if (!messagesEl) return;

  var params = new URLSearchParams(window.location.search);
  var prompt = params.get('prompt');

  if (!prompt || prompt.length === 0) {
    prompt = 'Help me build an automation.';
  }

  // 1. Add user message with the injected prompt
  var userBubble = document.createElement('div');
  userBubble.className = 'build-chat-msg user';
  userBubble.setAttribute('role', 'listitem');
  userBubble.textContent = prompt;
  messagesEl.appendChild(userBubble);
  userBubble.scrollIntoView({ behavior: 'smooth', block: 'end' });

  // 2. After a short delay, add bot "starting build" message with animation
  setTimeout(function () {
    var botBubble = document.createElement('div');
    botBubble.className = 'build-chat-msg bot build-starting';
    botBubble.setAttribute('role', 'listitem');
    botBubble.setAttribute('aria-live', 'polite');
    botBubble.innerHTML =
      '<span class="build-starting-label">Starting your build…</span>' +
      '<div class="build-starting-dots" aria-hidden="true">' +
      '<span></span><span></span><span></span>' +
      '</div>' +
      '<div class="build-starting-bar" aria-hidden="true">' +
      '<div class="build-starting-bar-fill"></div>' +
      '</div>';
    messagesEl.appendChild(botBubble);
    botBubble.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, 600);
})();
