---
title: "Publications"
layout: textlay
excerpt: "Publications"
sitemap: false
permalink: /publications/
---

{% assign root = site.url | append: site.baseurl %}
{% assign papers = site.data.publications %}
{% assign years = papers | map: "year" | uniq %}

<div class="pub-list" markdown="0">
  <link rel="stylesheet" href="{{ root }}/css/publications.css?v=7">
  <nav class="pub-index" aria-label="Publication years and links">
    {% for year in years %}<a href="#year-{{ year }}">{{ year }}</a>{% endfor %}
    <a href="#patents">Patents</a>
    <a class="pub-scholar" href="https://scholar.google.com/citations?hl=en&amp;user=8RNAdMYAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>
  </nav>
  <div class="pub-key"><span><sup>+</sup> Corresponding author</span> <span><sup>*</sup> Co-first author</span></div>

  {% for pub in papers %}
    {% if forloop.first or pub.year != current_year %}
      {% assign current_year = pub.year %}
      <h2 id="year-{{ pub.year }}">{{ pub.year }}</h2>
    {% endif %}
    {% if pub.section_heading %}<h2 class="pub-section">{{ pub.section_heading }}</h2>{% endif %}

    {% assign thumb = pub.thumbnail | default: pub.image | default: pub.images.first.path %}
    {% assign panel = pub.list_panel %}
    {% assign alt = panel.alt | default: pub.list_alt | default: pub.thumbnail_alt | default: pub.image_alt | default: pub.images.first.alt | default: pub.title %}
    <article class="pub-entry{% if pub.youtube_id %} pub-with-video{% endif %}" id="paper-{{ forloop.rindex }}">
      {% if thumb %}
        <a class="pub-figure{% if pub.list_size %} pub-figure-{{ pub.list_size }}{% endif %}" href="{{ root }}/{{ pub.list_image | default: thumb }}?v=3" target="_blank" rel="noopener noreferrer" {% if pub.figure_action %}title="{{ pub.figure_action | escape }}"{% endif %} aria-label="{{ pub.figure_action | default: 'Enlarge figure' | escape }} for {{ pub.title | strip_html | escape }}">
          {% if panel %}<span class="pub-panel" style="--x:{{ panel.x }};--y:{{ panel.y }};--w:{{ panel.w }};--h:{{ panel.h }};--source:{{ panel.source_width }}">{% endif %}
          <img src="{{ root }}/{{ pub.list_preview | default: pub.list_image | default: thumb }}?v=3" alt="{{ alt | strip_html | escape }}" {% if forloop.index > 3 %}loading="lazy"{% endif %} decoding="async">
          {% if panel %}</span>{% endif %}
        </a>
      {% endif %}
      <div class="pub-info">
        <h3><span>{{ forloop.rindex }}.</span>
          {% if pub.link %}<a href="{{ pub.link | escape }}" target="_blank" rel="noopener noreferrer">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}
        </h3>
        <div class="pub-meta">
          <div class="pub-authors">{{ pub.authors }}</div>
        <div class="pub-citation">
          {% if pub.journal_name %}<strong><em>{{ pub.journal_name }}</em></strong> {{ pub.journal_info }}{% else %}<em>{{ pub.journal }}</em>{% endif %}
        </div>
        {% if pub.note %}<div class="pub-note">{{ pub.note }}</div>{% endif %}
        </div>
        <div class="pub-links">
          {% if pub.pdf %}<a href="{{ root }}/{{ pub.pdf }}" target="_blank" rel="noopener noreferrer">PDF</a>{% endif %}
          {% for extra in pub.extra_links %}
            <a href="{{ extra.url | escape }}" target="_blank" rel="noopener noreferrer" title="{{ extra.label | escape }}">{{ extra.short_label | default: extra.label | escape }}</a>
          {% endfor %}
          {% if pub.image and pub.image != thumb %}
            <a href="{{ root }}/{{ pub.image }}" target="_blank" rel="noopener noreferrer">{{ pub.image_alt | default: 'Cover' | escape }}</a>
          {% endif %}
          {% for img in pub.images %}
            {% unless img.path == thumb %}<a href="{{ root }}/{{ img.path }}" target="_blank" rel="noopener noreferrer">{{ img.short_label | default: img.alt | default: 'Highlight' | escape }}</a>{% endunless %}
          {% endfor %}
        </div>
      </div>
      {% if pub.youtube_id %}
        <div class="pub-video">
          <iframe src="https://www.youtube-nocookie.com/embed/{{ pub.youtube_id }}" title="{{ pub.title | strip_html | escape }} – Research interview" width="320" height="180" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
        </div>
      {% endif %}
    </article>
  {% else %}
    <p>No publications available.</p>
  {% endfor %}

  <h2 id="patents">US &amp; International Patents</h2>
  <div class="pub-patent">
    <h3>2. Systems and Methods for Plasmonic Lasers</h3>
    S. H. Yun, S. Cho. (2024)
  </div>
  <div class="pub-patent">
    <h3>1. Perovskite-Based Core-Shell Light-Emitting Structures and Materials, and Methods of Fabrication Thereof</h3>
    S. H. Yun, S. Cho. (2019)
  </div>
</div>
