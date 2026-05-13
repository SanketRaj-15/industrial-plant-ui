import cokeImage from "../assets/process/coke-oven.jpg";
import blastImage from "../assets/process/blast-furnace.jpg";
import bofImage from "../assets/process/bof.jpg";
import billetImage from "../assets/process/billet.jpg";
import merchantImage from "../assets/process/merchant-mill.jpg";
import sinterImage from "../assets/process/sinter-plant.jpg";



const processData = [

  {
    id: 1,

    title: "Coke Oven",

    image: cokeImage,

    model: "/models/coke-oven.glb",

    temperature: "1100°C",

    efficiency: "92%",

    production: "4.5M Tons",

    status: "Operational",

    description:
      "Coal is converted into coke using high-temperature carbonization for blast furnace operations."
  },



  {
    id: 2,

    title: "Sinter Plant",

    image: sinterImage,

    model: "/models/sinter-plant.glb",

    temperature: "950°C",

    efficiency: "88%",

    production: "3.8M Tons",

    status: "Operational",

    description:
      "Iron ore fines are converted into sinter feed for blast furnace charging."
  },



  {
    id: 3,

    title: "Blast Furnace",

    image: blastImage,

    model: "/models/blast-furnace.glb",

    temperature: "2200°C",

    efficiency: "95%",

    production: "7.2M Tons",

    status: "Running",

    description:
      "Blast furnace produces molten iron from coke, iron ore and limestone."
  },



  {
    id: 4,

    title: "BOF Converter",

    image: bofImage,

    model: "/models/bof.glb",

    temperature: "1650°C",

    efficiency: "91%",

    production: "5.1M Tons",

    status: "Active",

    description:
      "Basic Oxygen Furnace converts pig iron into high-quality steel."
  },



  {
    id: 5,

    title: "Billet Casting",

    image: billetImage,

    model: "/models/billet-casting.glb",

    temperature: "1450°C",

    efficiency: "89%",

    production: "6.2M Tons",

    status: "Operational",

    description:
      "Continuous casting process transforms molten steel into billets."
  },



  {
    id: 6,

    title: "Merchant Mill",

    image: merchantImage,

    model: "/models/merchant-mill.glb",

    temperature: "800°C",

    efficiency: "93%",

    production: "8.5M Tons",

    status: "Operational",

    description:
      "Merchant mill produces final steel sections, bars and industrial products."
  }

];



export default processData;