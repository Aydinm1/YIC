# YIC

A practical hub for YIC project submissions, judging, and the project gallery.

The current page is the V2 event hub with a high-level program overview, possible problem spaces, a short note on mentor and peer support, and workspace availability. Submission, authentication, judging, and gallery workflows are not implemented yet. See [todo.md](todo.md) for the implementation plan and [the internal program brief](docs/program-overview.md) for planning context and open decisions. The detailed [internal run of show](docs/internal/event-run-of-show.md) and unreleased challenge are not public website content.

## Development

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run typecheck
```

## Creative prototype

The cinematic scene, frame/animation editor, sketch components, source artwork, and creative notes are preserved on [`archive/creative-animation`](https://github.com/Aydinm1/YIC/tree/archive/creative-animation), checkpoint `856b233`.

See [archive recovery instructions](docs/creative-archive.md) to run it in a separate checkout and recover browser-saved keyframes. Browser-only edits have not been verified or exported; the practical app does not clear their storage.
