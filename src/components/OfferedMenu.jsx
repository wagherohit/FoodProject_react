import React, { useEffect, useState } from "react";
import AOS from 'aos';
import "aos/dist/aos.css";
const OfferedMenu = () => {

 
  useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // whether animation should happen only once
        });
      }, []);
    const menuData = [{ id: 1, category: "Special", title: "Delicious Pizza", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2022/08/02/07/30/pizza-7359755_1280.jpg",  },
        { id: 3, category: "Breakfast", title: "oats", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://cdn.pixabay.com/photo/2023/04/26/08/09/porridge-7951848_1280.jpg", }, 
        { id: 4, category: "Dinner", title: "Pasta Delight", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2025/03/06/13/17/pasta-9450866_1280.jpg", }, 
        { id: 5, category: "Lunch", title: "Dam Biryani", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/02/12/15/02/biryani-7009118_1280.jpg", },
         { id: 6, category: "Dinner", title: "Salmon Grilled", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2019/07/30/00/59/restaurant-4371735_1280.jpg", },
          { id: 7, category: "Breakfast", title: "Crossiant", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://cdn.pixabay.com/photo/2014/12/15/13/40/croissants-569075_1280.jpg", },
          { id: 8, category: "Special", title: "Meat BBQ", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2022/10/24/15/30/meat-skewer-7543717_1280.jpg", }, 
          { id: 9, category: "Lunch", title: "Grilled Biryani", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/02/12/15/00/biryani-7009109_640.jpg", }, 
          { id: 10, category: "Breakfast", title: "Pancakes", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg", },
           { id: 11, category: "Dinner", title: "Lobster", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2017/08/07/12/58/food-2603601_1280.jpg", },
            { id: 12, category: "Lunch", title: "Lasagna Noodle", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/02/12/15/09/pasta-7009148_640.jpg", },
            { id: 12, category: "Lunch", title: "Mash Potatos", description: "Juicy grilled chicken served with veggies.", price: 18, image: "https://cdn.pixabay.com/photo/2022/07/07/17/26/fried-chicken-7307610_640.jpg", },
             { id: 13, category: "Dinner", title: "fish cury", description: "Delicious creamy pasta served with bread.", price: 20, image: "https://cdn.pixabay.com/photo/2020/08/20/19/16/meal-5504419_640.jpg", },
             { id: 14, category: "Breakfast", title: "Grilled Tacoos", description: "Fluffy pancakes served with honey & fruits.", price: 12, image: "https://cdn.pixabay.com/photo/2022/02/18/18/53/breakfast-7021320_1280.jpg", }, 
             { id: 15, category: "Special", title: "Indian Biriyani", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2020/12/13/14/36/kabsa-5828416_640.jpg", }, 
             { id: 16, category: "Special", title: "Sea Food Noodles", description: "Ut enim ad minim veniam quis nostr.", price: 25, image: "https://cdn.pixabay.com/photo/2020/06/26/13/14/mussels-5342679_640.jpg", },];


    const [category, setCategory] = useState("Special");
    const filteredMenu = menuData.filter((item) => item.category === category);

    const filterMenu = [
        "Special",
        "Breakfast",
        "Lunch",
        "Dinner",
    ]

    return (
        <section className="menu-section py-5 bg-light">
            <div className="container-fluid text-center p-0">
                <p className="text-warning fw-semibold mt-3" data-aos="fade-right">Our Offered Menu</p>
                <h2 className="fw-bold display-5 mb-4" data-aos="fade-right">
                    Some Trendy And Popular Courses Offered
                </h2>
                <div className="d-flex justify-content-center gap-4 mb-5" data-aos="fade-up"
     data-aos-anchor-placement="top-center">
                    {filterMenu.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)} 
                            className={`btn fw-semibold ${category === cat ? "btn-warning text-white" : "btn-outline-dark"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>


                <div className="row g-0" style={{ minHeight: "500px" }}>
                    <div className="col-md-6">
                        {filteredMenu[0] && (
                            <div
                                className="position-relative overflow-hidden"
                                style={{ height: "100%" }} data-aos="zoom-in"
                            >
                                <img
                                    src={filteredMenu[0].image}
                                    alt={filteredMenu[0].title}
                                    className="w-100 h-100"
                                    style={{ objectFit: "cover" }}
                                />
                                <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white p-3" >
                                    <h5 className="fw-bold">{filteredMenu[0].title}</h5>
                                    <p className="small">{filteredMenu[0].description}</p>
                                    <p className="fw-bold text-warning">${filteredMenu[0].price}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="col-md-6 d-grid" data-aos="zoom-in">
                        <div className="row g-0" style={{ height: "50%" }}>
                            {filteredMenu.slice(1, 3).map((item, index) => (
                                <div className="col-6" key={index}>
                                    <div
                                        className="position-relative overflow-hidden"
                                        style={{ height: "100%" }}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-100 h-100"
                                            style={{ objectFit: "cover" }}
                                        />
                                        <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white p-2">
                                            <h6 className="fw-bold">{item.title}</h6>
                                            <p className="fw-bold text-warning">${item.price}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="row g-0" style={{ height: "50%" }} data-aos="zoom-in">
                            {filteredMenu[3] && (
                                <div className="col-12">
                                    <div
                                        className="position-relative overflow-hidden"
                                        style={{ height: "100%" }}
                                    >
                                        <img
                                            src={filteredMenu[3].image}
                                            alt={filteredMenu[3].title}
                                            className="w-100 h-100"
                                            style={{ objectFit: "cover" }}
                                        />
                                        <div className="overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white p-2">
                                            <h6 className="fw-bold">{filteredMenu[3].title}</h6>
                                            <p className="fw-bold text-warning">${filteredMenu[3].price}</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <style>
                {`
          .overlay {
            background-color: rgba(0,0,0,0.6);
            opacity: 0;
            transition: opacity 0.4s ease;
          }
          .position-relative:hover .overlay {
            opacity: 1;
          }
        `}
            </style>
        </section>
    );
};

export default OfferedMenu;
