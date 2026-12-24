---
permalink: /
title: "Xingtong Ge"
homepage: true
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}
{% assign author = site.author %}

<!-- ═══════════════ HERO ═══════════════ -->
<section class="hero-profile" itemscope itemtype="http://schema.org/Person">
  <div class="hero-profile__text">
    <div class="hero-profile__heading">
      <h1 class="hero-profile__name" itemprop="name">{{ author.name }}</h1>
      {% if author.bio %}
        <span class="hero-profile__motto">{{ author.bio }}</span>
      {% endif %}
    </div>

    <p class="hero-profile__affiliation">
      <span class="hero-affil-seg">Ph.D. Candidate @ <strong>HKUST</strong></span>
      <span class="hero-dot">·</span>
      <span class="hero-affil-seg">Research Intern @ <a href="https://hunyuan.tencent.com/" target="_blank" rel="noopener">Tencent Hunyuan</a></span>
      <span class="hero-dot">·</span>
      <span class="hero-affil-seg">Hong Kong</span>
    </p>

    <p class="hero-profile__bio">
      I am a Ph.D. candidate in Electronic and Computer Engineering at the <strong>Hong Kong University of Science and Technology (HKUST)</strong> since Fall 2025. Prior to joining HKUST, I received my M.S. in Software Engineering (2024) and B.S. in Computer Science (2022) from <strong>Beijing Institute of Technology</strong>, and worked at SenseTime Research.
    </p>

    <div class="hero-interests">
      <div class="hero-interest">
        <span class="hero-interest__label">Diffusion / Flow Distillation</span>
        <span class="hero-interest__desc">Distribution matching and context-aware training for fast image and video generation.</span>
      </div>
      <div class="hero-interest">
        <span class="hero-interest__label">Post-training &amp; Visual RL</span>
        <span class="hero-interest__desc">Reinforcement learning and preference optimization for diffusion, flow, and autoregressive video models.</span>
      </div>
      <div class="hero-interest">
        <span class="hero-interest__label">Neural Representation &amp; Compression</span>
        <span class="hero-interest__desc">Image/video compression, Gaussian splatting, and task-aware coding.</span>
      </div>
    </div>

    <p class="hero-profile__personal">
      Outside research, I enjoy running 🏃, football ⚽️, and cheering for Barça 🔴🔵.
      Feel free to reach out at <a href="mailto:{{ author.email }}">{{ author.email }}</a>.
    </p>

    <div class="hero-links" aria-label="External profiles">
      {% if author.email %}
        <a class="hero-link" href="mailto:{{ author.email }}">
          <i class="fas fa-envelope" aria-hidden="true"></i><span>Email</span>
        </a>
      {% endif %}
      {% if author.googlescholar %}
        <a class="hero-link" href="{{ author.googlescholar }}" target="_blank" rel="noopener">
          <i class="ai ai-google-scholar" aria-hidden="true"></i><span>Scholar</span>
        </a>
      {% endif %}
      {% if author.github %}
        <a class="hero-link" href="https://github.com/{{ author.github }}" target="_blank" rel="noopener">
          <i class="fab fa-github" aria-hidden="true"></i><span>GitHub</span>
        </a>
      {% endif %}
      {% if author.linkedin %}
        <a class="hero-link" href="https://www.linkedin.com/in/{{ author.linkedin }}" target="_blank" rel="noopener">
          <i class="fab fa-linkedin" aria-hidden="true"></i><span>LinkedIn</span>
        </a>
      {% endif %}
      {% if author.instagram %}
        <a class="hero-link" href="https://instagram.com/{{ author.instagram }}" target="_blank" rel="noopener">
          <i class="fab fa-instagram" aria-hidden="true"></i><span>Instagram</span>
        </a>
      {% endif %}
      {% if author.xiaohongshu %}
        <a class="hero-link hero-link--rednote" href="{{ author.xiaohongshu }}" target="_blank" rel="noopener">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="hero-link__svg" aria-hidden="true"><rect class="xhs-bg" width="24" height="24" rx="5" fill="currentColor"/><svg x="2" y="2" width="20" height="20" viewBox="0 0 24 24"><path class="xhs-fg" fill="#ffffff" d="M22.405 9.879c.002.016.01.02.07.019h.725a.797.797 0 0 0 .78-.972.794.794 0 0 0-.884-.618.795.795 0 0 0-.692.794c0 .101-.002.666.001.777zm-11.509 4.808c-.203.001-1.353.004-1.685.003a2.528 2.528 0 0 1-.766-.126.025.025 0 0 0-.03.014L7.7 16.127a.025.025 0 0 0 .01.032c.111.06.336.124.495.124.66.01 1.32.002 1.981 0 .01 0 .02-.006.023-.015l.712-1.545a.025.025 0 0 0-.024-.036zM.477 9.91c-.071 0-.076.002-.076.01a.834.834 0 0 0-.01.08c-.027.397-.038.495-.234 3.06-.012.24-.034.389-.135.607-.026.057-.033.042.003.112.046.092.681 1.523.787 1.74.008.015.011.02.017.02.008 0 .033-.026.047-.044.147-.187.268-.391.371-.606.306-.635.44-1.325.486-1.706.014-.11.021-.22.03-.33l.204-2.616.022-.293c.003-.029 0-.033-.03-.034zm7.203 3.757a1.427 1.427 0 0 1-.135-.607c-.004-.084-.031-.39-.235-3.06a.443.443 0 0 0-.01-.082c-.004-.011-.052-.008-.076-.008h-1.48c-.03.001-.034.005-.03.034l.021.293c.076.982.153 1.964.233 2.946.05.4.186 1.085.487 1.706.103.215.223.419.37.606.015.018.037.051.048.049.02-.003.742-1.642.804-1.765.036-.07.03-.055.003-.112zm3.861-.913h-.872a.126.126 0 0 1-.116-.178l1.178-2.625a.025.025 0 0 0-.023-.035l-1.318-.003a.148.148 0 0 1-.135-.21l.876-1.954a.025.025 0 0 0-.023-.035h-1.56c-.01 0-.02.006-.024.015l-.926 2.068c-.085.169-.314.634-.399.938a.534.534 0 0 0-.02.191.46.46 0 0 0 .23.378.981.981 0 0 0 .46.119h.59c.041 0-.688 1.482-.834 1.972a.53.53 0 0 0-.023.172.465.465 0 0 0 .23.398c.15.092.342.12.475.12l1.66-.001c.01 0 .02-.006.023-.015l.575-1.28a.025.025 0 0 0-.024-.035zm-6.93-4.937H3.1a.032.032 0 0 0-.034.033c0 1.048-.01 2.795-.01 6.829 0 .288-.269.262-.28.262h-.74c-.04.001-.044.004-.04.047.001.037.465 1.064.555 1.263.01.02.03.033.051.033.157.003.767.009.938-.014.153-.02.3-.06.438-.132.3-.156.49-.419.595-.765.052-.172.075-.353.075-.533.002-2.33 0-4.66-.007-6.991a.032.032 0 0 0-.032-.032zm11.784 6.896c0-.014-.01-.021-.024-.022h-1.465c-.048-.001-.049-.002-.05-.049v-4.66c0-.072-.005-.07.07-.07h.863c.08 0 .075.004.075-.074V8.393c0-.082.006-.076-.08-.076h-3.5c-.064 0-.075-.006-.075.073v1.445c0 .083-.006.077.08.077h.854c.075 0 .07-.004.07.07v4.624c0 .095.008.084-.085.084-.37 0-1.11-.002-1.304 0-.048.001-.06.03-.06.03l-.697 1.519s-.014.025-.008.036c.006.01.013.008.058.008 1.748.003 3.495.002 5.243.002.03-.001.034-.006.035-.033v-1.539zm4.177-3.43c0 .013-.007.023-.02.024-.346.006-.692.004-1.037.004-.014-.002-.022-.01-.022-.024-.005-.434-.007-.869-.01-1.303 0-.072-.006-.071.07-.07l.733-.003c.041 0 .081.002.12.015.093.025.16.107.165.204.006.431.002 1.153.001 1.153zm2.67.244a1.953 1.953 0 0 0-.883-.222h-.18c-.04-.001-.04-.003-.042-.04V10.21c0-.132-.007-.263-.025-.394a1.823 1.823 0 0 0-.153-.53 1.533 1.533 0 0 0-.677-.71 2.167 2.167 0 0 0-1-.258c-.153-.003-.567 0-.72 0-.07 0-.068.004-.068-.065V7.76c0-.031-.01-.041-.046-.039H17.93s-.016 0-.023.007c-.006.006-.008.012-.008.023v.546c-.008.036-.057.015-.082.022h-.95c-.022.002-.028.008-.03.032v1.481c0 .09-.004.082.082.082h.913c.082 0 .072.128.072.128V11.19s.003.117-.06.117h-1.482c-.068 0-.06.082-.06.082v1.445s-.01.068.064.068h1.457c.082 0 .076-.006.076.079v3.225c0 .088-.007.081.082.081h1.43c.09 0 .082.007.082-.08v-3.27c0-.029.006-.035.033-.035l2.323-.003c.098 0 .191.02.28.061a.46.46 0 0 1 .274.407c.008.395.003.79.003 1.185 0 .259-.107.367-.33.367h-1.218c-.023.002-.029.008-.028.033.184.437.374.871.57 1.303a.045.045 0 0 0 .04.026c.17.005.34.002.51.003.15-.002.517.004.666-.01a2.03 2.03 0 0 0 .408-.075c.59-.18.975-.698.976-1.313v-1.981c0-.128-.01-.254-.034-.38 0 .078-.029-.641-.724-.998z"/></svg></svg><span>RedNote</span>
        </a>
      {% endif %}
      <a class="hero-link" href="{{ base_path }}/cv/">
        <i class="fas fa-file-pdf" aria-hidden="true"></i><span>CV</span>
      </a>
    </div>
  </div>

  <div class="hero-profile__photo">
    <img src="{{ author.avatar | prepend: '/images/' | prepend: base_path }}" alt="{{ author.name }}" itemprop="image">
  </div>
