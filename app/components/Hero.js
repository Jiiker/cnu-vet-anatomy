export default function Hero() {
  return (
    <header
      className='relative w-full bg-cover bg-center text-white py-24 md:py-32'
      style={{
        backgroundImage: `linear-gradient(rgba(0, 64, 152, 0.85), rgba(0, 64, 152, 0.85)), url('https://images.unsplash.com/photo-1579152276503-0850210c149a?auto=format&fit=crop&q=80')`,
      }}
    >
      <div className='max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 text-center'>
        <h2 className='text-3xl md:text-5xl font-bold mb-4'>
          충남대학교 수의과대학 해부학실험실
        </h2>
        <p className='text-xl md:text-2xl font-light mb-4'>
          Comparative Anatomy & Kidney Research Laboratory
        </p>
        <hr className='mx-auto w-24 border-t-2 border-white/30 mb-6' />
        <p className='text-base md:text-lg max-w-2xl mx-auto'>
          동물 해부학적 구조를 바탕으로 신장의 생리 및 병태생리를 심도 있게
          연구합니다.
        </p>
      </div>
    </header>
  );
}
