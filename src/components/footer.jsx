import React from 'react'

export default function Footer() {
  return (
    <div>
      <div className="bg-linear-to-tl from-amber-400 via-amber-600 to-zinc-800 text-white py-6">
        <div className="container flex justify-between items-center mx-auto px-4">
          <p className="text-4xl sm:text-6xl md:text-9xl font-extrabold bg-clip-text text-transparent bg-[linear-gradient(to_right,theme(colors.indigo.400),theme(colors.indigo.100),theme(colors.sky.400),theme(colors.fuchsia.400),theme(colors.sky.400),theme(colors.indigo.100),theme(colors.indigo.400))] bg-[length:200%_auto] animate-gradient">
            MatLink
          </p>
          {/* <p className="text-4xl sm:text-6xl md:text-9xl font-extrabold text-black/60">
            MatLink
          </p> */}
          <p className="text-xs sm:text-sm md:text-base">
            &copy; {new Date().getFullYear()} MatLink. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}
