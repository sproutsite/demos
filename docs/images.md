# Demo images: prompts and provenance

The two blog images were generated from the prompts below. To replace one, keep its file name, generate it in the same style and update `imageAlt` in the article's `page.yaml` and `page.de.yaml` and the record at the end of this file.

## Style for all demo images

The same images appear in every theme, Immersive and Warm tint background images with their palettes, Studio shows the hero image as a large picture below the title, and Tech shows it in a window frame below the title. Keep the images neutral so they fit each theme: soft, polished 3D illustration with matte, clay-like surfaces, soft studio light from the upper left, delicate contact shadows. Light warm-gray studio background, mostly white and light-gray objects, small accents in muted slate blue. No people, no text, no logos, no brand names, no glow, no glassmorphism. Landscape, 16:9, subject large and close to the camera, occupying about 75–80% of the width, essential parts in the central area so a card crop keeps them.

## Images

### Blog: monthly test restore

- File: `site/src/content/blog/_assets/backups.jpg`
- Prompt:

    > Soft polished 3D illustration, matte clay-like materials, 16:9 landscape. A white external backup drive and a small stack of rounded document cards on a low rounded white plinth; a curved arrow loops from the drive back to the documents, suggesting a restore. A small muted green check mark badge on the top document. Light warm-gray studio wall and floor, soft light from the upper left, delicate contact shadows. Mostly white and light gray, small muted slate-blue accents. Subject large and close, about 80% of the image width. No people, no text, no logos, no glow.

- English alternative text: A backup drive with an arrow leading back to a stack of documents marked with a check
- German alternative text: Eine Sicherungsfestplatte mit einem Pfeil zurück zu einem Stapel Dokumente mit Häkchen

### Blog: two-factor sign-in

- File: `site/src/content/blog/_assets/two-factor.jpg`
- Prompt:

    > Soft polished 3D illustration, matte clay-like materials, 16:9 landscape. A white laptop with a rounded sign-in panel made of placeholder bars, and next to it a smartphone standing upright showing a large rounded confirmation button with a check mark. A small padlock rests between them on a low rounded white plinth. Light warm-gray studio wall and floor, soft light from the upper left, delicate contact shadows. Mostly white and light gray, small muted slate-blue accents. Subject large and close, about 80% of the image width. No people, no text, no logos, no glow.

- English alternative text: A laptop sign-in screen next to a phone confirming the sign-in, with a padlock between them
- German alternative text: Ein Anmeldebildschirm auf einem Laptop neben einem Smartphone, das die Anmeldung bestätigt, dazwischen ein Vorhängeschloss

## Record

Both images were generated on 2026-12-13 with the built-in OpenAI image tool `image_gen` in Codex; the tool does not report the model name or version. Each image took several drafts; the last draft used the previous draft of the same image as a reference image. No third-party images were used. ImageMagick 6.9.11-60 scaled the PNG output from 1672 × 941 to 1600 × 900 pixels and saved it as a progressive JPEG with quality 91; the full frame was kept.

| File             | Size                  | Edits after generation                   |
| ---------------- | --------------------- | ---------------------------------------- |
| `backups.jpg`    | 1600 × 900, 97,880 B  | Scaled and converted to JPEG (see above) |
| `two-factor.jpg` | 1600 × 900, 106,004 B | Scaled and converted to JPEG (see above) |

The backup drive in the final image also shows a cable and a generic database symbol.

Final prompt for `backups.jpg`:

> Soft polished 3D illustration, matte clay-like materials, 16:9 landscape. A white external backup drive and a small stack of rounded document cards on a low rounded white plinth; a curved arrow loops from the drive back to the documents, suggesting a restore. A small muted green check mark badge on the top document. Light warm-gray studio wall and floor, soft light from the upper left, delicate contact shadows. Mostly white and light gray, small muted slate-blue accents. Subject large and close, about 80% of the image width. No people, no text, no logos, no glow. Center the motif horizontally and vertically and keep all essential parts clear of all four edges so they remain visible in a center-cropped blog card. Keep the style neutral across themes. No numbers, brand names, or glassmorphism. Use the reference image as the visual starting point. Keep its lighting, background, materials, palette, and plinth. Recompose the drive and document stack closer together with a low, gently curved arrow from the drive toward the top document. Keep the entire arrow, the drive body, and the check badge inside the central 56% of the image width and central 50% of its height. Keep the plinth about 78% of the image width. The drive has a plain matte case with a small slate-blue accent.

Final prompt for `two-factor.jpg`:

> Soft polished 3D illustration, matte clay-like materials, 16:9 landscape. A white laptop with a rounded sign-in panel made of placeholder bars, and next to it a smartphone standing upright showing a large rounded confirmation button with a check mark. A small padlock rests between them on a low rounded white plinth. Light warm-gray studio wall and floor, soft light from the upper left, delicate contact shadows. Mostly white and light gray, small muted slate-blue accents. Subject large and close, about 80% of the image width. No people, no text, no logos, no glow. Center the motif horizontally and vertically and keep all essential parts clear of all four edges so they remain visible in a center-cropped blog card. Keep the style neutral across themes. No numbers, brand names, or glassmorphism. Use the reference image as the visual starting point. Keep its lighting, background, materials, palette, and plinth. Bring the laptop, padlock, and phone closer together and give the devices more space above and at both sides. Keep the entire sign-in panel, padlock, and the entire green confirmation button inside the central 56% of the image width and central 50% of its height. Keep the plinth about 78% of the image width.

The hero and footer backgrounds (`site/public/images/`) and the branding files come unchanged from the Sproutsite starter; see `site/public/NOTICE.txt`.
