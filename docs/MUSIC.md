# Chapter music

The supplied six MP3s are served locally from games/open-wild/public/audio/music. Credits are accessible through the Music & credits panel, with original source links. File sizes and SHA-256 hashes are in files.json.

The departure hub uses Evening Fall (Piano), Chapters 1–4 use Cipher, Carefree, Industrial Music Box, and Dream Culture. This main-branch build has no separate SMS epilogue; At Rest starts on Chapter 4 completion. This does not add the unimplemented narrative screens.

Playback unlocks after user input. Chapter changes fade between tracks over 1.5 seconds. Dialogue lowers BGM to 35%; effects remain separate. The panel controls music volume and mute with optional local settings persistence. Pause and document visibility preserve playback position. Errors offer a retry without blocking play.

Limitations: native MP3 looping is used; seamless loop edits and listening verification remain pending. No per-track loudness normalization has been applied. Hand-tracking pause follows the runner's actual paused state. Camera hardware and anonymous browser playback have not been tested in this change.


## Testing this branch

The README's hosted demo links point to previously published builds, not this source branch. GitHub Pages currently deploys an archived release ZIP; it does not build this branch's source. To hear these changes, check out feat/chapter-background-music, then run npm ci and npm run dev in games/open-wild. Alternatively build with npm run build -- --base ./ and serve dist via HTTP. Publishing requires deploying this newly built dist, not the existing archived release.

The chapter registry uses 01–04. Music filenames use chapter1–chapter4. The engine now converts to numeric chapter IDs and the music manager also normalizes padded IDs. New user interactions retry playback if the browser previously blocked it.
