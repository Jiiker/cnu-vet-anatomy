export default function ContactPage() {
  return (
    <div className='py-16 md:py-20'>
      <div className='max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8'>
        <h1 className='section-title text-3xl md:text-4xl font-bold mb-10'>
          Contact Us
        </h1>

        <div className='grid md:grid-cols-2 gap-12'>
          <div className='bg-white rounded-2xl shadow-lg p-8'>
            <h2
              className='text-2xl font-bold mb-6'
              style={{ color: "var(--cnu-blue)" }}
            >
              연락처
            </h2>

            <div className='space-y-4'>
              <div className='flex items-start gap-4'>
                <svg
                  className='w-6 h-6 flex-shrink-0 mt-1'
                  style={{ fill: "var(--cnu-blue)" }}
                  viewBox='0 0 20 20'
                >
                  <path
                    fillRule='evenodd'
                    d='M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z'
                    clipRule='evenodd'
                  />
                </svg>
                <div>
                  <h3 className='font-bold mb-1'>주소</h3>
                  <p className='text-gray-600'>
                    대전광역시 유성구 대학로 99
                    <br />
                    충남대학교 수의과대학(E12) OO호
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <svg
                  className='w-6 h-6 flex-shrink-0 mt-1'
                  style={{ fill: "var(--cnu-blue)" }}
                  viewBox='0 0 20 20'
                >
                  <path d='M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z' />
                  <path d='M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z' />
                </svg>
                <div>
                  <h3 className='font-bold mb-1'>이메일</h3>
                  <p className='text-gray-600'>professor@cnu.ac.kr</p>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <svg
                  className='w-6 h-6 flex-shrink-0 mt-1'
                  style={{ fill: "var(--cnu-blue)" }}
                  viewBox='0 0 20 20'
                >
                  <path d='M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z' />
                </svg>
                <div>
                  <h3 className='font-bold mb-1'>전화</h3>
                  <p className='text-gray-600'>042-821-XXXX</p>
                </div>
              </div>
            </div>
          </div>

          <div className='bg-gray-100 rounded-2xl p-8'>
            <h2
              className='text-2xl font-bold mb-6'
              style={{ color: "var(--cnu-blue)" }}
            >
              찾아오시는 길
            </h2>
            <div className='bg-gray-300 h-64 rounded-lg flex items-center justify-center text-gray-600'>
              지도 영역 (추후 Google Maps 또는 Kakao Map 연동)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
