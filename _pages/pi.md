---
title: "Sangyeon (Fred) Cho | Cho Lab"
layout: textlay
excerpt: "Sangyeon Cho, Assistant Professor of Bioengineering at Rice University."
sitemap: false
permalink: /pi/
---

{% assign root = site.url | append: site.baseurl %}
{% assign pi = site.data.pi %}
<link rel="stylesheet" href="{{ root }}/css/pi.css?v=1">
<main class="faculty" markdown="0">
  <header class="faculty-intro">
    <img class="faculty-photo" src="{{ root }}/{{ pi.photo }}" alt="{{ pi.name | escape }}">
    <div class="faculty-bio">
      <h1>{{ pi.name }}</h1>
      <p class="faculty-title">{{ pi.title }}</p>
      <p><a href="{{ pi.department_url }}">{{ pi.department }}</a>, {{ pi.institution }}</p>
      <address>
        <a href="mailto:{{ pi.email | replace: ' at ', '@' }}">{{ pi.email | replace: ' at ', '@' }}</a><br>
        {{ pi.office }}
      </address>
      {% for item in pi.links %}
        <a href="{% unless item.url contains 'http' %}{{ root }}{% endunless %}{{ item.url }}">{{ item.label }}</a>
      {% endfor %}
    </div>
    <ul class="affiliations" aria-label="Rice affiliations">
      {% for member in pi.affiliations %}
      <li>
        <a href="{{ member.url }}">{{ member.institute }}</a>
        <span>{{ member.role }}{% if member.focus %} · {{ member.focus | escape }}{% endif %}</span>
      </li>
      {% endfor %}
    </ul>
  </header>

  <div class="faculty-history">
    <section>
      <h2>Appointments</h2>
      {% for job in pi.appointments %}
      <article class="institution">
        <img class="institution-logo" src="{{ root }}/images/pi/{{ job.logo }}.png" width="48" height="48" alt="">
        <div>
          <h3>{{ job.institution }}</h3>
          {% if job.unit %}<p class="unit">{{ job.unit }}</p>{% endif %}
          <ul class="roles{% if job.roles.size > 1 %} timeline{% endif %}">
            {% for role in job.roles %}
            <li>
              <div class="position"><span>{{ role.title }}</span><span class="period">{{ role.period }}</span></div>
              {% if role.note %}<p class="role-note">{{ role.note }}</p>{% endif %}
            </li>
            {% endfor %}
          </ul>
        </div>
      </article>
      {% endfor %}
    </section>

    <section>
      <h2>Education</h2>
      {% for school in pi.education %}
      <article class="institution">
        <img class="institution-logo" src="{{ root }}/images/pi/{{ school.logo }}.png" width="48" height="48" alt="">
        <div>
          <h3>{{ school.institution }}</h3>
          <p class="degree">{{ school.degree }}</p>
          <div class="degree-meta">
            <span class="period">{{ school.period }}</span>
            <details>
              <summary>{{ school.details_label }}</summary>
              {% for note in school.details %}<p>{{ note }}</p>{% endfor %}
            </details>
          </div>
        </div>
      </article>
      {% endfor %}
    </section>

    <section class="faculty-awards">
      <h2>Selected Awards and Honors</h2>
      <ul>{% for award in pi.awards %}
        <li><span class="period">{{ award.year }}</span><span>{{ award.text }}</span></li>
      {% endfor %}</ul>
    </section>
    {% if pi.marathon %}
    <section class="running">
      <h2>Marathon</h2>
      <div class="running-story">
        <figure>
          <a href="{{ root }}/{{ pi.marathon.photo }}"><img src="{{ root }}/{{ pi.marathon.photo }}" alt="Professor Cho running the Honolulu Marathon" loading="lazy"></a>
          <figcaption>{{ pi.marathon.caption }}</figcaption>
        </figure>
        <div>
          <p>“{{ pi.marathon.quote }}”</p>
          <p class="attribution">{{ pi.marathon.quote_author }}, <em>{{ pi.marathon.quote_book }}</em></p>
          <details><summary>More about running</summary>
            {% for paragraph in pi.marathon.text %}<p>{{ paragraph }}</p>{% endfor %}
          </details>
        </div>
      </div>
    </section>
    {% endif %}
  </div>
</main>
