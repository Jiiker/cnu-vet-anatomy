import Hero from "./components/Hero";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Laboratory Mission */}
      <section className='py-16 md:py-20'>
        <div className='max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid md:grid-cols-2 gap-12 items-center'>
            {/* 왼쪽: 텍스트 */}
            <div>
              <h2 className='section-title text-3xl md:text-4xl font-bold mb-10'>
                Laboratory Mission
              </h2>
              <p className='text-lg md:text-xl leading-relaxed mb-6'>
                우리는 비교해부학적 관점에서 동물의 신장 구조를 분석하고,
                <br />
                신장 질환의 메커니즘을 밝혀 수의학 발전에 기여합니다.
              </p>
              <p className='text-gray-600 leading-relaxed'>
                본 실험실은 충남대학교 수의과대학에 소속되어 있으며, 최신
                조직학적 기법과 분자생물학적 도구를 활용하여 신장의 기능적
                단위인 네프론의 변화를 연구하고 있습니다.
              </p>
            </div>

            <div className='flex justify-center'>
              <div className='relative w-64 h-64 md:w-80 md:h-80'>
                <div className='absolute inset-0 bg-blue-100 rounded-full opacity-40'></div>

                <div className='absolute inset-[20%] bg-blue-300 rounded-full opacity-50'></div>
                <div
                  className='absolute inset-[40%] rounded-full'
                  style={{ backgroundColor: "var(--cnu-blue)" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <section className='py-16 md:py-20 bg-gray-50'>
        <div className='max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8'>
          <h2 className='section-title text-3xl md:text-4xl font-bold mb-10'>
            Research Interests
          </h2>
          <div className='grid md:grid-cols-3 gap-8'>
            {/* Renal Histology 카드 */}
            <div className='bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl'>
              <div className='mb-4'>
                <i
                  className='fa-solid fa-vial fa-2x'
                  style={{ color: "var(--icon-blue)" }}
                ></i>
              </div>
              <h4 className='text-xl font-bold mb-3'>Renal Histology</h4>
              <p className='text-gray-600'>
                다양한 동물 종의 신장 미세구조 비교 연구 및 조직학적 분석
              </p>
            </div>

            {/* Kidney Disease 카드 */}
            <div className='bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl'>
              <div className='mb-4'>
                <i
                  className='fa-solid fa-dna fa-2x'
                  style={{ color: "var(--icon-blue)" }}
                ></i>
              </div>
              <h4 className='text-xl font-bold mb-3'>Kidney Disease</h4>
              <p className='text-gray-600'>
                만성 신부전 및 급성 신손상의 병태생리학적 기전 규명
              </p>
            </div>

            {/* Comparative Anatomy 카드 */}
            <div className='bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl'>
              <div className='mb-4'>
                <i
                  className='fa-solid fa-stethoscope fa-2x'
                  style={{ color: "var(--icon-blue)" }}
                ></i>
              </div>
              <h4 className='text-xl font-bold mb-3'>Comparative Anatomy</h4>
              <p className='text-gray-600'>
                수의해부학적 지식을 바탕으로 한 새로운 진단 및 치료 모델 제시
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
