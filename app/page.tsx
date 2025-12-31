'use client'

import { useState } from 'react'

export default function Home() {
  const [consumo, setConsumo] = useState('')
  const [tarifa, setTarifa] = useState('')
  const [resultado, setResultado] = useState<any>(null)

  const calcularSistema = (e: React.FormEvent) => {
    e.preventDefault()

    const consumoMensal = parseFloat(consumo)
    const tarifaKwh = parseFloat(tarifa)

    // Cálculos de dimensionamento
    const consumoDiario = consumoMensal / 30
    const horasSolPico = 5 // Média para Brasil
    const eficienciaSistema = 0.8 // 80% de eficiência

    const potenciaNecessaria = consumoDiario / (horasSolPico * eficienciaSistema)
    const numeroPaineis = Math.ceil(potenciaNecessaria / 0.55) // Painéis de 550W
    const potenciaTotal = numeroPaineis * 0.55

    const economiaAnual = consumoMensal * tarifaKwh * 12
    const custoEstimado = potenciaTotal * 3500 // R$ 3.500 por kWp
    const payback = custoEstimado / economiaAnual

    setResultado({
      potenciaTotal: potenciaTotal.toFixed(2),
      numeroPaineis,
      economiaAnual: economiaAnual.toFixed(2),
      economiaMensal: (economiaAnual / 12).toFixed(2),
      custoEstimado: custoEstimado.toFixed(2),
      payback: payback.toFixed(1),
      reducaoCO2: (consumoMensal * 12 * 0.084).toFixed(2) // 84g CO2 por kWh
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-solar-dark via-solar-blue to-solar-dark">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-solar-yellow rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-solar-dark" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-white text-xl font-bold">SolarCalc</span>
          </div>
          <div className="hidden md:flex space-x-6 text-white">
            <a href="#calculadora" className="hover:text-solar-yellow transition">Calculadora</a>
            <a href="#beneficios" className="hover:text-solar-yellow transition">Benefícios</a>
            <a href="#contato" className="hover:text-solar-yellow transition">Contato</a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
          Energia Solar para o <span className="text-solar-yellow">Seu Futuro</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Calcule o dimensionamento ideal do seu sistema fotovoltaico e descubra quanto você pode economizar com energia limpa e sustentável
        </p>
        <a href="#calculadora" className="bg-solar-yellow hover:bg-solar-orange text-solar-dark font-bold py-4 px-8 rounded-full transition transform hover:scale-105 inline-block">
          Calcular Agora
        </a>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <div className="text-4xl font-bold text-solar-yellow mb-2">90%</div>
            <div className="text-white">Redução na Conta de Luz</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <div className="text-4xl font-bold text-solar-yellow mb-2">25 anos</div>
            <div className="text-white">Vida Útil dos Painéis</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
            <div className="text-4xl font-bold text-solar-yellow mb-2">5-7 anos</div>
            <div className="text-white">Retorno do Investimento</div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section id="calculadora" className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 bg-gradient-to-br from-solar-yellow to-solar-orange p-8 text-solar-dark">
              <h2 className="text-3xl font-bold mb-4">Calculadora Solar</h2>
              <p className="mb-6">Preencha os dados abaixo para descobrir o sistema ideal para você</p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                  </svg>
                  <span className="font-semibold">Dimensionamento Preciso</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                  </svg>
                  <span className="font-semibold">Economia Estimada</span>
                </div>
                <div className="flex items-center space-x-3">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="font-semibold">Retorno do Investimento</span>
                </div>
              </div>
            </div>

            <div className="md:w-1/2 p-8">
              <form onSubmit={calcularSistema} className="space-y-6">
                <div>
                  <label htmlFor="consumo" className="block text-sm font-medium text-gray-700 mb-2">
                    Consumo Mensal (kWh)
                  </label>
                  <input
                    type="number"
                    id="consumo"
                    value={consumo}
                    onChange={(e) => setConsumo(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solar-yellow focus:border-transparent"
                    placeholder="Ex: 350"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Verifique sua conta de luz</p>
                </div>

                <div>
                  <label htmlFor="tarifa" className="block text-sm font-medium text-gray-700 mb-2">
                    Tarifa (R$ por kWh)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    id="tarifa"
                    value={tarifa}
                    onChange={(e) => setTarifa(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-solar-yellow focus:border-transparent"
                    placeholder="Ex: 0.85"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Valor médio do kWh na sua região</p>
                </div>

                <button
                  type="submit"
                  className="w-full bg-solar-orange hover:bg-solar-yellow text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105"
                >
                  Calcular Sistema
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {resultado && (
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
            <h3 className="text-3xl font-bold text-solar-dark mb-8 text-center">
              Seu Sistema Fotovoltaico
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-solar-yellow to-solar-orange p-6 rounded-lg text-solar-dark">
                <div className="text-sm font-semibold mb-2">Potência do Sistema</div>
                <div className="text-4xl font-bold">{resultado.potenciaTotal} kWp</div>
              </div>

              <div className="bg-gradient-to-br from-solar-blue to-solar-dark p-6 rounded-lg text-white">
                <div className="text-sm font-semibold mb-2">Número de Painéis</div>
                <div className="text-4xl font-bold">{resultado.numeroPaineis} painéis</div>
                <div className="text-xs mt-1">Painéis de 550W</div>
              </div>

              <div className="bg-green-500 p-6 rounded-lg text-white">
                <div className="text-sm font-semibold mb-2">Economia Mensal</div>
                <div className="text-4xl font-bold">R$ {resultado.economiaMensal}</div>
              </div>

              <div className="bg-green-600 p-6 rounded-lg text-white">
                <div className="text-sm font-semibold mb-2">Economia Anual</div>
                <div className="text-4xl font-bold">R$ {resultado.economiaAnual}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border-2 border-gray-200 p-6 rounded-lg text-center">
                <div className="text-gray-600 mb-2">Investimento Estimado</div>
                <div className="text-2xl font-bold text-solar-dark">R$ {resultado.custoEstimado}</div>
              </div>

              <div className="border-2 border-gray-200 p-6 rounded-lg text-center">
                <div className="text-gray-600 mb-2">Payback</div>
                <div className="text-2xl font-bold text-solar-orange">{resultado.payback} anos</div>
              </div>

              <div className="border-2 border-gray-200 p-6 rounded-lg text-center">
                <div className="text-gray-600 mb-2">Redução CO₂/ano</div>
                <div className="text-2xl font-bold text-green-600">{resultado.reducaoCO2} kg</div>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 border-l-4 border-solar-blue p-6 rounded">
              <p className="text-sm text-gray-700">
                <strong>Nota:</strong> Os valores são estimativas baseadas em médias nacionais. Para um orçamento preciso e personalizado, entre em contato com um de nossos consultores especializados.
              </p>
            </div>

            <div className="mt-8 text-center">
              <button className="bg-solar-blue hover:bg-solar-dark text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105">
                Solicitar Orçamento Detalhado
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      <section id="beneficios" className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Por que Energia Solar?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 text-white">
            <div className="w-16 h-16 bg-solar-yellow rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-solar-dark" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Economia Real</h3>
            <p className="text-gray-300">Reduza até 90% da sua conta de luz e proteja-se contra aumentos nas tarifas de energia.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 text-white">
            <div className="w-16 h-16 bg-solar-yellow rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-solar-dark" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Sustentabilidade</h3>
            <p className="text-gray-300">Contribua para um planeta mais limpo reduzindo sua pegada de carbono significativamente.</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 text-white">
            <div className="w-16 h-16 bg-solar-yellow rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-solar-dark" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Valorização</h3>
            <p className="text-gray-300">Imóveis com energia solar têm valorização de até 30% no mercado.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto bg-gradient-to-r from-solar-yellow to-solar-orange rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold text-solar-dark mb-4">
            Pronto para Economizar?
          </h2>
          <p className="text-lg text-solar-dark mb-8">
            Entre em contato e receba um orçamento personalizado para seu sistema fotovoltaico
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-solar-dark hover:bg-solar-blue text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105">
              Falar no WhatsApp
            </button>
            <button className="bg-white hover:bg-gray-100 text-solar-dark font-bold py-3 px-8 rounded-lg transition transform hover:scale-105">
              Solicitar Orçamento
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-white/10">
        <div className="text-center text-gray-400">
          <p>&copy; 2024 SolarCalc. Energia limpa para um futuro sustentável.</p>
        </div>
      </footer>
    </div>
  )
}
