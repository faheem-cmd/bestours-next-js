"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import Image from "next/image"; // Recommended for Next.js images
import im from "./im2.jpg"; // Import the image from the same folder
import { usePackageData } from "../store/auth";
import { useRouter } from "next/router";
import { INTERNATIONAL_PACKAGES } from "./constants";

export const Destination = ({ packageName, data }: any) => {
  const router = useRouter();
  const { setPackageData } = usePackageData();

  const handleClick = (item: any) => {
    setPackageData(item); // save the data in state
    setTimeout(async () => {
      await router.push({
        pathname: "/detail",
      });
    }, 300);
  };
  // const dataImage = [
  //   {
  //     image_url:
  //       "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1353&q=80",
  //     rate: "4.6",
  //   },
  //   {
  //     image_url:
  //       "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1350&q=80",
  //     rate: "5.0",
  //   },
  //   {
  //     image_url:
  //       "https://images.unsplash.com/photo-1498855926480-d98e83099315?auto=format&fit=crop&w=1350&q=80",
  //     rate: "4.6",
  //   },
  //   {
  //     image_url:
  //       "https://images.unsplash.com/photo-1579981633051-529120895bac?auto=format&fit=crop&w=1350&q=80",
  //     rate: "4.6",
  //   },
  //   {
  // image_url:
  //   "https://images.unsplash.com/photo-1516370873344-fb7c61054fa9?auto=format&fit=crop&w=1350&q=80",
  //     rate: "4.6",
  //   },
  //   {
  //     image_url:
  //       "https://images.unsplash.com/photo-1565619109666-b8bfe0e95ceb?auto=format&fit=crop&w=1350&q=80",
  //     rate: "4.6",
  //   },
  //   {
  //     image_url:
  //       "https://images.unsplash.com/photo-1515315230580-4299548a2e45?auto=format&fit=crop&w=1350&q=80",
  //     rate: "4.6",
  //   },
  //   {
  //     image_url:
  //       "https://images.unsplash.com/photo-1586016413664-864c0dd76f53?auto=format&fit=crop&w=1350&q=80",
  //     rate: "4.6",
  //   },
  // ];

  return (
    <div className="px-4 mt-20">
      {/* Top section */}
      <div className="flex flex-col items-center mb-10">
        <h2 className="text-3xl font-bold mt-4">{packageName}</h2>
      </div>

      {/* Destinations grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {data?.map((item, key) => {
          const ref = useRef(null);
          const isInView = useInView(ref, { once: true });

          return (
            <motion.div
              key={key}
              ref={ref}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: "easeOut", delay: key * 0.1 }}
            >
              <Link
                href={{}}
                onClick={() => {
                  handleClick(item);
                }}
              >
                <div className="cursor-pointer">
                  <img
                    src={item.image_url}
                    className="object-cover w-full h-60 rounded-md hover:opacity-75 transition duration-300"
                    alt="Destination"
                  />
                  <div className="py-3">
                    <div className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="w-4 h-4 text-red-500 fill-current"
                      >
                        <g data-name="Layer 2">
                          <g data-name="star">
                            <rect
                              width="24"
                              height="24"
                              transform="rotate(90 12 12)"
                              opacity="0"
                            />
                            <path d="M17.56 21a1 1 0 0 1-.46-.11L12 18.22l-5.1 2.67a1 1 0 0 1-1.45-1.06l1-5.63-4.12-4a1 1 0 0 1-.25-1 1 1 0 0 1 .81-.68l5.7-.83 2.51-5.13a1 1 0 0 1 1.8 0l2.54 5.12 5.7.83a1 1 0 0 1 .81.68 1 1 0 0 1-.25 1l-4.12 4 1 5.63a1 1 0 0 1-.4 1 1 1 0 0 1-.62.18z" />
                          </g>
                        </g>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mt-1">{item.country}</h4>
                      <label className="text-gray-500 text-sm">
                        17 places to visit
                      </label>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
