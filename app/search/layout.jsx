import CategoryList from '@/Component/CategoryList'
import React from 'react'

export default function layout({ children }) {
  return (
<div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-24 px-4">

  {/* Sidebar */}
  <div className="lg:col-span-1">
    <p className="text-sm sm:text-base font-normal text-[#4B5563] mb-4">
      Browse through the doctors specialist.
    </p>
    <CategoryList />
  </div>

  {/* Content */}
  <div className="lg:col-span-3">
    {children}
  </div>

</div>
  )
}
