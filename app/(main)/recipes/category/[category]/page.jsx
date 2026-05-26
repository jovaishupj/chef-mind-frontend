"use client";
import { getMealsByCategory } from '@/actions/mealdb.actions';
import RecipeGrid from '@/components/RecipeGrid';
import { useParams } from 'next/navigation'
import React from 'react'

const page  = () => {
const params=useParams();
const category=params.category;
console.log(category);
  return (
     <RecipeGrid
      type="category"
      value={category}
      fetchAction={getMealsByCategory}
      backLink="/Dashboard"
    />
  )
}

export default page 