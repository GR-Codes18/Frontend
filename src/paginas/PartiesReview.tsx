import { useState } from 'react'
import Layout from '../componentes/Layout'
import { partidos } from '../data/samplePeru'
import Modal from '../componentes/Modal'

export default function PartiesReview() {
  const [selected, setSelected] = useState<string | null>(null)
  const partido = partidos.find(p => p.id === selected)

  return (
    <Layout>
      <div className="min-h-screen px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Partidos Políticos</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-4xl mx-auto px-4">
            Conoce los principales partidos políticos del Perú, sus propuestas y posiciones ideológicas para
            tomar una decisión informada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 max-w-[1920px] mx-auto px-2">
          {partidos.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="p-6 xl:p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-2xl
                    ${p.id === 'AP' ? 'bg-red-600' : 
                    p.id === 'APP' ? 'bg-blue-500' :
                    p.id === 'FP' ? 'bg-orange-500' :
                    p.id === 'PM' ? 'bg-purple-600' :
                    p.id === 'PL' ? 'bg-red-700' :
                    'bg-teal-600'}`}>
                    {p.id}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">{p.nombre}</h3>
                    <p className="text-sm text-gray-500">Fundado en {p.fundacion}</p>
                  </div>
                </div>
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                    {p.ideologia}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{p.descripcion}</p>
                <button
                  onClick={() => setSelected(p.id)}
                  className="w-full mt-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>

        <Modal open={!!partido} onClose={() => setSelected(null)}>
          {partido && (
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-20 h-20 rounded-lg flex items-center justify-center text-white font-bold text-3xl
                  ${partido.id === 'AP' ? 'bg-red-600' : 
                  partido.id === 'APP' ? 'bg-blue-500' :
                  partido.id === 'FP' ? 'bg-orange-500' :
                  partido.id === 'PM' ? 'bg-purple-600' :
                  partido.id === 'PL' ? 'bg-red-700' :
                  'bg-teal-600'}`}>
                  {partido.id}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{partido.nombre}</h2>
                  <p className="text-gray-600">Fundado en {partido.fundacion}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Información General</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Fundación</p>
                      <p className="font-medium">{partido.fundacion}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Ideología</p>
                      <p className="font-medium">{partido.ideologia}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Líder actual</p>
                      <p className="font-medium">{partido.liderActual}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Descripción</h3>
                  <p className="text-gray-700">{partido.descripcion}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-2">Principales Propuestas</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    {partido.propuestas?.map((propuesta, index) => (
                      <li key={index} className="text-gray-700">{propuesta}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </Layout>
  )
}
