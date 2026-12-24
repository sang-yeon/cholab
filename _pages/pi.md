---
title: "Sangyeon (Fred) Cho | Cho Lab"
layout: textlay
excerpt: "Sangyeon Cho, Assistant Professor of Bioengineering at Rice University."
sitemap: false
permalink: /pi/
---

{% assign root = site.url | append: site.baseurl %}
{% assign pi = site.data.pi %}
<link rel="stylesheet" href="{{ root }}/css/pi.css?v=4">
<main class="faculty" markdown="0">
  <header class="faculty-intro">
    <img class="faculty-photo" src="{{ root }}/{{ pi.photo }}" width="1284" height="1243" alt="{{ pi.name | escape }}">
    <div class="faculty-bio">
      <h1>{{ pi.name | split: ", " | first }} <span lang="ko">{{ pi.name | split: ", " | last }}</span></h1>
      <p class="faculty-title"><a href="{{ pi.department_url }}">{{ pi.title }}</a></p>
      <p>CPRIT Rising Star Scholar</p>
      <p>{{ pi.institution }}</p>
      <address>{{ pi.email }}<br>{{ pi.office }}</address>
    </div>
  </header>

  <div class="faculty-history">
    <section>
      <h2>Appointments</h2>
      {% for job in pi.appointments %}
      <article class="institution">
        <div class="institution-marks{% if job.logos.size > 1 %} paired{% endif %}">
          {% for logo in job.logos %}
          <img class="institution-logo" src="{{ root }}/images/pi/institutions/{{ logo }}" width="48" height="42" alt="">
          {% endfor %}
        </div>
        <div>
          <h3>{{ job.institution }}</h3>
          {% if job.unit %}<p class="unit">{{ job.unit }}</p>{% endif %}
          <ul class="roles">
            {% for role in job.roles %}
            <li>
              <div class="position"><span>{{ role.title }}</span><span class="period">{{ role.period }}</span></div>
            </li>
            {% endfor %}
          </ul>
          {% if job.show_affiliations %}
          <div class="affiliations">
            <strong>Rice affiliations</strong>
            <ul>{% for member in pi.affiliations %}
              <li>{{ member.role }}, <a href="{{ member.url }}">{{ member.institute }}</a>{% if member.focus %} · {{ member.focus | escape }}{% endif %}</li>
            {% endfor %}</ul>
          </div>
          {% endif %}
        </div>
      </article>
      {% endfor %}
    </section>

    <section>
      <h2>Education</h2>
      {% for school in pi.education %}
      <article class="institution">
        <img class="institution-logo" src="{{ root }}/images/pi/institutions/{{ school.logo }}" width="48" height="42" alt="">
        <div>
          <h3>{{ school.institution }}</h3>
          <div class="position"><span>{{ school.degree }}</span><span class="period">{{ school.period }}</span></div>
          {% if school.honors %}<em lang="la" class="education-note">{{ school.honors | escape }}</em>{% endif %}
          {% if school.note %}<small class="education-note">{{ school.note }}</small>{% endif %}
        </div>
      </article>
      {% endfor %}
    </section>

    <section class="faculty-awards">
      <h2>Selected awards and honors</h2>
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
          <div>
            {% for paragraph in pi.marathon.text %}<p>{{ paragraph }}</p>{% endfor %}
          </div>
        </div>
      </div>
    </section>
    {% endif %}
  </div>
</main>
