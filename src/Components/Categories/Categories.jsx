import React, { useEffect } from "react";
import categories from "../../assets/Categories";
import CategoriesCard from "../CardDetails/CategoriesCard";
import ScrollReveal from "scrollreveal";

function Categories() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "40px",
      duration: 1000,
      easing: "ease-in-out",
    });

    sr.reveal(".category-card", {
      origin: "bottom",
      delay: 500,
      interval: 250,
    });

    return () => sr.destroy();
  }, []);
  return (
    <section className="py-10 bg-amber-300 px-7 lg:px-20" id="categories">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ">
          {categories.map((item) => {
            return <CategoriesCard key={item.id} item={item} />;
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;
