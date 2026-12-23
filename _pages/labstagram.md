---
title: "Cho Lab - Labstagram"
layout: textlay
excerpt: "Life in the Cho Lab at Rice University, from @ricecholab."
permalink: /labstagram/
---
{% assign root = site.url | append: site.baseurl %}
<link rel="stylesheet" href="{{ root }}/css/gallery.css?v=1">
<main class="lab-gallery" aria-label="Cho Lab Instagram posts" markdown="0">
  <div class="gallery-handle">{% include instagram.html label="@ricecholab" %}</div>
  <div class="post-grid">
    {% for post in site.data.labstagram %}
      {% assign format = "p" %}
      {% if post.kind == "reel" %}{% assign format = "reel" %}{% endif %}
      <button type="button" class="open-post" aria-haspopup="dialog"
              data-id="{{ post.id | escape }}" data-format="{{ format }}"
              data-kind="{{ post.kind | escape }}" data-ratio="{{ post.ratio }}"
              aria-label="View post — {{ post.alt | escape }}">
        <img src="{{ root }}/images/labstagram/{{ post.id | escape }}.jpg" alt="{{ post.alt | escape }}"{% if forloop.index > 6 %} loading="lazy"{% endif %}>
        {% if post.kind == "album" %}<span class="album-symbol" aria-hidden="true"></span>{% endif %}
        <span class="post-caption" hidden>{{ post.caption | escape }}</span>
      </button>
    {% endfor %}
  </div>
  <dialog class="post-viewer" aria-label="Instagram post">
    <div class="post-toolbar">
      <button type="button" data-move="-1" aria-label="Previous post">‹</button>
      <span aria-live="polite" class="post-position"></span>
      <button type="button" data-move="1" aria-label="Next post">›</button>
      <button type="button" class="post-close" aria-label="Close post" autofocus>×</button>
    </div>
    <div class="post-details">
      <div class="post-media"></div>
      <div class="post-text">
        <strong>@ricecholab</strong>
        <p></p>
        <a class="post-source" href="https://www.instagram.com/ricecholab/">View on Instagram ↗</a>
      </div>
    </div>
  </dialog>
</main>
<script defer src="{{ root }}/js/gallery.js?v=1"></script>
