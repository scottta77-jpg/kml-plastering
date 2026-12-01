# KML Plastering Solutions | Copy and SEO map for Antigravity

Prepared 30 November 2026. Implement in the **separate KML project** using the live S.T. site as the structural reference and KML's existing website as the business source. This file contains the replacement copy, routing decisions and launch checks.

- **Business source** [kmlplastering.co.uk](https://kmlplastering.co.uk/), [services](https://kmlplastering.co.uk/plastering-in-colchester/) and [contact](https://kmlplastering.co.uk/contact-us/).
- **Structural reference** [S.T. Plastering & Rendering](https://stplastering.vercel.app/).
- **Visual reference** Use the latest KML desktop and mobile concepts. Keep the established layout, typography hierarchy, interior plastering image treatment, desktop quote card and mobile hamburger and action bar. The latest “Every Time” treatment uses deep indigo with a white outline and fine white strokes inside. Keep the accented stars and ticks in the promo bar's indigo. Build all copy, form and controls as HTML, with the brush lettering as styled text or an accessible local asset. Use the preview images as design references.

## 1. Business facts and scope

| Field | Use in the KML build | Evidence or action |
| --- | --- | --- |
| Public trading name | KML Plastering Solutions | KML home, services and contact |
| Base and coverage | Based in Colchester. Serving customers across Essex and Suffolk. Ask for the postcode to check availability. | KML home, services and contact. Use these areas across site copy. Confirm individual towns before listing them or creating location pages. |
| Phone | 07468 585240, link as `tel:+447468585240` | KML home and contact |
| Email | kmlplastering@yahoo.co.uk, link as `mailto:kmlplastering@yahoo.co.uk` | Published email links on KML home and contact. Confirm the receiving inbox before enabling live form delivery. |
| Customers | Homeowners and businesses | KML services |
| Quotes | Free quotes | KML home and contact |
| Core services | Plastering and repairs, skimming, dry lining, internal and external rendering, traditional lime plastering, float and set, coving and cornice work. | KML services |
| Additional service | Damp proofing and tanking. Use enquiry-led wording, with further details subject to inspection. | KML services |
| Render options | Traditional sand-and-cement renders, including mixes with lime, and silicone or acrylic finishes where suitable. | KML services. Confirm the proposed system on an individual job. |
| Reviews | Link to the KML [Google Reviews listing](https://g.page/kmlplastering?we). Use sourced feedback summaries in the existing carousel. | KML's homepage links to Google and publishes MyBuilder feedback. Use the [MyBuilder profile](https://www.mybuilder.com/profile/kml_plastering_solutions) only if a manual check confirms that the public profile actually renders. |
| Address, opening hours, social handles, WhatsApp, credentials and insurance specifics | Add only from Kevin's confirmed current information. Use Colchester as the public location for now. | Kevin is named in the published KML feedback and MyBuilder listing. The email address above is also the provisional privacy contact. |

Use British English. Write as KML using “we”. Keep the existing component hierarchy and roughly the same lengths in comparable slots. Keep cards around one or two sentences, with room to wrap naturally on mobile. Preserve S.T.'s live site, domain, repository configuration and integrations. Work in the KML copy of the project.

### What the live audit found

The S.T. navigation and rendered HTML exposed the home page, contact, gallery, blog, three service page layouts and six article slots. `/external-wall-insulation/` resolved to `/dry-lining/` and displays dry-lining content. The S.T. `/case-studies/`, `/ewi/`, `/privacy-policy/`, `/robots.txt` and `/sitemap.xml` requests returned 404. The crawled S.T. pages lacked canonical tags and JSON-LD in their HTML. They carried S.T. Open Graph data, legacy author and publication metadata and S.T. contact links. Image elements already carried alt attributes in the crawl, including S.T. project names and locations that must be replaced when images change. The template contains Contact Form 7 form markup. Use its visual layout, then verify a KML-specific delivery path.

KML's existing production sitemap lists three public pages: `/`, `/plastering-in-colchester/` and `/contact-us/`. Preserve all three. Treat sitemap entries as the starting set and check Search Console and backlink data for additional legacy URLs if production access becomes available.

## 2. Route and component map

All destinations below apply to KML only. Retain trailing slashes consistently on page routes. The existing KML URLs above should return 200 at cutover. Reuse the matching S.T. layouts shown here.

| S.T. template path or component | KML route | Build instruction |
| --- | --- | --- |
| `/` | `/` | Keep homepage section order, desktop form and mobile action bar. Swap all text, projects, links and logos using this document. |
| Services dropdown | `/plastering-in-colchester/` | Keep the existing KML services URL as a directory. Link the dropdown parent to it and list the four service pages beneath. |
| `/plastering/` | `/plastering/` | Use the plastering service layout. Retain `#finishing-touches` for coving. Add `#tanking` for the small damp-proofing enquiry block. |
| `/dry-lining/` | `/dry-lining/` | Use one dry-lining page. Remove old external wall insulation labels and flows. |
| `/external-wall-insulation/` alias | `/dry-lining/` | If the alias is inherited by KML, keep a single permanent redirect to dry lining. Remove any inherited `/ewi/` links. |
| `/silicone-render/` | `/rendering/` | Broaden this layout to reflect KML's traditional, silicone and acrylic options. If the old path is inherited, redirect it permanently to `/rendering/`. Use `/rendering/#silicone-render` for the menu/FAQ links that specifically mean silicone. |
| Reuse the plastering service layout | `/lime-plastering/` | Dedicated page for documented traditional work. |
| `/gallery/` and homepage project cards | `/gallery/` | Keep the gallery grid, lightbox and project cards. Use the KML project sections and anchors below. No separate case study route is needed. |
| `/contact-us/` | `/contact-us/` | Keep the current KML URL. Host the working contact form at `#quote` when connected. |
| `/blog/` | `/blog/` | Keep a six-card guides layout and use the articles in section 9. |
| `/how-exterior-render-protects-your-home/` | Same path | Replace copy and imagery with guide 4. |
| `/pebbledash-render-solutions/` | Same path | Replace content with guide 5. Treat this as an advice article and link it to the rendering service. |
| `/colours-for-rendering/` | Same path | Replace content with guide 6. |
| `/how-long-does-silicone-render-last/` | `/rendering/#silicone-render` | Retire inherited article. Reuse the layout for guide 1 at `/when-can-you-paint-new-plaster/`. If the old path already exists on KML, redirect it to the rendering page. |
| `/how-silicone-render-is-applied/` | `/rendering/#silicone-render` | Retire inherited article. Reuse layout for guide 2 at `/dry-lining-vs-skimming/`. If already live on KML, redirect to the rendering page. |
| `/is-silicone-render-right-for-your-home/` | `/rendering/#silicone-render` | Retire inherited article. Reuse layout for guide 3 at `/lime-plaster-in-older-homes/`. If already live on KML, redirect to the rendering page. |
| New utility page | `/privacy-policy/` | Render KML's approved privacy notice and link to it near any form. See section 10. |

If an inherited route was never public on KML and is absent from the KML build, no redirect is necessary. Remove predecessor routes from the KML sitemap, menus, related-post widgets and site search. Keep `/#areas` and use `/#pbr-quote` for the homepage quote card where it is visible and functional. Use `/contact-us/#quote` for site-wide quote links on a connected build. Follow the phone/email fallback in section 10 until the form is ready.

## 3. Shared headers, footer, actions and labels

| Slot | Copy or value | Destination or behaviour |
| --- | --- | --- |
| Promo strip | GET IN TOUCH FOR A QUOTE | `/contact-us/#quote` once connected. Otherwise `/contact-us/`. |
| Desktop promo strip secondary text, if present | KML PLASTERING SOLUTIONS | Plain text. Social and mail icons go to verified destinations only. Use the linked Google Reviews destination or omit the unverified social icon. |
| Brand/logo link | KML Plastering Solutions home | `/`. Use the approved KML roofline logo. |
| Main navigation | Services · Gallery · Blog · Contact | `/plastering-in-colchester/` · `/gallery/` · `/blog/` · `/contact-us/`. |
| Services dropdown | All Services · Plastering · Dry Lining · Rendering · Lime Plastering · Coving & Finishing | Directory, four services, and `/plastering/#finishing-touches` respectively. |
| Mobile menu | Open menu / Close menu | Accessible hamburger, focus management and menu state. Use the same links as desktop. |
| Mobile action bar | Call Us · Request a Quote | `tel:+447468585240` · contact quote destination. Keep the fixed split bar. Account for the safe area and reserve bottom padding. |
| Main quote CTA | Get a quote | Home desktop `#pbr-quote` when usable. Else use the contact fallback. |
| Gallery CTA | View our work | `/gallery/`. |
| Location link | Areas We Cover | `/#areas`. |
| Footer summary | Plastering, dry lining, rendering and traditional lime work in Colchester, Essex and Suffolk. | Text |
| Footer menu columns | Services · Areas We Cover · Get in Touch | Link service names to their destinations. Area entries are Colchester, Essex and Suffolk, each leading to `/#areas` until distinct pages are justified. Contact column contains business phone, email, Google Reviews and Privacy Notice, once live. |
| Footer credit | © {current year} KML Plastering Solutions. | Retain “Built by Cornerstone Digital” only if part of the agreed site credit, linked to `https://cornerstonedg.com/`. |
| Shared accessibility labels | Skip to content · Call KML Plastering Solutions · Email KML Plastering Solutions · Open project photo · Close gallery | Use descriptive labels on icon-only controls. Hide decorative icons and stars from assistive technology. |
| Empty search, if retained | No results found. Try a different search or browse our services. | Link to `/plastering-in-colchester/`. Remove inherited search if it is a dead WordPress form with no working search backend. |
| 404 | Page not found | Body: “This page may have moved. Browse our services or get in touch and we’ll help you find what you need.” Buttons: “View services” and “Contact us”. Return HTTP 404. |

## 4. Homepage copy

### Hero

| Slot | Final copy |
| --- | --- |
| Trust line | Quality work you can trust |
| H1 line 1 | PLASTERING |
| H1 line 2 | PERFECTION |
| Script accent | Every Time |
| Intro | KML Plastering Solutions provides plastering and skimming, from patch repairs to full-room finishes. |
| Four ticks | Smooth walls and ceilings · Patch repairs and full-room skimming · Friendly, professional service · Request a quote for your project |
| Buttons | Get a quote · View our work |
| Form card title | Request a plastering quote |
| Form card intro | Tell us about your project and we’ll be in touch. |
| Trust shield | QUALITY WORK / YOU CAN / TRUST |
| Under form | Prefer to talk? Call 07468 585240. |

Keep the visual heading from the KML mockup. Use real HTML for `Plastering Perfection` so the words stay separated in the accessible heading. Keep “Every Time” visually outlined as approved. Treat the hero and shield stars as decorative. Any numeric rating or review count needs separately verified, current provenance. Put the local intent in the title, intro section and area block.

### Your local plasterer in Colchester

KML Plastering Solutions is based in Colchester and works across Essex and Suffolk. We help homeowners and businesses with skimming, plaster repairs, dry lining and rendering, as well as traditional lime plastering and coving.

Whether you’re getting a single room ready to decorate or planning a larger refurbishment, tell us what stage you’re at. We’ll talk through the condition of the surfaces, the finish you want and how the work fits around the rest of your project.

CTA: **Get a free quote**.

### Our services

Use the existing card grid and the same cards on the services directory where relevant. The first four are the main homepage cards. If the template has a separate finishing card, use the coving card there. The directory carries the complete grid.

| Card | Text | Link |
| --- | --- | --- |
| Plastering & Skimming | Fresh skim coats, patch repairs and re-plastering for walls and ceilings, from one room to a larger refurbishment. | `/plastering/` |
| Dry Lining | Plasterboard for walls, ceilings and partitions, with skimming where the project calls for it. | `/dry-lining/` |
| Rendering | Traditional and modern render finishes for internal and external walls, chosen to suit the property and its condition. | `/rendering/` |
| Traditional Lime Plastering | Lime plaster repairs and renewed finishes for period homes and traditional wall and ceiling backgrounds. | `/lime-plastering/` |
| Coving & Cornice | Coving and cornice fitting to finish a room or tie in with its existing details. | `/plastering/#finishing-touches` |
| Damp Proofing & Tanking | Tell us where you’re seeing damp and what work has already been carried out so we can discuss suitable next steps. | `/plastering/#tanking` |

### How a project works

1. **Discuss and quote.** Tell us the postcode, what needs doing and when you’re aiming to start. We’ll discuss the work and arrange a visit if one is needed for the quote.
2. **Prepare the surfaces.** We check the background, agree what needs attention and protect nearby surfaces before work begins.
3. **Apply the finish.** We carry out the agreed plastering, boarding or rendering, paying attention to edges, corners and junctions.
4. **Tidy and hand over.** We tidy the work area and explain what needs to happen before decorating, tiling or the next trade starts.

### Recent projects

**H2** Plastering and rendering projects  
**Intro** See how different finishes come together, from a boarded and skimmed barn conversion to traditional lime work and exterior rendering.  
**Cards** “Barn conversion plastering”, “Traditional lime plaster restoration” and “External sand-and-cement render”. Link to the matching gallery anchors in section 8. Use only KML-approved project photos.  
**CTA** See the full gallery.

### Why choose KML

**H2** Plastering and rendering in Colchester  
**Eyebrow** Why choose KML  
**Body** Preparation matters on a ceiling patch just as much as it does on a full renovation. We look at what’s already on the wall or ceiling and explain which finish makes sense for the job. You’ll know what the quote covers before work starts and what to expect once it’s finished.

If the inherited homepage has partner or manufacturer logos, remove the S.T. set and reflow the section unless KML supplies approved names and logos with a reason to show them.

### Customer feedback

**H2** What our customers say  
**Intro** Read feedback from customers who have used KML for skimming, plaster repairs and renovation work.  
**CTA** Read our Google reviews. Link to the KML listing above.

Use these concise summaries as review cards, in the existing carousel style. Label them “Review summary” or use the title and summary format without quotation marks. They are paraphrases of reviews reproduced on KML's current homepage.

| Card title | Summary | Attribution displayed on KML's site |
| --- | --- | --- |
| Kitchen and diner skim | The customer was pleased with the skim and singled out the quality of the finish and the communication throughout the job. | frazer_29 · MyBuilder |
| Conservatory ceiling | The customer appreciated Kevin’s suggestions for the tricky areas and said the work was carried out conscientiously and tidily. | samjuniper · MyBuilder |
| Ceiling repair | The customer reported that Kevin arrived on time, repaired a hole in the ceiling and left the room clean. | trevor34581 · MyBuilder |
| Ceiling skimming | The customer was happy enough with the finished ceiling and how tidy the room was to ask Kevin about further ceilings. | ted_505 · MyBuilder |

### Service summary and areas

**H2** Plastering and rendering services  
**Body** From preparing walls for decoration to renewing an exterior finish, we’ll help you choose a starting point. If you’re unsure whether to repair, re-skim or board a surface, send us a few details and photos by email. We can then discuss the options for your property.  
**Links** Plastering & Skimming · Rendering · Dry Lining · Traditional Lime Plastering.

**H2** Areas we cover  
**Eyebrow** Based in Colchester  
**Body** We’re based in Colchester and take on work across Essex and Suffolk. Tell us the property postcode when you enquire so we can check availability for the location and the work you need.  
**CTA** Check your area.

### Homepage FAQs

| Question | Answer |
| --- | --- |
| Where do you take on work? | We’re based in Colchester and work across Essex and Suffolk. Send the property postcode and a brief description and we’ll let you know whether we can take on the work. |
| What type of render do you offer? | We offer traditional sand-and-cement render, including mixes with lime, and can discuss silicone or acrylic finishes where suitable. We’ll look at the wall and its condition before suggesting a system. |
| What affects the price of rendering? | The quote depends on the size and condition of the walls, access, preparation and the finish you choose. Photos of each wall help us understand what you’re considering. |
| How long will a render finish last? | It depends on the system, the wall underneath, how exposed the property is and how the finish is maintained. We’ll explain the care needed for the finish we quote. |
| Can you render over pebbledash? | It depends on how sound the existing surface is and what the new render system requires. Loose, cracked or damp areas need assessing before a new finish can be specified. |
| Can I book interior plastering? | Yes. We carry out plaster repairs, skimming and re-plastering for walls and ceilings. We also offer dry lining, coving and traditional lime plastering. |
| How do I get a quote? | Call 07468 585240 or contact us with your postcode, the work you need and your preferred timescale. Photos are helpful if you have them. |

### Closing CTA

**H2** Ready for a free quote?  
**Body** Tell us what needs doing and where the property is. We’ll talk through the work and what we need to put a quote together.  
**Buttons** Request a free quote · Call 07468 585240.

## 5. Services directory and contact page

### Services directory `/plastering-in-colchester/`

**H1** Plastering and rendering services  
**Intro** KML Plastering Solutions works on walls, ceilings and exteriors for homes and businesses in Colchester, Essex and Suffolk. From a ceiling patch to a full refurbishment, we’ll help you understand what needs doing and what finish makes sense for the property.

**H2** Find the right service for your project  
Use the full six-card set in section 4. Under the general plastering card add this short supporting line if the grid has room: “Ask us about float and set for a solid plaster finish, or about coving and cornice work to finish the room.”

**H2** Unsure what the surface needs?  
**Body** Send a description of the work and, if available, a photo of the surface as it is now. We can discuss what to check next and arrange a look at the property if needed.  
**Buttons** Request a free quote · View our work.

### Contact `/contact-us/`

**H1** Contact KML Plastering Solutions  
**Intro** Get in touch for a free quote on plastering, dry lining, rendering or traditional lime work. Let us know the postcode, what needs doing and when you’d like to start.

| Slot | Final copy |
| --- | --- |
| Phone card | Call us · 07468 585240 |
| Email card | Email us · kmlplastering@yahoo.co.uk |
| Coverage card | Based in Colchester · Working across Essex and Suffolk |
| Fourth card, if retained | Read our Google reviews |
| Form heading | Tell us about your project |
| Form intro | A few details about the property and the work you need will help us respond to your enquiry. |
| Photo note | If you have photos, email them to kmlplastering@yahoo.co.uk with a short description of the work. |
| Alternative contact | Prefer to talk it through? Call 07468 585240. |

Use section 10 for form field labels, message states and delivery. Do not put a fake office address or visitor map on this page. If the template has an unused decorative map slot, use the coverage card in that position.

## 6. Service page replacement copy

Use the same service layout for all four pages. Keep the existing hero, introduction, four-step process, detail blocks, gallery, why KML, review component, FAQ accordion, area block and closing CTA in the established order. Use the project links and review summaries supplied in this file. Use service-specific text below, plus these shared lines:

- **Quote card intro** “Tell us about your project and we’ll be in touch.”
- **Why choose KML heading** “Why choose KML Plastering Solutions?”
- **Review heading** “What our customers say” with the KML sources in section 4.
- **Gallery CTA** “See the full gallery.”
- **Area block** “Based in Colchester, we work across Essex and Suffolk. Tell us the property postcode so we can check availability for your job.”
- **Closing copy** “Tell us what you’d like done, where the property is and what stage the project has reached.”
- **Closing buttons** “Request a free quote” and “Call 07468 585240.”

### Plastering `/plastering/`

**H1** Plastering and skimming in Colchester  
**Hero intro** Wall and ceiling plastering, skimming and repairs for homes and businesses across Colchester, Essex and Suffolk.  
**Hero ticks** Wall and ceiling skimming · Patch repairs and re-plastering · Coving and finishing touches · Free quotes  
**Quote card heading** Request a plastering quote

| Template slot | Replacement heading and copy |
| --- | --- |
| What is plastering? | **What is plastering?** Plastering prepares walls and ceilings for their final finish. A thin skim may be enough on a sound surface. Damaged or uneven areas might need repair, backing plaster or boarding first. |
| External plastering | **Inside and outside finishes** We use different approaches for internal plastering and exterior walls. If you need work on the outside of the property, see our [rendering options](/rendering/). |
| Process heading | **How a plastering job works** |
| Process steps | **Assess and quote.** Discuss the areas and finish, then check the background. **Protect and prepare.** Agree what needs removing or repairing and protect the working area. **Apply the plaster.** Build up or skim the surfaces as agreed and finish the edges. **Tidy and explain aftercare.** Talk through drying and the next decorating step. |
| Internal plastering | **Walls, ceilings and patch repairs** We can skim walls and ceilings, repair damaged patches and re-plaster areas during a renovation. Let us know what the surface is like now and how you want to finish it. |
| Specialist block | **Float and set** A base coat is built up on a suitable background before the final skim. It’s an option where a solid plaster finish is appropriate. We’ll explain what would work on your wall. |
| Coving block `#finishing-touches` | **Coving and finishing touches** We fit coving and cornice where the ceiling meets the wall. Tell us whether you’re fitting new details or hoping to match what is already in the room. |
| Additional small block `#tanking` | **Damp proofing and tanking enquiries** If you’ve noticed damp, tell us where it shows up and whether the wall has been treated before. The next step depends on the likely source of moisture and the condition of the background. |
| Project strip | **Recent plastering work.** Use the barn conversion and the chimney breast project from section 8. Add the arched opening photo only if approved and visually matched to KML's published caption. |
| Why KML | We check whether a surface can take a skim or needs more preparation. We’ll explain the proposed finish and what it means for the next stage of your renovation. |
| FAQ / local / CTA headings | **Plastering questions answered** · **Find a plasterer near Colchester** · **Get a free plastering quote** |

| Question | Answer |
| --- | --- |
| What plastering work can you help with? | We work on skimming, patch repairs, re-plastering, float and set, and coving. Get in touch if you’re unsure what the wall or ceiling needs. |
| When do I need plastering and when do I need render? | Plastering usually refers to the finish on internal walls and ceilings. Render is often used outside and can also be used as an internal base coat in suitable situations. |
| What are the signs my walls need plastering? | Loose finishes, damage left after alterations and visibly uneven areas are reasons to have the surface checked. We can advise whether a repair, skim or more preparation makes sense. |
| Will new plaster blend with the existing finish? | We aim to make repairs sit neatly against the existing surface. The background, shape of the edge and finish already on the wall affect what can be achieved. |
| How do you choose the right plaster? | We look at what the surface is made from, its condition and the finish needed. Older solid walls may call for a different approach from new plasterboard. |
| How long should I allow? | It depends on the room size, prep and drying conditions. Tell us your proposed dates and whether other trades are booked so we can discuss sequencing. |
| Can I get a free quote? | Yes. Tell us which surfaces need work and include the postcode. We’ll let you know if a visit is needed to give you a quote. |
| When can I paint newly plastered walls? | Allow the plaster to dry fully, then follow the instructions for the plaster and chosen paint. Read [when you can paint new plaster](/when-can-you-paint-new-plaster/) for the signs to look for. |

### Dry lining `/dry-lining/`

**H1** Dry lining in Colchester  
**Hero intro** Plasterboard for walls, ceilings and partitions, with a finish to suit the next stage of your project.  
**Hero ticks** Walls and ceilings · Plasterboard partitions · Skimming where specified · Free quotes  
**Quote card heading** Request a dry lining quote

| Template slot | Replacement heading and copy |
| --- | --- |
| Definition | **What is dry lining?** Dry lining uses plasterboard to form a wall or ceiling surface. It can be used on a suitable existing background, as part of a new ceiling or to form an internal partition. |
| When it makes sense | **When dry lining makes sense** Boarding can be useful when a renovation includes new partitions or ceilings, or when the existing background needs a different approach. We’ll check the fixing method and the finish the room needs. |
| Process heading | **How a dry lining job works** |
| Process steps | **Assess and quote.** Check the background and discuss board and finish options. **Prepare for boarding.** Agree the fixing points and the sequence with any other trades. **Fit the boards.** Cut and fit boards around openings and edges. **Finish and hand over.** Complete the agreed joint or skim finish and explain the next steps. |
| Detail 1 | **Dry lining for walls** We board suitable wall backgrounds to create a surface ready for the agreed finish. We discuss boards and fixings before work starts. |
| Detail 2 | **Ceiling boarding and replacement** We can board ceilings during a refurbishment and discuss replacement where the existing surface has been damaged or disturbed. |
| Detail 3 | **Plasterboard partitions** We can discuss the board and finish needed for internal partitions. Let us know if moisture, acoustic or fire performance is part of the project brief. |
| Project strip | **Recent dry lining work.** Feature the published barn conversion. Use additional cards when KML supplies distinct approved boarding projects. |
| Why KML | We explain which boards are proposed, how they will be fixed and whether taping, jointing or a skim is part of the quote. |
| FAQ / local / CTA headings | **Dry lining questions answered** · **Dry lining near Colchester** · **Get a free dry lining quote** |

| Question | Answer |
| --- | --- |
| What is dry lining? | It means fitting plasterboard to form a wall or ceiling surface. The method depends on the existing building and the intended finish. |
| What are the benefits? | It gives you a new board surface and offers different board options for different rooms and specifications. |
| Can you board over an existing wall? | Sometimes. We need to check what is there, how sound it is and whether there are issues such as moisture that need attention first. |
| How long does dry lining take? | The scope, access, number of openings and finish all affect timing. We’ll go through these when we quote. |
| Will dry lining reduce the room size? | It adds some thickness to the wall or ceiling. How much depends on the board and method, so check details around doors, fittings and tight spaces early. |
| Can you dry line walls and ceilings? | Yes. We can discuss both and check which board and fixing method the project needs. |
| Is there much mess? | Cutting and fixing boards can create dust and waste. We’ll explain what needs moving or protecting and what is included in the tidy-up. |
| Can I decorate straight over the boards? | That depends on the finish specified. The boards may need taping and jointing or a skim and suitable preparation before decoration. |
| What boards do you use? | Board choice depends on the room and the project requirements, such as moisture resistance, sound reduction or fire performance. |
| Can you skim the boards too? | Yes. Ask us to include the required finish in the quote so you can plan the next stage. |
| How much does dry lining cost? | Price depends on the area, boards, fixing method, access and finish. Tell us which walls or ceilings are involved and include dimensions if you have them. |

### Rendering `/rendering/`

**H1** Rendering in Colchester  
**Hero intro** Traditional and modern render finishes for homes and businesses across Colchester, Essex and Suffolk.  
**Hero ticks** Traditional sand-and-cement render · Silicone and acrylic options · Advice on suitable finishes · Free quotes  
**Quote card heading** Request a rendering quote

| Template slot | Replacement heading and copy |
| --- | --- |
| Definition | **What is rendering?** Render is a finish applied to suitable walls. On the outside it changes the appearance of the property and can help manage normal weather exposure when the right system is specified for the background. |
| First detail | **Traditional sand-and-cement render** We offer traditional render and can discuss a mix that includes lime where appropriate. We’ll look at the wall, the surrounding details and the finish you want before quoting. |
| Process heading | **How a rendering project works** |
| Process steps | **Visit and quote.** Check the condition and access and discuss the finish. **Prepare the walls.** Agree how to handle loose material, cracks and edges. **Apply the specified system.** Build up base and finishing coats, with reinforcement where specified. **Tidy and hand over.** Explain practical aftercare and what to look out for. |
| House rendering detail `#silicone-render` | **Silicone and acrylic finishes** We can discuss modern render options for suitable walls. Some systems offer a through-coloured textured finish. The available colours, texture and required preparation depend on the system. |
| Specialist detail | **Internal render and float and set** A suitable base coat can be used on certain interior backgrounds before skimming. See [plastering and skimming](/plastering/) for interior finish options. |
| Background options | **Existing finishes.** Painted walls, older pebbledash and boarded backgrounds need individual assessment. We check how sound the surface is, how edges are detailed and whether a system is suitable. If an older building calls for a traditional approach, see [lime plastering](/lime-plastering/). |
| Project strip | **Recent rendering work.** Use the published external render and garden wall images with the captions in section 8. |
| Why KML | We discuss preparation, material choice, access and finish before quoting. That gives you a clear basis for comparing systems and deciding how the exterior should look. |
| FAQ / local / CTA headings | **Rendering questions answered** · **Rendering near Colchester** · **Get a free rendering quote** |

| Question | Answer |
| --- | --- |
| Which types of render do you offer? | We offer traditional sand-and-cement finishes, including mixes with lime where appropriate, and can discuss silicone and acrylic systems for suitable backgrounds. |
| What does a silicone finish look like? | It typically has an even, textured appearance. Many systems offer colour in the top coat. The range of colours and textures depends on the product. |
| How is render applied? | We prepare the wall and apply the coats, primers and reinforcement specified for the system. The sequence depends on the background and product. |
| Can an existing finish be rendered over? | It can be possible on a suitably sound and compatible background. We check the condition and how well the existing layers are bonded before advising. |
| What affects how long it lasts? | The finish depends on the wall underneath, detailing, exposure, installation and aftercare. We’ll explain what applies to the quoted system. |
| Can I paint over render? | Check that the render and proposed coating are compatible. The right product and preparation depend on the render already on the wall. |
| How should a rendered wall be cleaned? | Follow the system’s care instructions. If there’s damage or unusual staining, get advice before using harsh products or high-pressure cleaning. |
| What determines the cost? | The wall area, condition, access, preparation and chosen system all affect the price. Tell us which elevations need work when you enquire. |

### Traditional lime plastering `/lime-plastering/`

**H1** Traditional lime plastering in Colchester  
**Hero intro** Lime plaster repairs and renewal for traditional buildings across Colchester, Essex and Suffolk.  
**Hero ticks** Traditional wall and ceiling finishes · Lime plaster repairs · Period property projects · Free quotes  
**Quote card heading** Request a lime plastering quote

| Template slot | Replacement heading and copy |
| --- | --- |
| Introduction | **Lime plaster for older buildings** The condition and construction of an older wall matter when choosing a repair. We look at the existing background and finishes before discussing a suitable lime plaster approach. |
| First detail | **Repair or renewal** We can talk through a local repair or more extensive work where larger areas are damaged. If you already have a specification or conservation advice, include it with your enquiry. |
| Process heading | **How a lime plastering project works** |
| Process steps | **Assess the background.** Discuss the building, the existing finish and any paperwork. **Agree the scope.** Decide which areas need attention and what should be protected. **Carry out the agreed work.** Prepare the areas and apply compatible coats as specified. **Explain the next steps.** Discuss drying and suitable decoration for the job. |
| Detail 1 | **Lime on traditional backgrounds** Traditional masonry and timber laths can call for different preparation and coat specifications. We’ll discuss the approach after looking at the wall or ceiling. |
| Detail 2 | **Period property finishes** Tell us which original details you want to retain. Send photos of adjoining finishes and any profiles you need the work to meet. |
| Detail 3 | **Lime render enquiries** If your project concerns an exterior, we can discuss the wall construction and the render options. See [rendering](/rendering/) for the wider service. |
| Project strip | **Traditional lime work.** Feature the documented farmhouse job and the separate lime base-coat photo if approved. Group images only if KML confirms they show the same property. |
| Why KML | We start with the construction of the wall, the existing finish and the repair needed. That helps us discuss what can stay and which materials should be considered for the new work. |
| FAQ / local / CTA headings | **Lime plastering questions answered** · **Lime plastering near Colchester** · **Get a free lime plastering quote** |

| Question | Answer |
| --- | --- |
| Is lime plaster right for my property? | It depends on how the wall is built and what materials are already there. Send details and photos so we can discuss whether an assessment would help. |
| Can you repair just a patch of lime plaster? | Local repairs may be possible where the surrounding material is sound. We’ll look at where the existing finish has failed and discuss a sensible repair boundary. |
| Can lime be used on laths? | Lime plaster can be specified for suitable lath backgrounds. The laths and surrounding construction need to be inspected before deciding how to proceed. |
| Can you work to a project specification? | Send through any existing specification and advice supplied for the property. We’ll discuss what the job involves and whether it fits the work we can take on. |
| When can I decorate? | Timing depends on the materials, coat thickness and site conditions. Confirm the drying and decorating sequence for your finish before starting. |
| Is lime plaster a fix for damp? | Damp can have several causes. Tell us what symptoms you’ve seen and what investigations or repairs have already been carried out so we can discuss the appropriate next step. |

## 7. Page titles, meta descriptions and canonical routes

The proposed production origin is `https://kmlplastering.co.uk`, subject to KML's approval to replace the current site. Append the route in this table to that origin for each production canonical and `og:url`. Use one title, description and canonical per URL. Search intent below is an editorial guide and should never be output as a keywords tag.

| KML route | HTML title | Meta description | Primary intent |
| --- | --- | --- | --- |
| `/` | Plasterers in Colchester \| KML Plastering Solutions | Colchester plasterers for skimming, repairs, dry lining, rendering and traditional lime work across Essex and Suffolk. Request a free quote from KML. | plasterers Colchester |
| `/plastering-in-colchester/` | Plastering & Rendering Services \| KML Plastering Solutions | Explore KML’s plastering, dry lining, rendering, traditional lime plastering and coving services for homes and businesses in Essex and Suffolk. | compare plastering and rendering services |
| `/plastering/` | Skimming & Plastering in Colchester \| KML | Wall and ceiling skimming, patch repairs, float and set, and coving in Colchester, Essex and Suffolk. Ask KML for a free plastering quote. | skimming and plaster repairs Colchester |
| `/dry-lining/` | Dry Lining in Colchester \| KML Plastering Solutions | Dry lining for walls, ceilings and partitions across Colchester, Essex and Suffolk. Discuss plasterboard options and the finish you need. | dry lining Colchester |
| `/rendering/` | Rendering in Colchester \| KML Plastering Solutions | Traditional sand-and-cement rendering and suitable silicone or acrylic finishes for properties in Colchester, Essex and Suffolk. Get a free quote. | rendering Colchester |
| `/lime-plastering/` | Lime Plastering in Colchester \| KML Plastering Solutions | Traditional lime plastering and repairs for older homes and period properties across Colchester, Essex and Suffolk. Ask KML about your project. | lime plastering Colchester |
| `/gallery/` | Plastering & Rendering Projects \| KML Plastering Solutions | See KML’s plastering, dry lining, traditional lime work and rendering projects. Browse photographs and find ideas for your own plans. | company project photos |
| `/contact-us/` | Contact KML Plastering Solutions \| Get a Free Quote | Contact KML Plastering Solutions for a free plastering, rendering or dry lining quote in Colchester, Essex or Suffolk. Call 07468 585240. | brand contact and quote |
| `/blog/` | Plastering & Rendering Advice \| KML Plastering Solutions | Practical guides from KML on drying plaster, choosing render colours, dry lining and caring for traditional lime finishes. | plastering and rendering advice hub |
| `/when-can-you-paint-new-plaster/` | When Can You Paint New Plaster? \| KML | Learn what affects plaster drying, which signs to watch for and what to check with your paint manufacturer before decorating newly plastered walls. | when to paint new plaster |
| `/dry-lining-vs-skimming/` | Dry Lining vs Skimming: What’s the Difference? \| KML | Find out how dry lining and skimming differ, when a job might need both and what to ask before choosing a finish for walls and ceilings. | dry lining vs skimming |
| `/lime-plaster-in-older-homes/` | Lime Plaster in Older Homes \| KML | Find out why the existing wall matters when repairing lime plaster and what to share when asking about plastering work on an older property. | lime plaster older homes |
| `/how-exterior-render-protects-your-home/` | How Exterior Render Protects Your Home \| KML | Learn what external render can do for a wall, how material and detailing affect it, and what to look out for before getting a quote. | what external render does |
| `/pebbledash-render-solutions/` | Can You Render Over Pebbledash? \| KML | Find out what makes old pebbledash suitable or unsuitable for a new render finish and what a plasterer should assess before quoting. | render over pebbledash |
| `/colours-for-rendering/` | How to Choose Exterior Render Colours \| KML | Compare exterior render colours against your brickwork, windows and roof. Find out how to use real samples before choosing a finish. | exterior render colours |
| `/privacy-policy/` | Privacy Notice \| KML Plastering Solutions | How KML Plastering Solutions handles information you share when contacting us or asking for a quote. | utility page, accessible from the site |

## 8. Gallery, project cards and image SEO

**H1** Plastering and rendering gallery  
**Intro** Browse KML’s plastering, rendering and traditional lime work. See the surfaces, details and finishes that go into a completed job.  
**Filter labels, where supported by the approved images** All Work · Plastering · Dry Lining · Rendering · Lime Plastering.  
**Closing CTA** Planning something similar? Tell us about your project and request a free quote.

The filenames below refer to images linked by KML's own [home](https://kmlplastering.co.uk/) and [services](https://kmlplastering.co.uk/plastering-in-colchester/) pages. Source directory: `https://kmlplastering.co.uk/wp-content/uploads/2020/06/`. Pull local copies of client-approved assets and verify each photo against its caption before publishing. Use responsive WebP or AVIF derivatives where the stack supports them. Apply crop-specific alt and captions from what the image actually shows. Filenames on the old site sometimes contain a place name without establishing the project's exact location.

| Gallery anchor | Project title | Card caption | Source image filename | Alt draft |
| --- | --- | --- | --- | --- |
| `#barn-conversion` | Barn conversion plastering | Pitched ceilings, walls and cupboard areas on the upper floor were boarded and skimmed as part of a barn conversion. | `barn-plastering-in-colchester-suffolk-and-essex.jpg` | Skimmed walls and pitched ceilings inside a barn conversion |
| `#traditional-lime-restoration` | Traditional lime plaster restoration | KML’s published farmhouse project included timber restoration and lime plastering on traditional backgrounds. | `plasterers-in-suffolk-and-essex.jpg` | Exposed timbers during traditional lime plaster restoration |
| `#exterior-render` | External sand-and-cement render | The front, side and rear elevations received a sand-and-cement render mix with lime. | `external-plastering-in-colchester.jpg` | Exterior house wall with a sand-and-cement render finish |
| `#garden-wall-render` | Garden wall rendering | A small garden wall was given a new render finish, with beaded corners and a lower edge kept clear of the ground. | `rendering-in-colchester.jpg` | Rendered garden wall with beaded edges |
| `#chimney-breast-plastering` | Chimney breast plastering | A base coat was applied to the chimney breast before skimming to finish the surface. | `lime-render-in-colchester.jpg` | Skimmed chimney breast with surrounding wall surfaces |
| `#lime-on-laths` | Lime base coat on timber laths | A lime base coat was applied over new timber laths during work on a traditional surface. | `lime-base-coat-lime-plastering-in-colchester.jpg` | Lime plaster base coat over timber laths |

- For the homepage project strip use the first three links as `/gallery/#barn-conversion`, `/gallery/#traditional-lime-restoration` and `/gallery/#exterior-render`.
- Use the project captions for thumbnails and lightbox titles. Match the caption and alt text to each individual stage or angle. Use `alt=""` on genuinely decorative icons, repeated logo artwork with adjacent text, and photos with no informative purpose. For the main logo link, use “KML Plastering Solutions” as the alternative, with a home label on the link.
- Use the concept interior photo as a decorative illustrative background, or replace it with a KML-approved image aligned with the design. If the illustrative image is rendered as a decorative `img`, use empty alt. Do not credit it as a real KML job or include it in the project gallery.
- Exclude all S.T. project photos, reviewer imagery, social previews and favicon files. Check references in CSS backgrounds, `srcset`, lightbox targets, image preloads, manifests and OG tags as well as regular images.
- If image permission or identification is pending, omit the individual card and filter for that asset. If no project photos are approved at launch, suppress the gallery link and archive the unpublished route from the sitemap until there is content. Keep the rest of the preview functional.

## 9. Blog index and six replacement articles

### Blog index `/blog/`

**H1** Plastering and rendering advice  
**Intro** Straightforward guides to preparing for plastering, comparing finishes and looking after walls and ceilings.  
**Card CTA** Read the guide.  
**Closing CTA** Want advice on your own project? Get in touch for a free quote.

Use the H1 and card excerpt below for each article card. Render the article intro and following copy as HTML. Use one approved feature image per article and disclose representative imagery when appropriate. Set category to Plastering, Dry Lining, Lime Plastering or Rendering. Replace inherited authors and dates. Use KML Plastering Solutions as the byline if the client approves it. Use the real date the new guides go live. Related content and previous/next controls should link within these six routes only.

### Guide 1 · `/when-can-you-paint-new-plaster/`

**H1** When can you paint new plaster?  
**Card excerpt** Find out what to look for before decorating a newly plastered wall or ceiling.  
**Intro** Fresh plaster needs time to dry before you paint. What matters is how the whole surface is drying and what the instructions for your plaster and paint say.

#### Look at the whole surface

As many standard skim coats dry, the colour evens out. Areas close to corners or on repaired patches may change more slowly than the rest of the wall. If a section still looks damp or darker, give it more time and ask your plasterer if the difference persists.

#### Allow for the room and the plaster

Temperature, ventilation and the thickness of the underlying plaster can affect how quickly it dries. A newly repaired patch may behave differently from the rest of a skimmed wall. Follow the drying advice given at handover before booking the decorator.

#### Check the first coat

Check the paint manufacturer’s instructions for new plaster. Some systems call for a suitable primer or a diluted first coat, depending on the product and surface. Follow the stated instructions for preparation, dilution and application.

**CTA** Planning a room refresh? See our [plastering and skimming service](/plastering/) or [ask us for a quote](/contact-us/).  
**Image brief** A freshly skimmed internal wall before decoration. Alt if informative: “Fresh plaster drying on an interior wall.”

### Guide 2 · `/dry-lining-vs-skimming/`

**H1** Dry lining vs skimming: what’s the difference?  
**Card excerpt** Work out when a wall needs new plasterboard, a skim coat or both.  
**Intro** Dry lining and skimming refer to different stages of getting a surface ready. Whether you need one or both depends on the wall or ceiling you’re working with.

#### Dry lining creates the surface

Dry lining uses plasterboard fixed to a suitable background or framework. It can be useful for new partitions, ceilings and refurbishments where a board lining is specified. Board choice also depends on the room and any performance requirements in the brief.

#### Skimming finishes the surface

A skim is a thin layer of plaster applied to a suitable background to leave a smooth finish. It can be used on new plasterboard or a sound existing surface, subject to the condition and preparation needed. Loose or damaged underlying material should be assessed first.

#### Ask what the quote includes

Check which walls or ceilings are included, what will be repaired and whether the proposed finish is a skim or a taped and jointed board finish. That way you can plan subsequent trades around the surface you will actually receive.

**CTA** Compare [dry lining](/dry-lining/) and [plastering and skimming](/plastering/), or [send us the details](/contact-us/).  
**Image brief** Visible plasterboard during a KML job. Alt if informative: “Plasterboard fitted to an interior ceiling before finishing.”

### Guide 3 · `/lime-plaster-in-older-homes/`

**H1** Lime plaster in older homes  
**Card excerpt** Understand why the existing wall matters when planning repairs in a period property.  
**Intro** An older wall can contain several materials and layers from previous repairs. Start by finding out what is already there and what condition it is in.

#### Check the background first

Traditional masonry and timber laths call for different types of preparation. The existing plaster and any later coatings can also influence what a suitable repair looks like. An inspection gives a better basis for deciding what to keep and what to remove.

#### Discuss the extent of the repair

A small defect can sometimes be treated locally if the surrounding material is sound. Larger failed areas may need a wider scope. Identify details you want to retain, such as curves or mouldings, before any work is agreed.

#### Share existing advice

If you have a survey, a specification or advice from a conservation adviser, share it when you enquire. Include photos of the damaged areas and adjoining surfaces. Ask how the proposed materials should be finished and decorated once ready.

**CTA** Read about [traditional lime plastering](/lime-plastering/) or [tell us about your property](/contact-us/).  
**Image brief** Approved lime-on-laths job photograph. Alt if it matches: “Lime base coat applied over timber laths.”

### Guide 4 · `/how-exterior-render-protects-your-home/`

**H1** How exterior render protects your home  
**Card excerpt** Find out how the render, wall and surrounding details work together.  
**Intro** A suitable external render gives a wall a more even appearance and can help it manage everyday weather. Its performance depends on the surface it covers and how the work is detailed.

#### Look beyond the finish

Window junctions, sills, lower edges and rainwater goods all affect how water moves around a wall. Cracks, loose areas and staining give a reason to look more closely. Check what may be causing the issue before choosing a new coating.

#### Choose for the wall and the property

A traditional sand-and-cement finish and a modern silicone or acrylic system can suit different situations. What’s already on the wall, how exposed it is and the appearance you want all matter. Older solid walls may warrant specialist advice before a system is chosen.

#### Ask what preparation is included

Show each affected wall when you ask for a quote. Ask what old material will stay, how the edges will be handled and what care the new finish will need. That gives you a clearer comparison between quotes.

**CTA** Explore our [rendering options](/rendering/) and [ask us about a quote](/contact-us/).  
**Image brief** An approved rendered exterior including a window or corner. Alt if it matches: “Rendered exterior wall around a window.”

### Guide 5 · `/pebbledash-render-solutions/`

**H1** Can you render over pebbledash?  
**Card excerpt** Find out which checks matter before keeping or removing an existing pebbledash finish.  
**Intro** The answer depends on the state of the existing pebbledash, the wall behind it and the system you want to use. The first step is to assess the existing finish.

#### When keeping the old finish may work

An existing finish may be considered if it is sound, well bonded and suitable for the specified system. Window edges, sills and low points also need checking, particularly where a new layer would alter the detail.

#### When removal may make sense

Loose material, extensive cracking or evidence of damp can change the plan. In some cases the underlying wall needs attention before a new finish is specified. An on-site assessment helps establish whether repairs or removal should be part of the work.

#### What to show when asking for a quote

Include photos of the whole wall and close-ups of any damage or awkward details. Explain what you want the finished exterior to look like and tell us about current access around the property.

**CTA** See [rendering in Colchester](/rendering/) or [get in touch about your wall](/contact-us/).  
**Image brief** Use an approved photo that actually shows existing pebbledash, or omit the hero image. Alt if it matches: “Existing pebbledash finish on an outside wall.”

### Guide 6 · `/colours-for-rendering/`

**H1** How to choose exterior render colours  
**Card excerpt** Compare finish samples against the brickwork, windows and roof you’ll see alongside them.  
**Intro** A render colour will look different in daylight than it does on a screen. Start with the bits of the property you plan to keep, then compare samples in place.

#### Start with the features that will stay

Stand back and look at the roof, window frames, front door and any brickwork. Warm neutrals can sit well alongside warm brick tones, while a cooler shade may tie in with certain frames or roof colours. Compare against your own property to see what works.

#### Try samples on more than one wall

A sheltered wall and a wall that gets direct sun can make the same shade look different. Compare a physical sample in different light and check the planned texture as well as the colour. Look at any joins with neighbouring finishes.

#### Confirm the finish on the quote

Ask which colours are available for the proposed render system and whether preparation or detailing changes between walls. Record the agreed colour and texture in the quote before placing an order.

**CTA** Explore [rendering finishes](/rendering/) or [discuss your exterior](/contact-us/).  
**Image brief** Actual approved render samples photographed in daylight. Alt if it matches: “Exterior render colour samples in daylight.”

## 10. Form delivery and privacy copy

Reuse the contact form layout wherever it already appears. Use a single shared configuration so contact page, homepage and service forms go to the same approved KML lead inbox. The visible public email is known and the actual delivery route still needs confirming. Use the existing working form integration if it can be provisioned for KML. For a static build with no working backend, connect a KML-owned form provider or server endpoint. Never reuse S.T. recipient addresses, account credentials, tokens, WordPress endpoints, tracking IDs or provider keys.

| UI item | Final copy or behaviour |
| --- | --- |
| Name | Your name (required) |
| Email | Your email (required) |
| Phone | Contact number (optional) |
| Message | Your message. Placeholder: “Include the postcode, what needs doing and your preferred timescale.” Require details on the contact page. Keep the shorter hero form message optional to match the approved card. |
| Button | REQUEST A QUOTE |
| Sending | Sending your enquiry… |
| Success | Thanks for getting in touch. We’ve received your enquiry and will get back to you. |
| Required field error | Enter your name. / Enter a valid email address. / Tell us a little about your project. |
| Failed submission | We couldn’t send your enquiry. Try again, or call 07468 585240. |
| Privacy line | We use the details you provide to respond to your enquiry. Read our [privacy notice](/privacy-policy/). |
| Email subject | New KML website enquiry |
| Email body | Name, email, phone if provided, message and source page. Set reply-to to the validated user email. Keep secrets server-side. |

Use real labels even if the design uses placeholders. Add a clear error state, an accessible live status region and duplicate-submission handling. Do not show “received” unless submission is accepted. Test on desktop and mobile with a designated test route or approved test inbox before switching on public delivery. If the form is unconfigured, use the same hero panel for a phone and email contact fallback, with title “Request a plastering quote”, copy “Call or email us with the property postcode and what you’d like done.” and buttons “Call 07468 585240” and “Email KML”. Keep the CTA and anchors working in the fallback mode.

### Privacy notice `/privacy-policy/`

Use the following as draft copy to complete with KML's actual data handling details before going live. Omit any clause that does not apply and replace every token. Until the notice is approved and published, keep the form in fallback mode.

**H1** Privacy notice  
**Intro** This notice explains how KML Plastering Solutions handles the personal information you share when you get in touch or ask for a quote.

#### Who we are

KML Plastering Solutions is a plastering business based in Colchester. You can ask us about your personal information at kmlplastering@yahoo.co.uk or by calling 07468 585240. [Confirm the legal controller name and appropriate business contact details.]

#### Information we collect and why

When you contact us, we receive the name, contact details and project information you choose to share. We use them to respond, arrange a visit where needed and prepare or follow up on a quote. [Confirm the lawful basis for each actual use and add any separate processing, such as website logs, where applicable.]

#### Who receives your information and how long we keep it

[Name or describe the actual hosting, form and email providers and other recipients as appropriate. Complete the retention period or criteria, any applicable transfer details and the safeguards used. Explain analytics or cookies only where actually configured.]

#### Your rights and how to contact us

[Set out the rights that apply to the processing, how to exercise them, and how to complain to the Information Commissioner’s Office. Add effective or last updated date.] Follow the [ICO guide to writing a privacy notice](https://ico.org.uk/for-organisations/advice-for-small-organisations/privacy-notices-and-cookies/how-to-write-a-privacy-notice-and-what-goes-in-it/).

## 11. Technical SEO and release instructions

### On-page and social metadata

- Apply the section 7 title and description to the server-rendered or static HTML of each route. Use `<html lang="en-GB">`. Keep browser zoom available. Use one H1 and logical subheadings. Keep the copy visible and crawlable in the HTML. Avoid hidden keyword paragraphs, meta keywords and thin location pages.
- Add one absolute HTTPS self-canonical to each production content page. Assign `og:site_name` to “KML Plastering Solutions” and `og:locale` to `en_GB`. Use `og:type=website` for pages and `article` for the six guides. Mirror relevant metadata in `twitter:card=summary_large_image`, title, description and image fields. Add the correct `og:image:alt` and matching image dimensions. Set article fields and timestamps only from the real KML article record.
- Build the KML favicon, Apple touch icon and manifest from the approved white roofline mark. Replace inherited cacheable asset names or version the references. Build a KML share image at 1200 × 630 with verified branding and alt text “KML Plastering Solutions”. Use a fetchable absolute image URL on the production host. Use relevant article or project images for individual pages when available.
- Generate links from one business record. Review desktop and mobile header, hidden menus, footers, quote cards, cookie components, shared error messages, legal text and article templates for S.T. inheritance. Remove or swap obsolete WordPress author, OG, plugin widgets, source verification tokens, tracking tags and unrelated provider URLs when safe for the copied build.
- Use the approved KML promo bar indigo for the hero ticks, stars and brush-script fill. Keep the fine white outline and internal streaks in the script. Check legibility and the focus/interaction states on the final crop. Use responsive image sizes with the correct desktop and mobile focal points. Prioritise the actual hero image; lazy-load below-the-fold gallery images.

### Structured data

Use one stable KML business record and reuse its `@id` across pages. `HomeAndConstructionBusiness` is a suitable Schema.org subtype. Publish name, URL, the publicly listed business phone and email, approved logo and only the confirmed service areas. Do not publish a directory-sourced street address, GPS point, opening hours, social profile or rating. Google requires additional properties for certain LocalBusiness search features. This graph can describe the business while the public street address remains unconfirmed. Validate the graph and distinguish Schema.org validation from Google feature eligibility.

Example production graph for the homepage, assuming the current domain and the approved logo path. Adapt the logo path to the real file and include `sameAs` only when it points to a manually verified business profile. Use URLs from the actual build.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://kmlplastering.co.uk/#business",
      "name": "KML Plastering Solutions",
      "url": "https://kmlplastering.co.uk/",
      "telephone": "+447468585240",
      "email": "kmlplastering@yahoo.co.uk",
      "logo": "https://kmlplastering.co.uk/images/brand/kml-logo.png",
      "areaServed": [
        {"@type": "City", "name": "Colchester"},
        {"@type": "AdministrativeArea", "name": "Essex"},
        {"@type": "AdministrativeArea", "name": "Suffolk"}
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://kmlplastering.co.uk/#website",
      "url": "https://kmlplastering.co.uk/",
      "name": "KML Plastering Solutions",
      "inLanguage": "en-GB",
      "publisher": {"@id": "https://kmlplastering.co.uk/#business"}
    }
  ]
}
```

- Add `Service` on the four service routes, with a distinct name, its canonical URL, the same `provider.@id`, and the areas that appear in visible copy. Add `BreadcrumbList` to interior pages that have visible breadcrumbs. Use the existing KML directory as the parent of the service pages and the blog as the parent of guides.
- Add `BlogPosting` with genuine publish dates and approved author and featured image, matching the visible guide. Do not apply `Review` or `AggregateRating` to KML's own business or treat the decorative star row as a rating. Keep the FAQ content visible with functional, accessible accordions. Omit FAQ search enhancement markup for this trade site.

### Indexing and existing KML website

- Use `X-Robots-Tag: noindex` or equivalent on working previews and preview aliases. If preview access is restricted, test the actual URLs with access. A crawl-blocking rule by itself does not implement noindex.
- For production add `/robots.txt` and `/sitemap.xml`. Point the robots file to `https://kmlplastering.co.uk/sitemap.xml` and allow crawling of the public site and assets. Add only final 200, indexable, canonical content routes to the XML file, including the three existing KML paths. Leave out preview domains, redirects, hashes, utility pages marked noindex and unpublished content. Use meaningful last-modified dates only where available.
- Keep the existing KML URLs and preserve inbound links on cutover. If changing the sitemap address, keep the existing `/sitemap_index.xml` and `/page-sitemap.xml` requests mapped to the new sitemap or an updated equivalent. Preserve existing image URLs that have backlinks where practical, or redirect a moved image URL to its approved equivalent. Redirect the alternate apex/www and trailing-slash versions in one hop, following the chosen production canonical.
- Confirm the final deployment target and cutover with the owner before touching the existing KML site or DNS. At authorised launch check response headers, remove preview noindex from production only, verify DNS and HTTPS, submit the new sitemap in the existing Search Console property and inspect the homepage and service URLs. Compare impressions, indexing and enquiry delivery after launch using the existing verified property if available.

### Antigravity acceptance checks

1. Crawl all final page routes, mobile and desktop navigation, quote anchors, gallery lightbox, related articles, logo, favicons and social images. Confirm final destinations return 200, deliberate redirects resolve in one hop, and an unknown URL returns 404.
2. Search rendered HTML, assets, CSS and source for residual S.T. or prior-template strings: `S.T.`, `ST Plastering`, `stplastering.vercel.app`, `07875512213`, `07875 512213`, `spencertoms24`, `61568319964959`, `Wickford`, `Basildon`, `Billericay`, `Rayleigh`, `Laindon`, `Shoeburyness`, `Romford`, `Dagenham`, and `pagebrothersrendering`. Remove any residual text, assets or outbound destinations inherited from the template, including reviews, generated metadata, alt text, hidden menus, schema, filenames and form routing.
3. At 360 px, 390 px and a desktop width, verify visible header, correct logo, script lettering, card width, mobile menu, sticky buttons and quote form or fallback. Check that the sticky bar leaves room to reach content and that the gallery and menu can be operated by keyboard.
4. Validate final HTML metadata, canonicals, robots directives, sitemap and JSON-LD. Test the card share image and browser favicon. Test enquiry delivery with an approved test enquiry, including validation and failure states. Confirm phone, email and the linked Google listing open the right destination.
5. Return a short delivery summary with implemented routes, redirects, live form/preview state and remaining confirmations. Pending items are the production cutover, form inbox and provider, approved project images, and privacy details. Social profiles, listed credentials, opening hours and exact address are optional fields held out until verified.

### Source and standards references

- [KML homepage and published projects and reviews](https://kmlplastering.co.uk/) · [KML service descriptions](https://kmlplastering.co.uk/plastering-in-colchester/) · [KML contact source](https://kmlplastering.co.uk/contact-us/) · [KML existing page sitemap](https://kmlplastering.co.uk/page-sitemap.xml)
- [Live S.T. template](https://stplastering.vercel.app/) · [S.T. dry-lining route](https://stplastering.vercel.app/dry-lining/) · [S.T. silicone rendering layout](https://stplastering.vercel.app/silicone-render/) · [S.T. blog index](https://stplastering.vercel.app/blog/)
- Google Search Central: [canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [site moves](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes) · [image SEO](https://developers.google.com/search/docs/appearance/google-images)
- Google Search Central: [LocalBusiness structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) · [eligibility for review stars](https://developers.google.com/search/docs/appearance/structured-data/review-snippet) · [FAQ changes](https://developers.google.com/search/blog/2023/08/howto-faq-changes)
