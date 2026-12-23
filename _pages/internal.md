---
title: "Internal"
layout: textlay
excerpt: "Cho Lab Internal Resources"
sitemap: false
permalink: /internal/
---

<main class="internal-page" markdown="0">
  {% assign folder = site.data.internal.main_folder %}
  {% if folder %}
  <header class="internal-folder">
    <h1>{% if folder.url %}<a href="{{ folder.url | escape }}" target="_blank" rel="noopener noreferrer">{{ folder.title }} ↗</a>{% else %}{{ folder.title }}{% endif %}</h1>
    {% for paragraph in site.data.internal.intro %}<p>{{ paragraph }}</p>{% endfor %}
  </header>
  {% endif %}
  <div class="internal-grid">
    {% for item in site.data.internal.resources %}
    <section>
      <div class="resource-heading">
        <h2>{% if item.url %}<a href="{{ item.url | escape }}" target="_blank" rel="noopener noreferrer">{{ item.title }} ↗</a>{% else %}{{ item.title }}{% endif %}</h2>
        {% unless item.url %}<span class="internal-inprep">In preparation</span>{% endunless %}
      </div>
      {% if item.description %}<p>{{ item.description }}</p>{% endif %}
    </section>
    {% endfor %}
  </div>
</main>
