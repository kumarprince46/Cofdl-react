import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header/header'
import Footer from '../components/Footer/Footer'

// The marketing website: your existing header and footer around every public page.
const PublicLayout = () => (
  <>
    <Header />
    <Outlet />
    <Footer />
  </>
)

export default PublicLayout
