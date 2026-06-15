const phrases = ["Testimony", "The New Album", "Out Now", "Stream Everywhere"]

export function Marquee() {
  return (
    /* The literal black-on-gold moment: ink type on a solid gold band */
    <div className="overflow-hidden bg-gold py-4">
      <p className="sr-only">Testimony — the new album — out now.</p>
      <div aria-hidden="true" className="marquee-track flex w-max">
        {/* Two identical halves; the track translates -50% for a seamless loop */}
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0">
            {Array.from({ length: 3 }, (_, i) =>
              phrases.map((phrase) => (
                <span
                  key={`${i}-${phrase}`}
                  className="label-caps flex items-center text-primary-foreground"
                >
                  <span className="px-6">{phrase}</span>
                  <span>✦</span>
                </span>
              ))
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
