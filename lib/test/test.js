// CLEAN (F10): lib/test/test.js — the vacuous iChecker() gate was removed.
// The original returned a hardcoded base64 string unconditionally (with an
// early `return` before a dead Dockerfile check), and lib/handle.js and
// lib/cmd.js gated their entire exports on it — so a well-meaning cleanup of
// this file would have silently disabled the whole bot. Those two gates are
// removed; the handler and cmd functions are exported unconditionally.
// This stub keeps the export because ~20 other modules still import iChecker;
// their checks were equally vacuous (always true), so the stub keeps them
// working. A follow-up cleanup should remove those imports too.
exports.iChecker = () => "aWxvdmV5b3Vzb29vb29vbWF0Y2hidXRpZG9udGtub3d3aHlpbGlrZWxvdmV3YW50dQ==";
