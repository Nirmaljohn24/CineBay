// Mentors.jsx
import React from "react";

const mentors = [
  {
    name: "K. Balachander",
    img: "https://meenakshisblog.wordpress.com/wp-content/uploads/2011/05/kb.jpg",
  },
  {
    name: "Mani Ratnam",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRR6JngNlk687kqTxv220AEWvQbeqP3QEBMQA&s",
  },
  {
    name: "Balu Mahendra",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB1H26VrubNuHmgK-8tAP-v0i95MeoCSVawbEZlkyqCX1D-bVyDKnYSXY2yQeTco5I8IA&usqp=CAU",
  },
  {
    name: "Bharathiraja",
    img: "https://pbs.twimg.com/profile_images/1300303420214050818/AI7L0oUV_400x400.jpg",
  },
  {
    name: "Shankar",
    img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202208/Director_Shankar_birthday_best_1_x.jpeg?VersionId=M4AwBXIIzlWkXHhlEokvBfVFLq0qGfJS",
  },
  {
    name: "K. S. Ravikumar",
    img: "https://s.saregama.tech/image/c/m/a/2f/88/k-s-ravikumar_1649152505.jpg",
  },
  {
    name: "Ram",
    img: "https://img.nowrunning.com/content/Artist/2019/ram-84714/banner.jpg",
  },
  {
    name: "Myskin",
    img: "https://igimage.indiaglitz.com/tamil/news/mysskin020622_1-9fd.jpg",
  },
  {
    name: "Bala",
    img: "https://varnam.my/wp-content/uploads/2024/07/director-bala-new-film-rk-suresh-shares-a-transformation-photo-photos-pictures-stills.webp",
  },
  {
    name: "Selva Raghavan",
    img: "https://media.maalaimalar.com/h-upload/2023/06/12/1896769-sel.webp",
  },
  {
    name: "Thiagarajan Kumararaja",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5uen9igATAZ5LV0EyxDOYDV_kGNwMUXoPKA&s",
  },
  {
    name: "Vetri Maaran",
    img: "https://static.toiimg.com/photo/77912401.cms",
  },
  {
    name: "Mari Selvaraj",
    img: "https://media.maalaimalar.com/h-upload/2023/01/11/1820359-4.webp",
  },
  {
    name: "Pa. Ranjith",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqs3jsM1yd7qFREortVetppqNP4C4l23ucEA&s",
  },
  {
    name: "Lokesh Kanagaraj",
    img: "https://media.cinemaexpress.com/cinemaexpress%2F2025-07-15%2Fufney2f6%2FLokesh.jpg?w=480&auto=format%2Ccompress",
  },
];

const Mentors = () => {
  return (
    <div className="w-full overflow-hidden bg-white py-6">
      <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent text-center mb-6">
        Tamil Cinematic Mentors Filmography
      </h2>

      <div className="relative w-full">
        <div className="flex animate-scroll gap-6">
          {[...mentors, ...mentors].map((mentor, index) => (
            <div
              key={index}
              className="card card-compact w-60 bg-base-100 shadow-xl flex-shrink-0"
            >
              <figure className="flex justify-center items-center bg-black h-60 w-full">
                <img
                  src={mentor.img}
                  alt={mentor.name}
                  className="h-full w-full object-cover"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-gray-900 text-center">
                  {mentor.name}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind keyframes for smooth infinite scroll */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            display: flex;
            width: max-content;
            animation: scroll 30s linear infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Mentors;
