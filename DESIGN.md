---
name: Fletcher Moore Portfolio
description: A ruled editorial portfolio on warm paper with a cobalt accent.
colors:
  accent: "#193fcc"
  accent-hover: "#102d9f"
  accent-soft: "#e7ecfc"
  inverse: "#f9faff"
  inverse-muted: "#dbe3ff"
  art-ground: "#142e77"
  canvas: "#f7f7f2"
  surface: "#fffefa"
  tint: "#eeefe8"
  text: "#171d22"
  muted: "#505b62"
  rule: "#d4d8d5"
  field-rule: "#7d898b"
  index-rule: "#dfe4f0"
typography:
  display:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(3.25rem, 7.45vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.036em"
  headline:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(1.875rem, 3.65vw, 3.375rem)"
    fontWeight: 700
    lineHeight: 1.07
    letterSpacing: "-0.036em"
  title:
    fontFamily: "Space Grotesk, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 2.25vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.07
    letterSpacing: "-0.036em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    lineHeight: 1.55
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 550
rounded:
  control: "0.375rem"
spacing:
  gutter: "clamp(1.25rem, 4.4vw, 4.5rem)"
  section: "clamp(3.75rem, 7vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.inverse}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-inverse:
    backgroundColor: "{colors.inverse}"
    textColor: "{colors.accent-hover}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
  contact-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.control}"
    padding: "0.65rem 0.75rem"
  skill-tag:
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "0.26rem 0.55rem"
  work-index:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
---

# Design System: Fletcher Moore Portfolio

## Overview

**Creative North Star: "The portfolio as an editorial index"**

The public portfolio uses generous paper margins, compact headings, and ruled rows. Cobalt leads visitors to actions, and a tightly cropped architectural image anchors the homepage.

**Key Characteristics:**

- Paper surfaces with charcoal text and cobalt actions.
- Large, tightly spaced headings paired with legible body text.
- Edge-aligned lists that let each item carry its own detail.
- Brief feedback on controls and a static presentation under reduced motion.

## Colors

### Primary

Cobalt marks the primary action, current navigation, focus outlines, and links in the homepage work index. Deep cobalt marks the pressed and hovered primary action. Pale cobalt distinguishes hovered index rows, and the cool inverse colors keep text legible on cobalt panels.

### Neutral

Warm paper fills the public site. Near-white surfaces distinguish form fields and the work index. Charcoal carries headings and primary text, with slate for longer descriptions and supporting information. Hairlines divide rows, and a stronger rule outlines text fields.

## Typography

Space Grotesk sets the name, page headings, and item titles. Inter sets body copy, labels, and public navigation. Body copy can run to 65 characters per line, with narrower measures for page introductions and the homepage.

## Layout

The site shell caps its content at 76rem, with fluid gutters and room between sections. On wide screens the homepage hero pairs copy with photography. Below 760px, the hero, detail sections, contact columns, and overview stack. Below 480px, supporting columns within lists and the contact form also stack. Main navigation wraps onto a second row on narrow screens and keeps every destination visible.

## Elevation & Depth

Rules and color separate most surfaces. The work index gets a single offset shadow so it remains visually distinct from the photograph.

## Shapes

Buttons, tags, and form controls share a small corner radius. The image and index keep square edges. The wordmark symbol and cropped architecture give the site its angular geometry.

## Components

- **Buttons** use a cobalt fill on paper and a near-white fill on a cobalt panel. Secondary actions use underlined links.
- **Navigation** underlines the current route in cobalt. Contact uses an outlined treatment and a cobalt border on its active page.
- **Form fields** have persistent labels, a visible border, and an immediate keyboard focus outline.
- **Skill tags** use small type and a quiet outline. They list technologies and specialties.
- **Work index** layers a short, functional link list over the lower part of the hero image. The links use a light spring on the arrow for pointer and keyboard feedback and honor reduced motion.

## Do's and Don'ts

- **Do** use a shared alignment line for section headings and their lists.
- **Do** preserve visible keyboard focus on paper, cobalt, and image-adjacent links.
- **Do** prefer short, descriptive text for destinations and actions.
- **Don't** turn data labels into interactive chips.
- **Don't** animate the presentation of essential copy.
