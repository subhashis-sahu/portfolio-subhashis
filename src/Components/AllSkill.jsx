import React from "react";
import WebIcon from "@mui/icons-material/Web";
import CameraIcon from "@mui/icons-material/Camera";
import CreateIcon from "@mui/icons-material/Create";

import {
  SiOpenjdk,
  SiSpringboot,
  SiReact,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiJavascript,
  SiThymeleaf,
} from "react-icons/si";

import { FaDatabase } from "react-icons/fa";
import { BsShieldLockFill } from "react-icons/bs";
import { MdApi } from "react-icons/md";

import "./AllSkill.css";

function AllSkill() {
  const skills = [
    { Icon: SiOpenjdk, bg: "bg-orange-600" },
    { Icon: SiSpringboot, bg: "bg-green-600" },
    { Icon: SiThymeleaf, bg: "bg-green-800" },
    { Icon: SiReact, bg: "bg-cyan-500" },
    { Icon: MdApi, bg: "bg-gray-600" },
    { Icon: BsShieldLockFill, bg: "bg-purple-600" },
    { Icon: SiMysql, bg: "bg-blue-600" },
    { Icon: SiPostgresql, bg: "bg-indigo-600" },
    { Icon: SiGit, bg: "bg-red-600" },
    { Icon: SiGithub, bg: "bg-black" },
    { Icon: SiHtml5, bg: "bg-orange-500" },
    { Icon: SiCss3, bg: "bg-blue-500" },
    { Icon: SiTailwindcss, bg: "bg-sky-400" },
    { Icon: SiJavascript, bg: "bg-yellow-400" },
    { Icon: FaDatabase, bg: "bg-yellow-500" },
  ];

  return (
    <div className="flex flex-col gap-1 w-full md:w-3/4 min-w-0 items-center justify-center py-12">

      {/* Services Heading */}

      <p className="text-gray-400 uppercase text-sm">
        What I Offer
      </p>

      <p className="text-3xl font-bold mb-8">
        My Services
      </p>

      {/* Services Cards */}

      <div className="flex flex-col md:flex-row justify-center gap-6 px-6 w-full max-w-6xl">

        {/* Web Development */}

        <div className="p-6 rounded-xl border min-h-[220px] border-gray-700 w-full md:w-1/3 hover:shadow-lg hover:shadow-gray-200/20 transition duration-300 hover:scale-105">

          <WebIcon
            className="text-white"
            fontSize="large"
          />

          <p className="text-lg font-bold mb-2 mt-3 text-teal-400">
            Web Development
          </p>

          <p className="text-gray-200 text-sm leading-relaxed">
            Full-stack web development expertise in Java,
            Spring Boot, Thymeleaf, and React, building
            secure and scalable applications with clean
            architecture and efficient API integration.
          </p>

        </div>

        {/* UI/UX Design */}

        <div className="p-6 rounded-xl min-h-[220px] border border-gray-700 w-full md:w-1/3 hover:shadow-lg hover:shadow-gray-200/20 hover:scale-105 transition duration-300">

          <CreateIcon
            className="text-white"
            fontSize="large"
          />

          <p className="text-lg font-bold mb-2 mt-3 text-teal-400">
            UI/UX Design
          </p>

          <p className="text-gray-200 text-sm leading-relaxed">
            Creating modern, responsive, and user-friendly
            interfaces focused on seamless user experience
            and clean visual design.
          </p>

        </div>

        {/* Photography */}

        <div className="p-6 rounded-xl border min-h-[220px] border-gray-700 w-full md:w-1/3 hover:shadow-lg hover:shadow-gray-200/20 hover:scale-105 transition duration-300">

          <CameraIcon
            className="text-white"
            fontSize="large"
          />

          <p className="text-lg font-bold mb-2 mt-3 text-teal-400">
            Photography
          </p>

          <p className="text-gray-200 text-sm leading-relaxed">
            Professional portrait photography delivering
            expressive, high-quality images with strong
            attention to lighting and composition.
          </p>

        </div>

      </div>

      {/* Skills Heading */}

      <p className="text-3xl font-bold mb-8 mt-9">
        My Skills
      </p>

      {/* Auto Scrolling Skills */}

      <div className="w-full flex justify-center">

        <div className="skills-wrapper w-full max-w-6xl overflow-hidden">

          <div className="skills-scroll">

            {[0, 1].map((group) => (

              <ul
                key={group}
                aria-hidden={group === 1}
                className="flex shrink-0 gap-8 pr-8 py-4 items-center"
              >

                {skills.map(({ Icon, bg }, index) => (

                  <li
                    key={index}
                    className={`skill-box shrink-0 ${bg}`}
                  >
                    <Icon
                      className={`text-2xl ${
                        bg === "bg-yellow-400" ||
                        bg === "bg-yellow-500" ||
                        bg === "bg-cyan-500"
                          ? "text-black"
                          : "text-white"
                      }`}
                    />
                  </li>

                ))}

              </ul>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default AllSkill;