</section>

<!-- ═══════════════ RESEARCH ═══════════════ -->
<section class="home-section" id="research">
  <div class="section-head">
    <div>
      <h2 class="section-title">Research</h2>
      <p class="section-note">* denotes equal contribution</p>
    </div>
    <div class="filter-bar" role="group" aria-label="Filter publications">
      <button type="button" class="filter-pill is-active" data-pub-filter="selected" aria-pressed="true">Selected</button>
      <button type="button" class="filter-pill" data-pub-filter="all" aria-pressed="false">All</button>
      <button type="button" class="filter-pill" data-pub-filter="streaming" aria-pressed="false">Streaming Generation</button>
      <button type="button" class="filter-pill" data-pub-filter="distillation" aria-pressed="false">Diffusion Distillation</button>
      <button type="button" class="filter-pill" data-pub-filter="visual-rl" aria-pressed="false">Visual RL</button>
      <button type="button" class="filter-pill" data-pub-filter="compression" aria-pressed="false">Representation &amp; Compression</button>
    </div>
  </div>

  <div class="pub-list pub-list--featured">
    {% for pub in site.data.publications %}
      {% if pub.featured %}
        {% include pub-item.html pub=pub mode="featured" %}
      {% else %}
        {% include pub-item.html pub=pub mode="featured" hidden=true %}
      {% endif %}
    {% endfor %}
  </div>
