---
layout: archive
title: "Publications"
subtitle: "Full list of peer-reviewed papers and preprints. * denotes equal contribution."
permalink: /publications/
author_profile: false
---

{% include base_path %}

{% if site.author.googlescholar %}
  <p class="pubs-scholar-note">
    Up-to-date citation metrics are available on <a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener">Google Scholar</a>.
  </p>
{% endif %}

<div class="filter-bar filter-bar--standalone" role="group" aria-label="Filter publications">
  <button type="button" class="filter-pill" data-pub-filter="selected" aria-pressed="false">Selected</button>
  <button type="button" class="filter-pill is-active" data-pub-filter="all" aria-pressed="true">All</button>
  <button type="button" class="filter-pill" data-pub-filter="streaming" aria-pressed="false">Streaming Generation</button>
  <button type="button" class="filter-pill" data-pub-filter="distillation" aria-pressed="false">Diffusion Distillation</button>
  <button type="button" class="filter-pill" data-pub-filter="visual-rl" aria-pressed="false">Visual RL</button>
  <button type="button" class="filter-pill" data-pub-filter="compression" aria-pressed="false">Representation &amp; Compression</button>
</div>

<div class="pub-list pub-list--featured">
  {% for pub in site.data.publications %}
    {% include pub-item.html pub=pub mode="featured" %}
  {% endfor %}
</div>

{% include pub-scripts.html %}
