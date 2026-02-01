import { MdOutlineCallMade } from "react-icons/md";
import { GiMoneyStack } from "react-icons/gi";

function CategoriesCard({ item }) {
  return (
    <div className="category-card bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
      <div className="w-full h-48 flex items-center justify-center ">
        <img
          src={item.img}
          alt=""
          className="w-38 h-32 object-cover bg-contain justify-center  hover:scale-105 transition duration-300"
        />
      </div>

      <div className="info p-4 space-y-4 text-center">
        <div className="w-full h-px rounded-full bg-amber-300"></div>
        <h3 className="font-medium text-md text-black">{item.title}</h3>
        <p className="text-grey-300 text-sm">{item.desc}</p>
        <span className="price text-gray-500 flex items-center gap-1 justify-center text-sm font-medium">
          <GiMoneyStack />
          {item.price}
        </span>
        <div className="flex-row items-center justify-center flex mt-5">
          <a className="inline-flex justify-center items-center gap-1 bg-amber-300 text-white px-6 py-2 rounded-full shadow">
            Hire me <MdOutlineCallMade />
          </a>
        </div>
      </div>
    </div>
  );
}

export default CategoriesCard;
