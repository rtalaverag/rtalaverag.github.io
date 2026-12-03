---
layout: archive
title: "CV"
permalink: /en/cv/
author_profile: true
lang_alt: /cv/
locale: en-US
---

{% include base_path %}

## Education

* PhD in Civil Engineering and Architecture. University of Granada, 2017.    
* Diploma of Advanced Studies. University of Granada, 2010. Programme in Urbanism, Spatial Planning and Environment.  
* MSc in Geographic Information Systems Management (UNIGIS). University of Girona, 2010.  
* BSc in Environmental Sciences. University of Granada, 2008.  

## Publications

  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

## Teaching

  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>

## Talks and courses

  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html %}
  {% endfor %}</ul>
