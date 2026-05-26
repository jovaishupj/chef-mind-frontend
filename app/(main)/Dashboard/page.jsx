import { getRecipeOfTheDay } from '@/actions/mealdb.actions'
import AreaSection from '@/components/AreaSection'
import CategorySection from '@/components/CategorySection'
import RecipeOfTheDay from '@/components/RecipeOfTheDay'
import React from 'react'
import { Toaster } from 'sonner'

const DashboardPage = async() => {

 
  return (
    <div>
      <RecipeOfTheDay></RecipeOfTheDay>
      <CategorySection></CategorySection>
      <AreaSection></AreaSection>
      <Toaster></Toaster>
    </div>
  )
}

export default DashboardPage