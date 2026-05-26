import { getAreas } from "@/actions/mealdb.actions";
import AreaGrid from "./AreaGrid";

const AreaSection = async () => {

  const data = await getAreas();

  const areas = data?.areas || [];
 console.log(areas);
  return <AreaGrid areas={areas} />;
};

export default AreaSection;