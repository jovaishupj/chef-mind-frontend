import { getCategories } from "@/actions/mealdb.actions";
import CategoryGrid from "./CategoryGrid";

const CategorySection = async () => {

  const data = await getCategories();

  const categories = data?.categories || [];
  console.log(categories);

  return <CategoryGrid categories={categories} />;
};

export default CategorySection;