# Claude design handoff — Soumya's mission portfolio

## Goal
Create a distinctive, recruiter-friendly engineering portfolio that feels like an interactive aerospace mission rather than a conventional CV website. The site should communicate the candidate's identity and strongest work in roughly 60–90 seconds. Keep the visual storytelling cinematic but make the actual information easy to scan.

## Work already implemented
The repository contains a first-pass responsive HTML/CSS/JS prototype:
- `index.html`: five mission scenes and all current supplied portfolio facts.
- `styles.css`: dark mission-control visual system, responsive layouts, CSS spacecraft/launchpad, lunar Earth backdrop, Mars and Io scenes.
- `script.js`: scroll/click launch trigger, mission navigation active state, progress indicator, reduced-motion handling.
- The first viewport is Earth at Sriharikota with a stationary rocket on its launchpad. The rocket must NOT appear to be taking off on initial load.
- Scrolling or selecting the launch control starts ignition and lift-off, then transitions to Moon.
- Earth is not a giant backdrop on the Earth scene. Earth appears in the lunar sky on the Moon scene.
- The final Earth-return page uses an Arabian Sea splashdown as a narrative visual.

## Your design task
Refine the front-end visual quality and motion. Do not rewrite the supplied factual content or invent achievements.
1. Treat the approved Earth mockup image as the visual source of truth once supplied. Match its layout, scale, color, hierarchy and placement as closely as practical.
2. Replace CSS placeholder scenery/rocket with supplied image assets when available. Keep text as accessible HTML overlays, not flattened into images.
3. Make the scroll launch sequence feel intentional: stationary on pad → ignition → liftoff → atmospheric ascent → Moon reveal. Avoid an autoplay launch. Avoid making the user wait through a long animation. Provide skip/direct navigation.
4. Keep one coherent design language and a consistent spacecraft silhouette across all destinations.
5. Check mobile and desktop layouts, keyboard navigation, contrast, loading performance, and reduced-motion behavior.
6. Keep sections concise and recruiter-oriented. Detailed project content can open in focused modals/overlays later.

## Portfolio content
**Identity:** Soumya Dubey. B.Tech Mechanical Engineering, Amrita Vishwa Vidyapeetham, Bengaluru. Positioning: Mechanical Engineer | Aspiring Aerospace Engineer. Contact: soumyadubey2806@gmail.com. LinkedIn: https://www.linkedin.com/in/soumyadubey-718b65286/. Résumé PDF is committed at the repository root as `Soumya_Dubey_Resume.pdf`; use this relative path for the download action.

**Mission destinations**
- Earth / Mission Control: identity, degree, short engineering direction, focus areas, contact, resume action.
- Moon / Foundations: education; FKDC (steering team member, AIR 8, Jul–Oct 2024); GKDC (powertrain team member, Nov 2024–Feb 2025); DDC (Team Captain, Team VelAstra, AIR 17, Aug 2025–Feb 2026); leadership: Founder & Team Lead, VelAstra; Reception Chair, SAE Collegiate Club; Senior Executive, Vyom (Astrophysics Forum); Senior Executive, Ingenium (Mechanical Engineering Forum).
- Mars / Research: featured projects: preliminary LOX–methane full-flow staged-combustion linear aerospike engine design; Mach 5.75 hypersonic blunt-body drag and heat-flux study using ANSYS Fluent; Apollo-style Earth-to-Moon mission design; CFD optimization of staggered perforated NACA aerofoil pin-fin heat sinks using ANSYS Fluent and SST k–ω. Additional projects: Data-Driven Analysis of Aerospace Materials for Military Applications; ML-Based Airfoil Performance Prediction; Aluminum 6065 Materials Engineering Study; Machine-Vision-Based Metrology and Aerodynamic Tolerance Analysis of Airfoils Manufactured Using Laser Cutting and FDM 3D Printing.
- Io / Field Operations: Volvo Group — Project Trainee; Avila Dynamics — Founding team, autonomous docking system. Teams/community: Team Odyssey (University Rover Challenge Team); Team Vegam (SAE motorsports); SAE Collegiate Club; Team VelAstra.
- Earth return / Contact: email and LinkedIn. Resume link awaits PDF.

**Skills:** ANSYS (CFD & FEA), SolidWorks, Autodesk Inventor, Fusion 360; CFD analysis, structural design, aerodynamics, fabrication, manufacturing, technical research; Python and C; critical thinking, leadership and adaptability; domain knowledge in aerospace engineering, UAV systems, propulsion, defence aviation, materials science and industrial engineering.

## Important accuracy constraints
Do not fabricate dates for roles, metrics, grades, project outcomes, publications, or links. The aerospike and hypersonic studies are technical research projects; don't imply flight-tested hardware. The Avila Dynamics description must remain “founding team, autonomous docking system” unless more details are provided. The splashdown is a storytelling device, not a claim of a real mission.

## Asset checklist to be supplied by owner
- Approved Earth launchpad mockup.
- Moon / Foundations mockup with Earth visible above lunar horizon.
- Mars / Research mockup.
- Io / Field Operations mockup.
- Earth-return / Arabian Sea splashdown mockup.
- Actual project images: CAD, CFD contours, prototypes, team photographs.
- Résumé PDF: `Soumya_Dubey_Resume.pdf` at the repository root.