</section>

<!-- ═══════════════ WRITING ═══════════════ -->
{% if site.posts.size > 0 %}
<section class="home-section" id="writing">
  <div class="section-head">
    <h2 class="section-title">Writing</h2>
    <a class="section-more" href="{{ base_path }}/year-archive/">All posts <i class="fas fa-arrow-right" aria-hidden="true"></i></a>
  </div>

  <ul class="writing-list">
    {% for post in site.posts limit:3 %}
      {% assign clean_excerpt = post.excerpt | strip_html | strip %}
      <li class="writing-item">
        <a class="writing-item__link" href="{{ base_path }}{{ post.url }}">
          <time class="writing-item__date" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y-%m" }}</time>
          <div class="writing-item__main">
            <span class="writing-item__title">{{ post.title }}</span>
            {% if clean_excerpt != "" %}
              <span class="writing-item__excerpt">{{ clean_excerpt | truncate: 110 }}</span>
            {% endif %}
          </div>
          <i class="fas fa-arrow-right writing-item__arrow" aria-hidden="true"></i>
        </a>
      </li>
    {% endfor %}
  </ul>
</section>
{% endif %}

<!-- ═══════════════ EXPERIENCE ═══════════════ -->
<section class="home-section" id="experience">
  <div class="section-head">
    <h2 class="section-title">Experience</h2>
  </div>

  <ul class="timeline">
    <li class="timeline__item is-current">
      <div class="timeline__logo">
        <img src="{{ base_path }}/images/logos/hunyuan.svg" alt="Tencent Hunyuan" loading="lazy">
      </div>
      <div class="timeline__content">
        <div class="timeline__header">
          <a class="timeline__org" href="https://hunyuan.tencent.com/" target="_blank" rel="noopener">Tencent Hunyuan</a>
          <span class="timeline__date"><span class="timeline__current-dot" aria-hidden="true"></span>Aug 2026 – Present</span>
        </div>
        <div class="timeline__role">Research Intern</div>
      </div>
    </li>
    <li class="timeline__item">
      <div class="timeline__logo">
        <img class="timeline__logo-img--invert-dark" src="{{ base_path }}/images/logos/vivix.svg" alt="Vivix AI" loading="lazy">
      </div>
      <div class="timeline__content">
        <div class="timeline__header">
          <a class="timeline__org" href="https://vivix.ai/" target="_blank" rel="noopener">Vivix AI</a>
          <span class="timeline__date">Sep 2025 – Aug 2026</span>
        </div>
        <div class="timeline__role">Research Intern (Early Team Member)</div>
        <p class="timeline__desc">Core contributor to streaming generation training for <a href="https://vivix.ai/model/vivix-a1" target="_blank" rel="noopener">Vivix-A1</a>, working on few&#8209;step distillation and real&#8209;time autoregressive post&#8209;training (Salt, Salt++).</p>
      </div>
    </li>
    <li class="timeline__item timeline__item--multi">
      <div class="timeline__logo">
        <img src="{{ base_path }}/images/logos/sensetime.png" alt="SenseTime Research" loading="lazy">
      </div>
      <div class="timeline__content">
        <div class="timeline__header">
          <span class="timeline__org">SenseTime Research</span>
        </div>
        <div class="timeline__subroles">
          <div class="timeline__subrole">
            <span class="timeline__role">Algorithm Researcher, Basemodel Group</span>
            <span class="timeline__date">Jul 2024 – Aug 2025</span>
          </div>
          <div class="timeline__subrole">
            <span class="timeline__role">Research Intern, Basemodel Group</span>
            <span class="timeline__date">Feb 2024 – Jul 2024</span>
          </div>
          <div class="timeline__subrole">
            <span class="timeline__role">Research Intern, ISP &amp; Codec Group</span>
            <span class="timeline__date">May 2023 – Jan 2024</span>
          </div>
        </div>
      </div>
    </li>
  </ul>
