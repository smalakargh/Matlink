import React from 'react'

export default function Footer() {
  return (
    <div>
      <div className="bg-black/90 text-white py-6">
        <div className="container flex justify-between mx-auto px-4">
            <p className="font-bold text-3xl">MatLink</p>
          <p>
            &copy; {new Date().getFullYear()} MatLink. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}
