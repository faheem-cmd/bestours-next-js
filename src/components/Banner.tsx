import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

export const Banner = () => {
  const dataReview = [
    {
      image_url:
        "https://images.unsplash.com/photo-1516633630673-67bbad747022?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      name: "Allison",
    },
    {
      image_url:
        "https://images.unsplash.com/photo-1520520731457-9283dd14aa66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      name: "Kattie",
    },
    {
      image_url:
        "https://images.unsplash.com/photo-1496046744122-2328018d60b6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1364&q=80",
      name: "Letty",
    },
  ];

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 2 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 2 },
    tablet: { breakpoint: { max: 1024, min: 600 }, items: 2 },
    mobile: { breakpoint: { max: 600, min: 0 }, items: 1 }, // fixed breakpoint
  };

  return (
    <div className="mt-20">
      <Carousel
        responsive={responsive}
        swipeable={true}
        draggable={true}
        showDots={false}
        infinite={true}
        autoPlay={true} // enable auto-scroll
        autoPlaySpeed={2000} // 2 seconds interval
        keyBoardControl={true}
        containerClass="carousel-container"
        itemClass="px-2"
      >
        {dataReview.map((item, key) => (
          <div key={key} className="mx-2">
            <img
              src={item.image_url}
              alt={item.name}
              className="rounded-xl shadow-lg hover:scale-105 transition-transform"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};
