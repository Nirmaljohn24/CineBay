import React, { useEffect, useState, useRef } from "react";

const Content = () => {
  const [awards, setAwards] = useState(0);
  const [placement, setPlacement] = useState(0);
  const [alumni, setAlumni] = useState(0);
  const [hasCounted, setHasCounted] = useState(false);

  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasCounted) {
            setHasCounted(true);
            animateNumbers();
          }
        });
      },
      { threshold: 0.5 } // Trigger when 50% of the section is visible
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [hasCounted]);

  const animateNumbers = () => {
    // Awards
    let awardStart = 0;
    const awardEnd = 150;
    const awardDuration = 2000;
    const awardIncrementTime = Math.floor(awardDuration / awardEnd);

    const awardTimer = setInterval(() => {
      awardStart += 1;
      setAwards(awardStart);
      if (awardStart === awardEnd) clearInterval(awardTimer);
    }, awardIncrementTime);

    // Placement
    let placementStart = 0;
    const placementEnd = 99;
    const placementDuration = 2000;
    const placementIncrementTime = Math.floor(placementDuration / placementEnd);

    const placementTimer = setInterval(() => {
      placementStart += 1;
      setPlacement(placementStart);
      if (placementStart === placementEnd) clearInterval(placementTimer);
    }, placementIncrementTime);

    // Alumni
    let alumniStart = 0;
    const alumniEnd = 15000;
    const alumniDuration = 2000;
    const alumniIncrementTime = Math.floor(alumniDuration / (alumniEnd / 100));

    const alumniTimer = setInterval(() => {
      alumniStart += 100;
      if (alumniStart > alumniEnd) alumniStart = alumniEnd;
      setAlumni(alumniStart);
      if (alumniStart === alumniEnd) clearInterval(alumniTimer);
    }, alumniIncrementTime);
  };

  return (
    <div className="px-6 md:px-16 lg:px-24 py-12 bg-white text-gray-900">
      {/* Stats Section */}
      <div
        ref={statsRef}
        className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left"
      >
        <div>
          <h2 className="text-4xl font-bold">
            {awards}
            <span className="text-3xl">+</span>
          </h2>
          <p className="text-gray-600">International Awards</p>
        </div>
        <div className="md:border-l md:pl-8">
          <h2 className="text-4xl font-bold">
            {placement}
            <span className="text-2xl">%</span>
            <span className="text-sm align-top">*</span>
          </h2>
          <p className="text-gray-600">Placement Record In 2023</p>
        </div>
        <div className="md:border-l md:pl-8">
          <h2 className="text-4xl font-bold">
            {(alumni / 1000).toFixed(0)}K
            <span className="text-3xl">+</span>
          </h2>
          <p className="text-gray-600">Successful Alumni</p>
        </div>
        <div className="md:border-l md:pl-8">
          <h2 className="text-4xl font-bold">Lifetime</h2>
          <p className="text-gray-600">Alumni Placement Support</p>
        </div>
      </div>

      {/* Terms Note */}
      <p className="text-xs text-right text-gray-500 mt-2">
        *Terms & Conditions Apply
      </p>

      {/* Divider */}
      <div className="border-t-2 border-black my-6"></div>

      {/* Paragraph Section */}
      <div className="space-y-4 text-gray-700 leading-relaxed text-justify">
        <p>
          Welcome to <span className="font-semibold">Big Bay Cinema Factory</span>, 
          the creative hub where passion meets professionalism. With years of 
          dedication to the art of filmmaking, we have established ourselves as 
          a powerhouse in nurturing talent, producing cutting-edge content, and 
          redefining cinematic excellence. 
        </p>
        <p>
          At <span className="font-semibold">Big Bay Cinema Factory</span>, we 
          embrace innovation, storytelling, and technology to shape the future 
          of cinema. From state-of-the-art facilities to mentorship by industry 
          veterans, we ensure that every aspiring filmmaker finds the tools and 
          guidance needed to thrive. Our journey continues to inspire thousands 
          of creative minds who contribute to film, television, digital, and 
          emerging visual platforms worldwide.
        </p>
      </div>
    </div>
  );
};

export default Content;
