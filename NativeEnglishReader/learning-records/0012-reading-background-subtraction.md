# Lesson 0012 — Background subtraction (materials)

Fair materials draw after outside Lesson 0011. Passage adapted from Zivkovic & van der Heijden (2006).

## Results (learner)

- **Timer:** 272 words · 4:54 (295s) · ~**55 WPM** · Effortful.
- **A1:** Partial — said needs frame differences to distinguish BG. Passage’s reason is richer: lighting drifts/switches, objects enter/leave → keep updating from recent observations (not “frame diff = the algorithm”).
- **A2:** Good — static camera still has varying pixel values; one empty reference forever is not enough. Noise is a fair intuition; also cite illumination + entering/leaving objects from the text.
- **B:** (3) intruding objects ≈ moving objects — close; paper means objects that don’t belong to the empty-scene model (can later sit still). (4) well described ≈ fits density ✓. (5) fully adapt — missed (“absolutely fits” ≠ adapt the model). (6) frozen… — intent OK (BG isn’t fixed) but phrase means *parameters locked from one training set, never updated*.

**Implications:** Next lesson outside. Re-teach “adapt / frozen” phrasing lightly if it resurfaces. Ask about *surveillance* if they flagged it as vocab.
