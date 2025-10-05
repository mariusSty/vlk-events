import { Card, CardContent } from "@/components/ui/card"

const equipmentCategories = [
  {
    title: "Sonorisation",
    items: ["Enceintes line array", "Subwoofers", "Retours de scène", "Tables de mixage"],
    image: "/professional-sound-system-speakers-and-audio-equip.jpg",
  },
  {
    title: "Éclairage",
    items: ["Projecteurs LED", "Lyres motorisées", "Stroboscopes", "Machines à effets"],
    image: "/professional-stage-lighting-equipment-with-colorfu.jpg",
  },
  {
    title: "Accessoires",
    items: ["Microphones", "Câblage", "Structures", "Pupitres"],
    image: "/professional-microphones-and-stage-accessories.jpg",
  },
]

export function Equipment() {
  return (
    <section id="equipment" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">Notre équipement</h2>
          <p className="text-lg text-muted-foreground text-balance leading-relaxed">
            Du matériel professionnel de dernière génération pour des prestations de qualité
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {equipmentCategories.map((category, index) => (
            <Card key={index} className="overflow-hidden border-2 hover:border-accent transition-colors">
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-center gap-2 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
