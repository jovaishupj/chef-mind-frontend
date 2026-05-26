"use client";
import { getMealsByArea } from '@/actions/mealdb.actions';
import RecipeGrid from '@/components/RecipeGrid';
import { useParams } from 'next/navigation'
import React from 'react'

const page  = () => {
 const params = useParams();
  const cuisine = params.cuisine;
console.log("cusine:"+cuisine);
  return (
     <RecipeGrid
      type="cuisine"
      value={cuisine}
      fetchAction={getMealsByArea}
      backLink="/Dashboard"
    />
  )
}

export default page