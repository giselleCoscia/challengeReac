

function Card(data) {
  return (
    <div className="relative w-60 h-68 m-4">
      <img
        className=' "w-60 h-64 rounded-lg object-cover'
        src="../product-list-with-cart-main/assets/images/image-baklava-desktop.jpg"
        alt=""
      />
      <button
        className=" absolute bottom-0 left-1/2 -translate-x-1/2 
                     bg-white border border-black w-36 py-2 
                     rounded-full shadow-md hover:bg-gray-100 transition"
      >
        Add to Cart
      </button>
      <div >
        <div className=" font-normal  text-stone-400 mt-8 mb-1">Waffle</div>
       <div className=" text-stone-950 mb-1">Waffle with Berries</div>
       <div className=" font-bold text-orange-500 mb-3"> $6.50</div>
      </div>
      
    </div>
  );
}

export default Card;
