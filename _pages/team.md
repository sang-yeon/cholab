---
title: "Cho Lab - Team"
layout: gridlay
excerpt: "Cho Lab: Team members"
sitemap: false
permalink: /team/
---

{% assign root = site.url | append: site.baseurl %}
<link rel="stylesheet" href="{{ root }}/css/lab-pages.css?v=6">

<div class="lab-directory" markdown="0">
  <header class="lab-heading">
    <h1 class="sr-only">Team</h1>
    <p class="directory-intro">We value curiosity, respect, and the joy of discovery. We help each other grow as scientists and engineers.</p>
    <button id="change-portraits" type="button" aria-pressed="false">Jedi Mode</button>
  </header>
  {% assign groups = 'team_members,alumni' | split: ',' %}
  {% for group in groups %}
    {% assign members = site.data[group] %}
    {% if group == 'alumni' and members.size > 0 %}<h2>Alumni</h2>{% endif %}
    <div class="directory-grid {{ group }}">
      {% for member in members %}
        {% assign portrait = member.photo | prepend: '/images/team/' | prepend: root %}
        <article class="person">
          {% if member.hover_photo %}
          <button type="button" class="portrait" data-alt-photo="{{ root }}/images/team/{{ member.hover_photo }}" data-portrait="{{ portrait }}" aria-label="Jedi Mode for {{ member.name | escape }}" aria-pressed="false">
          {% else %}
          <div class="portrait">
          {% endif %}
            <img src="{{ portrait }}" width="96" height="96" alt="{{ member.name | escape }}" style="object-position: {{ member.photo_position | default: 'center' }}; transform: scale({{ member.photo_zoom | default: 1 }});" {% if group == "alumni" %}loading="lazy"{% endif %}>
          {% if member.hover_photo %}</button>{% else %}</div>{% endif %}
          <div class="person-info">
            <h3>{{ member.name }}</h3>
            <div class="person-role">{{ member.info }}</div>
            {% if member.affiliation %}<div class="person-meta">{{ member.affiliation }}</div>{% endif %}
            {% if member.period %}<div>{{ member.period }}</div>{% endif %}
            {% if member.next %}<div>Next · {{ member.next }}</div>{% endif %}
            {% if member.email %}<div>{{ member.email }}</div>{% endif %}
            {% for i in (1..7) %}
              {% assign field = 'education' | append: i %}
              {% if member[field] %}<div class="degree">{{ member[field] | markdownify | remove: '<p>' | remove: '</p>' }}</div>{% endif %}
            {% endfor %}
          </div>
        </article>
      {% endfor %}
    </div>
  {% endfor %}
</div>
<script>
(function () {
  const toggle = document.getElementById('change-portraits');
  const portraits = Array.from(document.querySelectorAll('button.portrait'));
  function swap(button, active) {
    button.querySelector('img').src = active ? button.dataset.altPhoto : button.dataset.portrait;
    button.setAttribute('aria-pressed', String(active));
  }
  function sync() {
    const active = portraits.filter(btn => btn.getAttribute('aria-pressed') === 'true').length;
    toggle.setAttribute('aria-pressed', active === 0 ? 'false' : active === portraits.length ? 'true' : 'mixed');
    toggle.textContent = active ? 'Lab Mode' : 'Jedi Mode';
  }
  toggle.addEventListener('click', function () {
    const on = toggle.getAttribute('aria-pressed') === 'false';
    portraits.forEach(btn => swap(btn, on));
    sync();
  });
  portraits.forEach(btn => btn.addEventListener('click', function () {
    swap(btn, btn.getAttribute('aria-pressed') !== 'true');
    sync();
  }));
})();
</script>
