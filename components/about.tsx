export function About() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">À propos de VLK Events</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Depuis plus de 10 ans, VLK Events accompagne les professionnels et particuliers dans la réalisation de
                  leurs événements en proposant du matériel de qualité professionnelle.
                </p>
                <p>
                  Notre expertise technique et notre parc matériel constamment renouvelé nous permettent de répondre à
                  tous vos besoins, du concert intimiste au festival en plein air.
                </p>
                <p>
                  Nous mettons un point d'honneur à offrir un service personnalisé et un accompagnement sur mesure pour
                  garantir la réussite de chaque événement.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                <img
                  src="/professional-audio-and-lighting-equipment-on-stage.jpg"
                  alt="Équipement VLK Events"
                  className="rounded-2xl object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
