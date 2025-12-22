"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { usePackageData } from "../store/auth";
// import { useRouter } from "next/router";
import { useRouter } from "next/navigation";

export const Destination = ({ packageName, data }: any) => {
  const router = useRouter();
  const { setPackageData } = usePackageData();

  const handleClick = (item: any) => {
    setPackageData(item);
    setTimeout(() => {
      router.push("/detail");
    }, 200);
  };

  return (
    <div className="px-4 mt-20">
      <div className="flex flex-col items-center mb-10">
        <h2 className="text-3xl font-bold mt-4">{packageName}</h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {data?.map((item: any, key: number) => {
          const ref = useRef(null);
          const isInView = useInView(ref, { once: true });

          return (
            <motion.div
              key={key}
              ref={ref}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: key * 0.022,
              }}
              className="cursor-pointer"
              onClick={() => handleClick(item)}
            >
              {/* FIXED IMAGE */}
              <div className="relative w-full h-48 rounded-md overflow-hidden">
                <Image
                  src={item.image_url}
                  alt={item.country}
                  fill
                  className="object-cover"
                  sizes="
                    (max-width: 640px) 50vw,
                    (max-width: 1024px) 33vw,
                    25vw
                  "
                />
              </div>

              {/* Content */}
              <div className="py-3">
                <div className="flex items-center justify-center">
                  <h4 className="font-semibold mt-1 text-center">
                    {item.country}
                  </h4>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
