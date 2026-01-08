export default function PublicationsPage() {
  const publications = [
    {
      year: "2024",
      title: "Histological Analysis of Renal Tubules in Domestic Animals",
      journal: "Journal of Vet Sci.",
      authors: "",
    },
    {
      year: "2023",
      title: "Pathological changes in Feline Chronic Kidney Disease",
      journal: "Veterinary Medicine",
      authors: "",
    },
  ];

  return (
    <div className='py-16 md:py-20'>
      <div className='max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8'>
        <h1 className='section-title text-3xl md:text-4xl font-bold mb-10'>
          Publications
        </h1>

        <div className='space-y-4'>
          {publications.map((pub, index) => (
            <div
              key={index}
              className='bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow'
            >
              <div className='flex items-start gap-4'>
                <span
                  className='text-white px-3 py-1 rounded text-sm font-bold flex-shrink-0'
                  style={{ backgroundColor: "var(--cnu-blue)" }}
                >
                  {pub.year}
                </span>
                <div>
                  <h3 className='font-bold text-lg text-gray-800 mb-2'>
                    {pub.title}
                  </h3>
                  <p className='text-gray-500 text-sm italic'>{pub.journal}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
