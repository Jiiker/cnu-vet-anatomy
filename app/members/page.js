"use client";

import { useState } from "react";

export default function MembersPage() {
  const [activeTab, setActiveTab] = useState("current"); // 'current' 또는 'alumni'

  const members = [
    {
      name: "석사과정 1",
      role: "M.S. Student",
      research: "신장 조직학",
      status: "current",
      profileImage: null,
    },
    {
      name: "석사과정 2",
      role: "M.S. Student",
      research: "비교해부학",
      status: "current",
      profileImage: null,
    },
    {
      name: "학부연구생 1",
      role: "Undergraduate Researcher",
      research: "병리학",
      status: "current",
      profileImage: null,
    },
    {
      name: "졸업생 1",
      role: "M.S. Graduate",
      research: "신장병리학",
      status: "alumni",
      graduationYear: "2023",
      profileImage: null,
    },
    {
      name: "졸업생 2",
      role: "Ph.D. Graduate",
      research: "비교해부학",
      status: "alumni",
      graduationYear: "2022",
      profileImage: null,
    },
  ];

  // 현재 탭에 따라 멤버 필터링
  const filteredMembers = members.filter(
    (member) => member.status === activeTab
  );

  return (
    <div className='py-16 md:py-20'>
      <div className='max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8'>
        <h1 className='section-title text-3xl md:text-4xl font-bold mb-10'>
          Members
        </h1>

        {/* 탭 메뉴 */}
        <div className='flex gap-4 mb-8 border-b border-gray-200'>
          <button
            onClick={() => setActiveTab("current")}
            className={`px-6 py-3 font-semibold transition-colors relative ${
              activeTab === "current"
                ? "text-[var(--cnu-blue)]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            재학생
            {activeTab === "current" && (
              <div
                className='absolute bottom-0 left-0 right-0 h-0.5'
                style={{ backgroundColor: "var(--cnu-blue)" }}
              ></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab("alumni")}
            className={`px-6 py-3 font-semibold transition-colors relative ${
              activeTab === "alumni"
                ? "text-[var(--cnu-blue)]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            졸업생
            {activeTab === "alumni" && (
              <div
                className='absolute bottom-0 left-0 right-0 h-0.5'
                style={{ backgroundColor: "var(--cnu-blue)" }}
              ></div>
            )}
          </button>
        </div>

        {/* 멤버 카드 그리드 */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {filteredMembers.map((member, index) => (
            <div
              key={index}
              className='bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow'
            >
              <div className='w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden'>
                {member.profileImage ? (
                  <img
                    src={member.profileImage}
                    alt={member.name}
                    className='w-full h-full object-cover'
                  />
                ) : (
                  <div className='w-full h-full flex items-center justify-center text-gray-400'>
                    Photo
                  </div>
                )}
              </div>
              <h3
                className='text-xl font-bold mb-1'
                style={{ color: "var(--cnu-blue)" }}
              >
                {member.name}
              </h3>
              <p className='text-gray-600 text-sm mb-2'>
                {member.role}
                {member.graduationYear && ` (${member.graduationYear})`}
              </p>
              <p className='text-gray-500 text-sm'>{member.research}</p>
            </div>
          ))}
        </div>

        {/* 멤버가 없을 때 */}
        {filteredMembers.length === 0 && (
          <div className='text-center py-16 text-gray-500'>
            {activeTab === "current"
              ? "현재 재학 중인 멤버가 없습니다."
              : "등록된 졸업생이 없습니다."}
          </div>
        )}
      </div>
    </div>
  );
}
