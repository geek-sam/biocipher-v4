import { useCallback, useState } from "react";
import { teamMembers, type TeamMember } from "../../../data/dataConfig";
import TeamMemberModal from "../../common/TeamMemberModal";
import { Scan, Unfold } from "../../common/Reveal";

const TeamSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const closeModal = useCallback(() => {
    setSelectedMember(null);
  }, []);

  return (
    <>
      <section className="under-sheet pt-28 text-ink md:pt-40">
          <div className="shell">
            {/* Logo */}
            <div className="mb-5 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amethyst">
                <span className="text-md font-bold text-white">✿</span>
              </span>

              <span className="text-lg font-bold tracking-tight">
                BioCipher<span className="ml-0.5 text-[10px] align-top">™</span>
              </span>
            </div>

            {/* Heading */}
            <Scan className="display">
              Meet the team
              <br />
              <span>behind the growth.</span>
            </Scan>

            {/* Team Grid */}
            <div className="mt-12 grid grid-cols-1 gap-x-12 border-t border-[#d8d0e8] md:mt-20 lg:grid-cols-2">
              {/* Add type to the index value */}
              {teamMembers.map((member, index: number) => {
                const isActive = activeIndex === index;

                return (
                  <button
                    key={member.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => {
                      setActiveIndex(index);
                      setSelectedMember(member);
                    }}
                    aria-label={`View ${member.name}'s profile`}
                    className="group relative flex min-w-0 cursor-pointer items-center gap-5 border-b border-[#d8d0e8] py-5 text-left md:gap-7 md:py-6"
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    {/* Avatar */}
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[28px_6px] bg-white transition-[border-radius] duration-500 group-hover:rounded-[6px_28px] group-focus-visible:rounded-[6px_28px] md:h-28 md:w-28">
                      <img
                        src={member.image}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-700 ${
                          isActive
                            ? "scale-110"
                            : "scale-100"
                        }`}
                      />
                    </div>

                    {/* Name and Role */}
                    <div className="min-w-0 flex-1">
                      <h3 className="title text-xl md:text-[26px]">
                        {member.name}
                      </h3>

                      <p
                        className="mt-1.5 text-[15px] text-ink-2 md:text-base"
                      >
                        {member.role}
                      </p>
                    </div>

                    {/* Number */}
                    <span
                      className="hidden text-base text-ink-2 tabular-nums sm:block"
                    >
                      {String(member.id).padStart(2, "0")}
                    </span>

                    {/* Plus Button */}
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[5px] transition-all duration-500 ${
                        isActive
                          ? "rotate-90 border-orchid bg-orchid text-night"
                          : "border-[#cbbfe0] text-ink"
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Hiring Area */}
            <div className="mt-20 grid grid-cols-1 items-end gap-10 md:mt-32 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              {/* Hiring Image */}
              <Unfold className="aspect-[1.5/1] w-full">
                <img
                  src="team-hiring.png"
                  alt="BioCipher team welcoming a new colleague"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Unfold>

              {/* Hiring Content */}
              <div className="flex flex-col items-start pb-1 md:pb-1">
                <h3 className="display !text-[clamp(2rem,3.6vw,3.75rem)]">
                  Join us,
                  <br />
                  we're hiring.
                </h3>

                <p className="lede mt-6 max-w-[24em] text-ink-2">
                  We're looking for highly ambitious and talented people to help
                  us drive real growth.
                </p>

                <a
                  href="mailto:careers@BioCipher.com"
                  className="btn btn-night mt-8"
                >
                  Apply Now
                  <span className="h-2 w-2 rounded-full bg-sky" />
                </a>
              </div>
            </div>
          </div>
      </section>

      {/* Profile Modal */}
      <TeamMemberModal member={selectedMember} onClose={closeModal} />
    </>
  );
};

export default TeamSection;
