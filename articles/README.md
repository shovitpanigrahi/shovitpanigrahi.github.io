# Publishing an Insight

Each new slug automatically gets a geometric cover and matching light and dark accents across the homepage, library and reader. Keep the slug stable to retain the design. For a bespoke illustration, register the palette and artwork in `scripts/covers.mjs`. Return only the static central geometry. The shared frame supplies the grid, corner marks and single 22-second orbit, which pauses for reduced motion.

Add one UTF-8 file such as `04-a-new-question.md` here. The number controls display order, highest first. The remaining lowercase words become the permanent URL, e.g. `/insights/a-new-question/`. Keep each slug unique. Keep unpublished work outside this public repository.

Use this plain-text Markdown subset. Leave one blank line between every block, including list items. The first three blocks are required. The series after the pipe is optional.

```md
# Your headline

A short introduction for the listing and article header.

Topic | Series name

Opening paragraph.

## Section heading

Another paragraph.

### Subheading

- First point

- Second point

> A sentence to highlight in large type.

## References

Source name. https://example.org/

! Optional editorial note.
```

The build generates a standalone page, an abstract cover, reading time, contents, related links and library entry. The three highest numbers appear on the homepage. The author defaults to Shovit Panigrahi. Preview via the local shortcut, then commit and push to main. No edits to the React components are required.
