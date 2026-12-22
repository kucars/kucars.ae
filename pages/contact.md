---
title: Contact
nav_label: Contact
permalink: /contact/
intro: We welcome research discussions with academic groups, industry and public organisations on autonomous systems, robotic sensing and physical interaction.
---

{% assign c = site.data.center %}
## Point of contact

**{{ c.contact.name }}**<br>
{{ c.contact.role }}, {{ c.short_name }}<br>
{{ c.contact.topics }}<br>
[{{ c.contact.email }}](mailto:{{ c.contact.email }})

## Address

{{ c.name }}<br>
{{ c.address[0] }}, {{ c.address[1] }}<br>
{{ c.address[2] }}
