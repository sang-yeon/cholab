---
title: "News"
layout: textlay
excerpt: "News"
sitemap: false
permalink: /news/
---

{% assign root = site.url | append: site.baseurl %}
<link rel="stylesheet" href="{{ root }}/css/lab-pages.css?v=10">

<link rel="stylesheet" href="{{ root }}/css/year-index.css?v=3">
<script defer src="{{ root }}/js/year-index.js?v=1"></script>

<div class="lab-news year-archive" markdown="0">
  <h1 class="sr-only">Lab news</h1>
  <nav class="year-index" aria-label="News by year">
    {% for item in site.data.news %}
      {% assign item_year = item.date | split: "." | last %}
      {% if item_year != last_link %}
        <a href="#year-{{ item_year }}">{{ item_year }}</a>
        {% assign last_link = item_year %}
      {% endif %}
    {% endfor %}
  </nav>
  <div class="year-content">
    {% assign months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec" | split: " " %}
    {% for article in site.data.news %}
      {% assign parts = article.date | split: "." %}
      {% assign month = parts[0] | minus: 1 %}
      {% assign year = parts | last %}
      {% if forloop.first or year != prior_year %}
        <h2 id="year-{{ year }}">{{ year }}</h2>
        {% assign prior_year = year %}
      {% endif %}
      <article class="update-row">
        <time datetime="{{ year }}-{{ parts[0] }}{% if parts.size == 3 %}-{{ parts[1] }}{% endif %}">{{ months[month] }}{% if parts.size == 3 %} {{ parts[1] | plus: 0 }}{% endif %}</time>
        <div class="update-body{% if article.full_width %} update-document{% endif %}">
          <div class="update-copy">
            <p>{{ article.headline }}</p>
            {% for pdf in article.pdfs %}<a href="{{ root }}/{{ pdf }}" target="_blank" rel="noopener noreferrer">View PDF</a>{% endfor %}
          </div>
          {% if article.youtube_id %}
            <iframe src="https://www.youtube-nocookie.com/embed/{{ article.youtube_id }}" title="Cho Lab research interview" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
          {% endif %}
          {% if article.full_width and article.image %}
            <figure class="news-announcement">
              <a href="{{ root }}/{{ article.image }}" target="_blank" rel="noopener noreferrer">
                <span>Open full-size announcement ↗</span>
                <img src="{{ root }}/{{ article.image }}" alt="{{ article.alt | escape }}" loading="lazy" width="1275" height="1650">
              </a>
            </figure>
          {% elsif article.image or article.images %}
            <div class="update-images{% if article.images.size > 1 %} gallery{% endif %}">
              {% if article.image %}
                <a href="{{ root }}/{{ article.image }}" target="_blank" rel="noopener noreferrer"
                   {% if article.image_width %}style="--ratio: {{ article.image_width }} / {{ article.image_height }}"{% endif %}>
                  <img loading="lazy" src="{{ root }}/{{ article.image }}" alt="{{ article.alt | escape }}"
                       {% if article.image_width %}width="{{ article.image_width }}" height="{{ article.image_height }}"{% endif %}>
                </a>
              {% endif %}
              {% for img in article.images %}
                <a href="{{ root }}/{{ img.path }}" target="_blank" rel="noopener noreferrer"
                   {% if img.image_width %}style="--ratio: {{ img.image_width }} / {{ img.image_height }}"{% endif %}>
                  <img loading="lazy" src="{{ root }}/{{ img.path }}" alt="{{ img.alt | escape }}"
                       {% if img.image_width %}width="{{ img.image_width }}" height="{{ img.image_height }}"{% endif %}>
                </a>
              {% endfor %}
            </div>
          {% endif %}
        </div>
      </article>
    {% endfor %}
  </div>
</div>
