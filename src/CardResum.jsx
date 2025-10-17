import React from "react";

function CardResum() {
  return (
    <div className=" w-auto h-auto rounded-bl-lg bg-white m-4 p-6">
      <div className=" mb-6">Hedearcard</div>
      <div></div>
      <div className=" w-6 mb-6 ">
        <p>producto</p>
        <div className="flex mt-3 flex-row justify-between">
          <p className="mr-3.5">1x</p>
          <p className="mr-3.5">3000</p>
          <p className="">3000</p>
        </div>
      </div>
      <div>
        <p>order Total</p>
        <p>Precio Total</p>
      </div>
      <div>carbon-neutral delivery</div>
      <button>Confirmar Orden</button>
    </div>
  );
}

export default CardResum;
