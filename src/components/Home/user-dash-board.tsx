import React from 'react'
import HeroSection from './hero-section'
import CategorySlider from './categry-slider'
import GroceryList from './grocery-list'

const UserDashBoard = async () => {
  return (
    <div className="space-y-10 ">
      <HeroSection />
      <CategorySlider />
      <GroceryList />
    </div>
  )
}

export default UserDashBoard
