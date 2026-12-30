# Soumya Dubey — Aerospace Mission Portfolio

An immersive, scroll-led engineering portfolio framed as a spacecraft mission.

## Experience goal
Present Soumya's mechanical-engineering foundation and aerospace direction to recruiters, conference contacts, research collaborators, and graduate-admissions reviewers. The experience should feel cinematic, but the information must remain concise, credible, accessible, and quick to scan.

## Mission route
1. **Earth — Mission Control:** The visitor begins on Earth at the Satish Dhawan Space Centre, Sriharikota. The linear-aerospike spacecraft is stationary on its launch pad. The first viewport contains Soumya's identity, degree, institution, research interests, concise technical toolkit, contact shortcuts, résumé action, and a clear “Scroll to launch” cue. No Earth globe should appear behind the launchpad: the viewer is already on Earth.
2. **Moon — Foundations:** Education, competition record (FKDC AIR 8; GKDC powertrain; DDC team captain, VelAstra, AIR 17), and selected leadership roles. Earth should be visible in the lunar sky to establish that the visitor is on the Moon.
3. **Mars — Research & Development:** Four featured projects (FFSC linear aerospike engine, hypersonic drag reduction, Apollo-style Earth–Moon mission design, perforated aerofoil pin-fin heat-sink optimization) plus four compact additional projects (aerospace materials data analysis, airfoil ML prediction, Aluminum 6065 materials project, machine-vision airfoil metrology/tolerance analysis).
4. **Io — Field Operations:** Professional experience (Volvo Group project trainee, Avila Dynamics founding team on an autonomous docking system, and DDC Team Lead) plus engineering communities/teams (VelAstra, Odyssey, Vegam, SAE Collegiate Club, Vyom, Ingenium), awards and drone engineering certification.
5. **Earth return — Recovery / Contact:** The spacecraft returns and makes a controlled narrative splashdown in the Arabian Sea. This is a visual ending, not a literal claim about a real mission. Contact details, LinkedIn, and the downloadable résumé (`Soumya_Dubey_Resume.pdf` at the repository root) remain easy to access.

## Motion / interaction
- The spacecraft is completely stationary on the Sriharikota pad on initial page load.
- Launch must be triggered by the visitor scrolling (or an accessible “Begin launch” control), not autoplay.
- Scroll progress drives the launch sequence: ignition, lift-off, ascent, transition through atmosphere, then reveal the Moon destination.
- Respect prefers-reduced-motion; provide normal section navigation and a skip-animation path.
- Keep a persistent mission nav so recruiters can jump directly to Earth, Moon, Mars, Io, or Return.
- All important text must be real HTML, not baked into background images.
- Use supplied visual assets when they arrive. Until then, use lightweight CSS/SVG placeholders and clearly named asset paths.

## Résumé
The current résumé is stored at `Soumya_Dubey_Resume.pdf` in the repository root. The website links directly to this file for download.

## Content integrity
Do not invent dates, grades, metrics, project results, responsibilities, or publication status. Use only supplied facts. Mark unknown dates/details for later completion. Distinguish ongoing/preliminary research from completed work.

## Current implementation
A dependency-free HTML/CSS/JavaScript prototype. Replace the temporary spacecraft/landscape artwork with the approved page designs and supplied assets as they become available.
