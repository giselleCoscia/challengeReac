import CardResum from "./CardResum";
import Card from "./card";

const App = () => {
  return (
    <div className=" bg-orange-100 w-full h-dvh" >
      <h1 className="text-2xl text-zinc-950">Deserts</h1>
      <div className="flex flex-row justify-between">
        <div>
          <Card />
        </div>
        <div>
          <CardResum />
        </div>
      </div>
    </div>
  );
};

export default App;