</section>

<!-- ═══════════════ EDUCATION ═══════════════ -->
<section class="home-section" id="education">
  <div class="section-head">
    <h2 class="section-title">Education</h2>
  </div>

  <ul class="timeline">
    <li class="timeline__item is-current">
      <div class="timeline__logo">
        <img class="timeline__logo-img--invert-dark" src="{{ base_path }}/images/logos/hkust.svg" alt="HKUST" loading="lazy">
      </div>
      <div class="timeline__content">
        <div class="timeline__header">
          <span class="timeline__org">The Hong Kong University of Science and Technology (HKUST)</span>
          <span class="timeline__date"><span class="timeline__current-dot" aria-hidden="true"></span>Aug 2025 – Present</span>
        </div>
        <div class="timeline__role">Ph.D. Candidate, Electronic and Computer Engineering</div>
      </div>
    </li>
    <li class="timeline__item timeline__item--multi">
      <div class="timeline__logo">
        <img src="{{ base_path }}/images/logos/bit.svg" alt="Beijing Institute of Technology" loading="lazy">
      </div>
      <div class="timeline__content">
        <div class="timeline__header">
          <span class="timeline__org">Beijing Institute of Technology (BIT)</span>
        </div>
        <div class="timeline__subroles">
          <div class="timeline__subrole">
            <span class="timeline__role">M.S. in Software Engineering</span>
            <span class="timeline__date">Sep 2022 – Jun 2024</span>
          </div>
          <div class="timeline__subrole">
            <span class="timeline__role">B.S. in Computer Science</span>
            <span class="timeline__date">Sep 2018 – Jun 2022</span>
          </div>
        </div>
      </div>
    </li>
    <li class="timeline__item is-subtle">
      <div class="timeline__logo">
        <img src="{{ base_path }}/images/logos/sjzez.png" alt="Shijiazhuang No.2 Middle School" loading="lazy">
      </div>
      <div class="timeline__content">
        <div class="timeline__header">
          <span class="timeline__org">Shijiazhuang No.2 Middle School (South Campus)</span>
          <span class="timeline__date">Sep 2015 – Jun 2018</span>
        </div>
        <div class="timeline__role">High School Diploma</div>
      </div>
    </li>
  </ul>
</section>

{% include pub-scripts.html %}
