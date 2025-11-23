import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { featuredUniversities } from "@/lib/data"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroSection />

        <FeaturesSection />

        {/* Featured Universities Section */}
        <section className="py-20">
          <div className="container">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-2">Universidades em Destaque</h2>
                <p className="text-muted-foreground">As instituições mais procuradas pelos estudantes</p>
              </div>
              <Link
                href="/universidades"
                className="hidden md:flex items-center text-primary font-medium hover:underline"
              >
                Ver todas <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredUniversities.map((uni) => (
                <Card
                  key={uni.id}
                  className="overflow-hidden group border-none shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={uni.campusImages[0] || "/placeholder.svg"}
                      alt={`Campus da ${uni.initials}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-blue-700 shadow-sm">
                      #{uni.ranking} no Ranking
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-xl">{uni.initials}</h3>
                      <span className="text-xs font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-300">
                        {uni.type === "Public" ? "Pública" : "Privada"}
                      </span>
                    </div>
                    <h4 className="text-sm text-muted-foreground mb-4 line-clamp-1" title={uni.name}>
                      {uni.name}
                    </h4>

                    <div className="flex items-center text-sm text-slate-500 mb-6">
                      <MapPin className="h-4 w-4 mr-1" />
                      {uni.location}
                    </div>

                    <Button className="w-full group-hover:bg-blue-600" asChild>
                      <Link href={`/universidades/${uni.id}`}>Ver Detalhes</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/universidades">Ver todas as universidades</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-10">
            <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
            <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-yellow-400 blur-3xl"></div>
          </div>

          <div className="container relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Pronto para definir seu futuro?</h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-10">
              Junte-se a milhares de estudantes que já estão usando o Escolha Certa para planejar sua carreira
              acadêmica.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="text-secondary-foreground font-bold text-base px-8 h-12 rounded-full"
              >
                Criar Conta Gratuita
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 text-base px-8 h-12 rounded-full"
              >
                Conhecer Planos
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
