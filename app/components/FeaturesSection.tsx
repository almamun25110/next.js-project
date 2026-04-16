"use client";
import Link from "next/link";
import coursesData from "../data/music_courses.json";
import { BackgroundGradient } from "./ui/background-gradient";

interface Coures {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
}

function FeaturesSection() {
  const featuredCourses = coursesData.courses.filter(
    (course: Coures) => course.isFeatured,
  );

  return (
    <div className=" py-12 bg-gray-900">
      <div>
        <div className=" text-center">
          <h2 className=" text-base font-semibold text-teal-600 tracking-wide uppercase">
            FEATURED COURSES
          </h2>
          <p className=" mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white md:text-4xl">
            Learn with the best
          </p>
        </div>
        <div className=" mt-10">
          <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center px-10">
            {featuredCourses.map((course:Coures) => {
              return (
                <div key={course.id} className="flex justify-center items-center">
                  <BackgroundGradient className=" flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm">
                    <div className=" p-4 sm:p-6 flex flex-col justify-center items-center grow">
                      <p className=" text-lg sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">
                        {course.title}
                      </p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 grow">
                        {course.description}
                      </p>
                      <Link href={`/courses/${course.slug}`} className=" pt-2 hover:text-gray-400 duration-200">Learn more</Link>
                    </div>
                  </BackgroundGradient>
                </div>
              );
            })}
            </div>
        </div>
        <div className=" mt-20 text-center">
          <Link
            href={"/courses"}
            className=" px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:text-blue-700 transition duration-200"
          >
            View All Courses
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FeaturesSection;
