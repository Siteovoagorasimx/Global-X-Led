import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { CheckCircle, Wifi, Monitor } from 'lucide-react';

const models = [
  {
    name: 'Acabamento de painel',
    size: '2,00 x 3,00 m',
    image: 'https://i.ibb.co/S7yHhDsC/1.jpg',
    features: [
      'Adesivo de alta definição',
      'Alto custo benefício',
      'Para o fundo do painel',
    ],
  },
  {
    name: 'Indoor P 3.9',
    size: '2 x 3 metros',
    image: 'https://i.ibb.co/fY6Kmr30/painel-jpg.jpg',
    features: [
      'Alta qualidade',
      'Resolução superior',
      'Controle via Wi‑Fi',
    ],
  },
  {
    name: 'Indoor P3.0 Super Brilho',
    size: '1,90 x 0,80 m',
    image: 'https://i.ibb.co/GQkYBvnL/5.jpg',
    features: [
      'Super brilho',
      'Imagens vibrantes',
      'Modularidade',
    ],
  },
  {
    name: 'Outdoor P3.9 HD',
    size: '3 x 6 metros (vertical)',
    image: 'https://i.ibb.co/Zp3v45HW/7.jpg',
    features: [
      'Alta definição',
      'Estrutura em metalon',
      'Alto custo-benefício',
    ],
  },
  {
    name: 'Indoor 2.5 megapixel',
    size: '1,5 x 2,5 metros',
    image: 'https://i.ibb.co/W4JB2wVP/8.jpg',
    features: [
      'Imagens via Wi‑Fi',
      'Estrutura em metalon',
      'Instalação rápida',
    ],
  },
  {
    name: 'Painel Led indoor P 3.9',
    size: '2 x 3',
    image: 'https://i.ibb.co/JwddL0Mx/9.jpg',
    features: [
      'Alta qualidade',
      'Formato vertical',
      'Assistência técnica',
    ],
  },
];

export function Models() {
  return (
    <section id="modelos" className="py-16 lg:py-24 bg-gradient-to-b from-[#111827] to-[#0F172A]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Modelos & <span className="text-gradient-blue">Formatos</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Escolha o painel ideal para seu projeto. Todos com controle remoto e instalação profissional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {models.map((model, index) => {
            const whatsappMessage = encodeURIComponent(`Olá Global X Led! Quero um orçamento do modelo ${model.name} (${model.size}).`);
            return (
              <a
                key={index}
                href={`https://wa.me/5511910085631?text=${whatsappMessage}`}
                className="glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/10 hover:glow-blue group cursor-pointer block"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={model.image}
                    alt={model.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white mb-1">{model.name}</h3>
                    <div className="flex items-center gap-2 text-[#0A84FF]">
                      <Monitor className="h-4 w-4" />
                      <span className="text-sm font-medium">{model.size}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <ul className="space-y-2 mb-6">
                    {model.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                        <CheckCircle className="h-4 w-4 text-[#22C55E] mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-opacity pointer-events-none"
                  >
                    Pedir orçamento
                  </Button>
                </div>
              </a>
            );
          })}
        </div>

        <div className="text-center mt-12 lg:mt-16">
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-[#0A84FF] to-[#4F46E5] hover:opacity-90 transition-all duration-300 hover:glow-blue text-base px-8 h-12"
          >
            <a href="/locacao">Precisa de locação? Clique aqui</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
