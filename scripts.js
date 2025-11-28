// simple search-demo (client-side filter by title/excerpt)
document.addEventListener('DOMContentLoaded', function () {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');

  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const query = searchInput.value.trim().toLowerCase();
      if (!query) {
        // simple UX: highlight or return
        searchInput.focus();
        return;
      }
      // naive client-side search: find first post that matches
      const posts = Array.from(document.querySelectorAll('.post-card'));
      const found = posts.find(p => {
        const title = p.querySelector('h3').innerText.toLowerCase();
        const excerpt = p.querySelector('.excerpt') ? p.querySelector('.excerpt').innerText.toLowerCase() : '';
        return title.includes(query) || excerpt.includes(query);
      });
      if (found) {
        found.scrollIntoView({ behavior: 'smooth', block: 'center' });
        found.style.outline = '3px solid rgba(245,180,0,0.17)';
        setTimeout(() => found.style.outline = '', 2200);
      } else {
        alert('No posts found for: ' + query);
      }
    });
  }
});
