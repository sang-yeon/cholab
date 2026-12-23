---
title: "Openings / Contact"
layout: textlay
excerpt: "Cho Lab: Openings and Contact"
sitemap: false
permalink: /openings/
---

{% assign root = site.url | append: site.baseurl %}
<link rel="stylesheet" href="{{ root }}/css/lab-pages.css">
{% assign openings = site.data.openings %}
{% assign contact = openings.contact %}

<div class="lab-openings" markdown="0">
  <div class="join-row">
    <section>
      <h1>Join the Cho Lab</h1>
      {% for paragraph in openings.intro %}<p>{{ paragraph }}</p>{% endfor %}
      {% for position in openings.positions %}
        <h2>{{ position.title }}</h2>
        <p>{{ position.text }}</p>
      {% endfor %}
    </section>
    <aside>
      {% if openings.hero_image %}
        {% assign team_url = openings.hero_image.file | prepend: '/images/openings/' | prepend: root %}
        <a href="{{ team_url }}"><img src="{{ team_url }}" width="1448" height="1086" alt="{{ openings.hero_image.alt | escape }}"></a>
      {% endif %}
      <div class="apply">
        <h2>{{ openings.application.heading }}</h2>
        <p>Email Prof. Cho at <a href="mailto:{{ contact.email }}">{{ contact.email }}</a> with the following materials.</p>
        <ul>{% for item in openings.application.materials %}<li>{{ item }}</li>{% endfor %}</ul>
      </div>
    </aside>
  </div>
  <section class="visit-lab" id="contact">
    <div>
      <h2>Contact</h2>
      <p><strong>{{ contact.name }}</strong><br>{{ contact.title }}, {{ contact.department }}<br>{{ contact.institution }}</p>
      <p><a href="mailto:{{ contact.email }}">{{ contact.email }}</a><br>Office {{ contact.office }}<br>{{ contact.location }}</p>
    </div>
    <iframe src="https://maps.google.com/maps?q={{ openings.map.query | url_encode }}&amp;z=15&amp;output=embed" title="{{ openings.map.title | escape }}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe>
  </section>
</div>
