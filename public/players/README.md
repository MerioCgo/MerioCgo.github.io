# Player photos

Drop real photos here using the exact filenames already referenced in
`src/data/players.ts`, e.g.:

    alisson.jpg
    trent.jpg
    vandijk.jpg
    dias.jpg
    hakimi.jpg
    bellingham.jpg
    rodri.jpg
    debruyne.jpg
    vinicius.jpg
    haaland.jpg
    mbappe.jpg

Portrait orientation (roughly 3:4) works best with the squad card layout
in `src/components/sections/Football.tsx`. Until a file exists, that
player's card automatically falls back to a neutral silhouette icon —
never a text-letter monogram.
