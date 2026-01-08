export default function ProfessorPage() {
  // 교수 정보 객체
  const professorData = {
    name: "교수명",
    title: "충남대학교 수의과대학 교수",
    profileImage: null, // 이미지 URL을 여기에 넣으면 됩니다
    education: [
      "Ph.D. in Veterinary Medicine",
      "M.S. in Veterinary Anatomy",
      "B.S. in Veterinary Medicine",
    ],
    researchInterests: "비교해부학, 신장병리학, 수의조직학",
    contact: {
      email: "professor@cnu.ac.kr",
      office: "수의과대학 E12동 OOO호",
    },
  };

  return (
    <div className='py-16 md:py-20'>
      <div className='max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8'>
        <h1 className='section-title text-3xl md:text-4xl font-bold mb-10'>
          Professor
        </h1>

        <div className='bg-white rounded-2xl shadow-lg p-8 md:p-12'>
          <div className='grid md:grid-cols-3 gap-8'>
            {/* 프로필 이미지 */}
            <div className='md:col-span-1'>
              <div className='w-48 h-48 bg-gray-200 rounded-full mx-auto mb-6 overflow-hidden'>
                {professorData.profileImage ? (
                  <img
                    src={professorData.profileImage}
                    alt={professorData.name}
                    className='w-full h-full object-cover'
                  />
                ) : (
                  <div className='w-full h-full flex items-center justify-center text-gray-400'>
                    Photo
                  </div>
                )}
              </div>
            </div>

            {/* 교수 정보 */}
            <div className='md:col-span-2'>
              <h2
                className='text-2xl font-bold mb-2'
                style={{ color: "var(--cnu-blue)" }}
              >
                {professorData.name}
              </h2>
              <p className='text-gray-600 mb-6'>{professorData.title}</p>

              <div className='space-y-4'>
                {/* Education */}
                <div>
                  <h3 className='font-bold text-lg mb-2'>Education</h3>
                  <ul className='text-gray-600 space-y-1'>
                    {professorData.education.map((edu, index) => (
                      <li key={index}>• {edu}</li>
                    ))}
                  </ul>
                </div>

                {/* Research Interests */}
                <div>
                  <h3 className='font-bold text-lg mb-2'>Research Interests</h3>
                  <p className='text-gray-600'>
                    {professorData.researchInterests}
                  </p>
                </div>

                {/* Contact */}
                <div>
                  <h3 className='font-bold text-lg mb-2'>Contact</h3>
                  <p className='text-gray-600'>
                    Email: {professorData.contact.email}
                  </p>
                  <p className='text-gray-600'>
                    Office: {professorData.contact.office}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
