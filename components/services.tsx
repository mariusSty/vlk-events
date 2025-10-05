import { Card, CardContent } from "@/components/ui/card"
import { Music, Lightbulb, Mic, Settings } from "lucide-react"

const services = [
  {
    icon: Music,
    title: "Sonorisation",
    description:
      "Systèmes audio professionnels adaptés à tous types d'événements, des petites soirées aux grands concerts.",
  },
  {
    icon: Lightbulb,
    title: "Éclairage",
    description:
      "Solutions d'éclairage complètes : projecteurs LED, jeux de lumière, effets spéciaux et éclairage architectural.",
  },
  {
    icon: Mic,
    title: "Équipement scénique",
    description: "Micros, pieds, câblage, pupitres et tout le matériel nécessaire pour vos prestations scéniques.",
  },
  {
    icon: Settings,
    title: "Installation & Support",
    description:
      "Installation professionnelle et assistance technique sur site pour garantir le succès de votre événement.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">Nos services</h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Une gamme complète de solutions pour tous vos besoins en sonorisation et éclairage
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-accent transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
