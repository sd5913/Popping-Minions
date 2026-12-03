# Chapter music

The supplied six MP3s are served locally from games/open-wild/public/audio/music. Credits are accessible through the Music & credits panel, with original source links. File sizes and SHA-256 hashes are in files.json.

The departure hub uses Evening Fall (Piano), Chapters 1–4 use Cipher, Carefree, Industrial Music Box, and Dream Culture. This main-branch build has no separate SMS epilogue; At Rest starts on Chapter 4 completion. This does not add the unimplemented narrative screens.

Playback unlocks after user input. Chapter changes fade between tracks over 1.5 seconds. Dialogue lowers BGM to 35%; effects remain separate. The panel controls music volume and mute with optional local settings persistence. Pause and document visibility preserve playback position. Errors offer a retry without blocking play.

Limitations: native MP3 looping is used; seamless loop edits and listening verification remain pending. No per-track loudness normalization has been applied. Hand-tracking pause follows the runner's actual paused state. Camera hardware and anonymous browser playback have not been tested in this change.
