import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export const PeopleReview = (props) => {
  const dataReview = [
    {
      image_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjWdmnIVmCwV9bHI2MQfJ6OvRADzkl_eF4xIKq31-E6n90dJBbCR=w144-h144-p-rp-mo-br100",
      name: "RESHMA RAJESH",
      message:
        "Had an unforgettable honeymoon in Bali — my first international trip! We booked our package with Best Tours, and their guidance and support made the whole experience absolutely seamless and memorable",
      name: "Allison",
      url: "https://www.google.com/maps/contrib/105812415454045311762/reviews/@11.0219027,75.7783705,478438m/data=!3m2!1e3!4b1!4m3!8m2!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      image_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjVvgpxVYSRraG7eNY6fAzp-jEhTh2dB46Xxp1FWXb6A3zjPE-JHIg=w144-h144-p-rp-mo-br100",
      name: "Shree Pooja Sethuraman",
      url: "https://www.google.com/maps/contrib/101004095616171840713/reviews?hl=en-GB",
      message:
        "Had a well organised and seamless trip to Malaysia with Bestours. I travelled with my family, and everything was planned to perfection. A special thanks to Safeer, who patiently accommodated every change I requested in the itinerary and made sure the entire trip went smoothly. He regularly checked in through messages to ensure we were comfortable and happy. From airport pick-up to drop-off, every detail was taken care of. A big shoutout to our local trip guide in Malaysia, who was courteous, friendly, and made the experience even more memorable. The trip was great value for money, very well organised, and the team was extremely accommodating. Highly recommend Bestours for a hassle-free family vacation!",
    },
    // {
    //   image_url:
    //     "https://lh3.googleusercontent.com/a/ACg8ocIz99vfWfyPSxuj6gHuiqfpjCdvnRjK9HFmfv5ViDVdHaSo8Q=w144-h144-p-rp-mo-br100",
    //   name: "Malavika Nandan",
    //   message:
    //     "Amal helped us a lot through the process! We had a great time during our Sri Lankan tour!",
    //   url: "https://www.google.com/maps/contrib/116924857223851081458/reviews/@17.6455171,66.4713872,1857981m/data=!3m2!1e3!4b1!4m3!8m2!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D",
    // },
    {
      image_url:
        "https://lh3.googleusercontent.com/a/ACg8ocLf5lEa56lQmu04s29nAQFZRRxiVLKifQHA3sgKTIW2BpPYyA=w144-h144-p-rp-mo-br100",
      name: "Aravind Raj",
      url: "https://www.google.com/maps/contrib/103101178533704886470/reviews/@10.8328233,76.2133926,239371m/data=!3m2!1e3!4b1!4m3!8m2!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D",
      message:
        "I recently went to Lakshadweep with my cousins under a package from Best Tours. The trip was well organized, and everything was arranged smoothly. Their support was excellent throughout the journey. Special thanks to Savaf bro for taking care of every request, we really had a great experience. Highly recommended!",
    },
    {
      image_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjX_aSz7lBLXzOU9fjB0NVlTmtL2sBXytW9TQnFywy2cky5ZYiSIrw=w144-h144-p-rp-mo-ba4-br100",
      name: "Jeevan Rajeev",
      url: "https://www.google.com/maps/contrib/103101178533704886470/reviews/@10.8328233,76.2133926,239371m/data=!3m2!1e3!4b1!4m3!8m2!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D",
      message:
        "We recently travelled to pattaya and bangkok through besttours, it was sucha good experience, everything was taken care of systematically, right from airport till the last airport drop. I would suggest them to my friends and family , and myself will be going to other countries through them.",
    },
    {
      image_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjXd153q0IvxE7dUOWDq4NegooTw_gDj64t9tPEQeBzhL0IZwv4=w144-h144-p-rp-mo-br100",
      name: "Fathima Niha pt",
      url: "https://www.google.com/maps/contrib/100683844865487517446/reviews/@10.6348601,76.088585,239528m/data=!3m2!1e3!4b1!4m3!8m2!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D",
      message:
        "We recently traveled with Bestours for our 5 day ,4 night thailand package covering krabi & phuket and it was an unforgettable experience for me and my family. Overall, it was a well-organized trip with smooth transfers, good hotels, and enjoyable activities. We especially liked the island tours and sightseeing, which gave us some beautiful memories. We loved every moment in Krabi and Phuket — the island tours, beaches, local culture, and the fun activities were all planned with thought and passion.Bestours truly lives up to their name — giving us the best of the best experience. We came back with beautiful memories and happy hearts. Highly recommend Bestours to anyone looking for a stress-free, well-planned, and joy-filled travel experience. Can’t wait to plan our next trip with them!",
    },
    {
      image_url:
        "https://lh3.googleusercontent.com/a/ACg8ocIIQ98ohaQgvXMdoV6umZz1G9izzASEKJtVUpmWM9ijUClV6g=w144-h144-p-rp-mo-br100",
      name: "Abdul Salam M K",
      url: "https://www.google.com/maps/contrib/112804342909684640718/reviews/@10.0212225,76.3439632,937m/data=!3m2!1e3!4b1!4m3!8m2!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D",
      message:
        "Dears, during our tour to Thailand under you,the services were super fine. No waiting for vehicles, no lag any where and finaly your friendly talks whenever contacted you are appreciable. If I opt for any tour package definitely I will give you first preference. Thank you very much.",
    },
    {
      image_url:
        "https://lh3.googleusercontent.com/a-/ALV-UjWlJI3LDxqpfzTKwxHHnHx76Gd7JVpGg0pX3Izz3KIeBYkLCHPj=w144-h144-p-rp-mo-br100",
      name: "Shabeeb Darvash",
      url: "https://www.google.com/maps/contrib/108708417776958840512/reviews/@12.979357,77.3376397,1899902m/data=!3m2!1e3!4b1!4m3!8m2!3m1!1e1?hl=en-GB&entry=ttu&g_ep=EgoyMDI1MTIwMi4wIKXMDSoASAFQAw%3D%3D",
      message:
        "We choose Thailand, Phuket for our honeymoon..  Through BESTOURS we experience a truly adventurous journey with customised package as per our wish. Each day they guide us as per the exact timing and very sudden response through whatsapp according to our needs. Me and my wife we both enjoyed alot. Now it's your turn, pack your bags and get ready to witness a true happy journey. Thank-you so much BESTOURS.",
    },
  ];

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 600 }, items: 2 },
    mobile: { breakpoint: { max: 600, min: 0 }, items: 1 },
  };

  // Custom arrows
  const CustomLeftArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-lg z-10"
    >
      <FaChevronLeft className="text-blue-500" size={20} />
    </button>
  );

  const handleRedirect = (url) => {
    window.location.href = url;
  };
  const CustomRightArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-lg z-10"
    >
      <FaChevronRight className="text-blue-500" size={20} />
    </button>
  );

  return (
    <div className="mt-20 relative px-4 sm:px-10">
      <Carousel
        responsive={responsive}
        swipeable={true}
        draggable={true}
        arrows={true} // show arrows
        customLeftArrow={<CustomLeftArrow />}
        customRightArrow={<CustomRightArrow />}
        showDots={false}
        infinite={true}
        autoPlay={true} // enable autoplay
        autoPlaySpeed={3500} // slightly slower for readability
        keyBoardControl={true}
        containerClass="carousel-container"
        itemClass="px-2 sm:pr-8"
      >
        {dataReview.map((item, key) => (
          <div
            key={key}
            className="bg-white border p-10 rounded-lg shadow hover:shadow-lg transition-transform transform hover:scale-105"
            onClick={() => handleRedirect(item?.url)}
          >
            <p
              className="leading-relaxed italic text-gray-700"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 6,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              " {item?.message} ..."
            </p>
            <div className="mt-8 flex items-center">
              <img
                src={item.image_url}
                alt={item.name}
                className="h-12 w-12 object-cover rounded-full border-2 border-blue-300"
              />
              <h4 className="ml-4 text-blue-700 font-semibold">{item.name}</h4>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};
