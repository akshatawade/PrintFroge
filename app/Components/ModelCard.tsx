"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { motion } from "framer-motion"
import { FaRegHeart, FaHeart } from "react-icons/fa6" // ✅ Use filled heart too
import Pill from "@/app/Components/Pill"
import { ModelCardProps } from "@/app/types"
import placeholderImg from "@/public/placeholder.png"

export default function ModelCard({ model }: ModelCardProps) {
  const [liked, setLiked] = useState(false)

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault() // prevents navigation since the icon is inside a Link
    setLiked(prev => !prev)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.03 }}
    >
      <Link
        href={`/3d-models/${model.id}`}
        className="block group hover:shadow-[0_5px_12px_rgba(0,0,0,0.1)] hover:-translate-y-[3px] transition-all"
        aria-labelledby={`model-${model.id}-title`}
      >
        <div className="overflow-hidden transition-shadow bg-white rounded-lg shadow-md hover:shadow-lg" role="article">
          <div className="relative aspect-square">
            <Image
              src={model.image || placeholderImg.src}
              alt={model.name}
              width={300}
              height={300}
              className="object-cover w-full h-full"
            />
          </div>
          <div className="p-4">
            <div className="flex justify-between mb-2 min-h-[3.5rem]">
              <h2 id={`model-${model.id}-title`} className="text-xl font-semibold text-gray-800 line-clamp-2">
                {model.name}
              </h2>
            </div>
            <p className="text-gray-800 text-sm line-clamp-2 min-h-[2.5rem] leading-[1.25rem]">
              {model.description}
            </p>
            <div className="mt-2">
              <Pill>{model.category}</Pill>
            </div>
            <div className="flex items-center mt-2 text-gray-600">
              <button onClick={handleLike} aria-label="Like model">
                {liked ? (
                  <FaHeart className="w-5 h-5 mr-1 text-red-500" />
                ) : (
                  <FaRegHeart className="w-5 h-5 mr-1 text-gray-400" />
                )}
              </button>
              <span>{model.likes}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
