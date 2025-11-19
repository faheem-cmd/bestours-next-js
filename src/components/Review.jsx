import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export const PeopleReview = (props) => {
  const dataReview = [
    { image_url: "/assets/people1.png", name: "Allison" },
    { image_url: "/assets/people2.png", name: "Kattie" },
    { image_url: "/assets/people3.png", name: "Letty" },
    { image_url: "/assets/people3.png", name: "Letty" },
    { image_url: "/assets/people3.png", name: "Letty" },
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

  const CustomRightArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-lg z-10"
    >
      <FaChevronRight className="text-blue-500" size={20} />
    </button>
  );

  return (
    <div className="mt-20 relative px-10">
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
        autoPlaySpeed={2000} // 2 seconds interval
        keyBoardControl={true}
        containerClass="carousel-container"
        itemClass="pr-8"
      >
        {dataReview.map((item, key) => (
          <div
            key={key}
            className="bg-white border p-10 rounded-lg shadow hover:shadow-lg transition-transform transform hover:scale-105"
          >
            <p className="leading-relaxed italic text-gray-700">
              “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.”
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
